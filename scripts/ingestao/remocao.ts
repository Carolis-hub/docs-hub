import type { Firestore } from 'firebase-admin/firestore'

export interface OpcoesRemocao {
  /** Id da fonte (aparece no relatório da ingestão: "Gravado (<fonte>)"). */
  fonte: string
  gravar: boolean
  /** Mesmo `--autor` da ingestão: artigo editado por outra pessoa fica de fora. */
  autorId: string
  incluirEditados: boolean
  agora: number
}

export interface ResultadoRemocao {
  fonte: string
  /** Artigos que serão (ou foram) removidos. */
  removidos: Array<{ id: string; titulo: string }>
  /** Artigos que ficaram, com o motivo. */
  mantidos: Array<{ id: string; titulo: string; motivo: string }>
  /** Referências da fonte que apontavam para artigos que já não existiam. */
  orfaos: number
  registros: number
  /** Subprodutos (blocos) que ficam vazios e saem junto. */
  blocos: Array<{ id: string; nome: string }>
}

const REMOVIVEIS = new Set(['draft', 'review'])

/**
 * Desfaz uma ingestão: apaga os artigos que ela criou (se ainda estão em
 * rascunho ou em revisão e ninguém os editou), os registros da fonte e os
 * subprodutos que ficarem vazios. Artigo publicado ou editado por uma pessoa
 * nunca é apagado por aqui. Sem `gravar`, só calcula.
 */
export async function removerFonte(
  db: Firestore,
  opts: OpcoesRemocao,
): Promise<ResultadoRemocao> {
  const registros = await db
    .collection('fontes')
    .where('fonteId', '==', opts.fonte)
    .get()
  const porOrigem = await db
    .collection('articles')
    .where('origem.fonte', '==', opts.fonte)
    .get()

  const ids = new Set<string>(porOrigem.docs.map((d) => d.id))
  for (const r of registros.docs) {
    const id = r.get('artigoId') as string | undefined
    if (id) ids.add(id)
  }

  const removidos: ResultadoRemocao['removidos'] = []
  const mantidos: ResultadoRemocao['mantidos'] = []
  const blocosDosRemovidos = new Set<string>()
  let orfaos = 0
  for (const id of [...ids].sort()) {
    const snap = await db.collection('articles').doc(id).get()
    if (!snap.exists) {
      orfaos++
      continue
    }
    const a = snap.data()!
    const titulo = String(a.titulo ?? id)
    if (!REMOVIVEIS.has(a.status as string)) {
      mantidos.push({
        id,
        titulo,
        motivo: `está em "${String(a.status)}" (só rascunho e revisão são removidos)`,
      })
    } else if (!opts.incluirEditados && a.atualizadoPor !== opts.autorId) {
      mantidos.push({
        id,
        titulo,
        motivo: 'foi editado por uma pessoa (use --incluir-editados)',
      })
    } else {
      removidos.push({ id, titulo })
      if (a.blockId) blocosDosRemovidos.add(String(a.blockId))
    }
  }

  // Subprodutos que ficam vazios: sobe do bloco do artigo até o primeiro que
  // ainda tem algo. O produto (bloco raiz, sem pai) nunca é removido.
  const idsRemovidos = new Set(removidos.map((r) => r.id))
  const blocosRemovidos = new Map<string, string>()
  const vazio = async (id: string) => {
    const [arts, filhos] = await Promise.all([
      db.collection('articles').where('blockId', '==', id).get(),
      db.collection('blocks').where('parentId', '==', id).get(),
    ])
    return (
      arts.docs.every((d) => idsRemovidos.has(d.id)) &&
      filhos.docs.every((d) => blocosRemovidos.has(d.id))
    )
  }
  for (const inicio of blocosDosRemovidos) {
    let atual: string | null = inicio
    while (atual && !blocosRemovidos.has(atual)) {
      const b = await db.collection('blocks').doc(atual).get()
      if (!b.exists || b.get('parentId') == null) break
      if (!(await vazio(atual))) break
      blocosRemovidos.set(atual, String(b.get('nome') ?? atual))
      atual = b.get('parentId') as string
    }
  }

  const resultado: ResultadoRemocao = {
    fonte: opts.fonte,
    removidos,
    mantidos,
    orfaos,
    registros: 0,
    blocos: [...blocosRemovidos].map(([id, nome]) => ({ id, nome })),
  }

  const mantidosIds = new Set(mantidos.map((m) => m.id))
  const registrosApagar = registros.docs.filter((r) => {
    const id = r.get('artigoId') as string | undefined
    return !id || !mantidosIds.has(id)
  })
  resultado.registros = registrosApagar.length
  if (!opts.gravar) return resultado

  for (const r of removidos) {
    await db.recursiveDelete(db.collection('articles').doc(r.id))
  }
  const escritor = db.bulkWriter()
  for (const r of registrosApagar) void escritor.delete(r.ref)
  for (const b of resultado.blocos) {
    void escritor.delete(db.collection('blocks').doc(b.id))
  }
  if (mantidos.length === 0) {
    void escritor.delete(db.collection('sincronizacoes').doc(opts.fonte))
  }
  void escritor.create(db.collection('auditLog').doc(), {
    usuarioId: opts.autorId,
    acao: 'ingestao.remover',
    alvo: `fontes/${opts.fonte} (${removidos.length} artigos e ${resultado.blocos.length} subprodutos removidos, ${mantidos.length} mantidos)`,
    data: opts.agora,
  })
  await escritor.close()
  return resultado
}
