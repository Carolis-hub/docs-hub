import { mkdir, writeFile } from 'node:fs/promises'
import path from 'node:path'

/** Um documento que foi levado ao hub, já preparado (sem front matter, sem H1 repetido). */
export interface DocumentoParaCopia {
  /** Caminho relativo na pasta de origem, com `/`. */
  caminho: string
  titulo: string
  conteudo: string
  formato: 'markdown' | 'html'
}

export interface ResultadoCopiaLocal {
  pasta: string
  escritos: string[]
  /** Documentos que não foram copiados (por exemplo, caminho fora da pasta). */
  pulados: Array<{ caminho: string; motivo: string }>
}

/** `Pricefy` + `1` → `Pricefy_1_formatada` (sem acentos, espaços viram `-`). */
export function nomeDaPastaFormatada(produto: string, versao: string): string {
  const limpar = (t: string) =>
    t
      .normalize('NFD')
      .replace(/\p{Diacritic}/gu, '')
      .replace(/[<>:"/\\|?*\p{Cc}]/gu, '')
      .trim()
      .replace(/\s+/g, '-')
  const p = limpar(produto)
  const v = limpar(versao)
  return [p, v, 'formatada'].filter(Boolean).join('_')
}

const escaparHtml = (t: string) =>
  t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

/** Conteúdo do arquivo local: o título volta como H1 (o hub guarda o título à parte). */
export function arquivoLocal(d: DocumentoParaCopia): {
  caminho: string
  texto: string
} {
  const base = d.caminho.replace(/\.[^./]+$/, '')
  if (d.formato === 'markdown') {
    return { caminho: `${base}.md`, texto: `# ${d.titulo}\n\n${d.conteudo}` }
  }
  return {
    caminho: `${base}.html`,
    texto:
      `<!doctype html>\n<html lang="pt-BR">\n<head>\n<meta charset="utf-8">\n` +
      `<title>${escaparHtml(d.titulo)}</title>\n</head>\n<body>\n` +
      `<h1>${escaparHtml(d.titulo)}</h1>\n${d.conteudo}\n</body>\n</html>\n`,
  }
}

/**
 * Grava os documentos numa pasta local, na mesma estrutura de pastas da
 * origem, mais um `LEIAME.md` com o índice. Pode ser refeita: sobrescreve só
 * os arquivos que ela mesma gera.
 */
export async function salvarCopiaLocal(
  pasta: string,
  info: { produto: string; versao?: string; geradoEm: Date },
  documentos: DocumentoParaCopia[],
): Promise<ResultadoCopiaLocal> {
  const raiz = path.resolve(pasta)
  await mkdir(raiz, { recursive: true })
  const escritos: string[] = []
  const pulados: ResultadoCopiaLocal['pulados'] = []
  const usados = new Set<string>()

  for (const d of [...documentos].sort((a, b) =>
    a.caminho.localeCompare(b.caminho),
  )) {
    const { caminho, texto } = arquivoLocal(d)
    const destino = path.resolve(raiz, ...caminho.split('/'))
    if (destino !== raiz && !destino.startsWith(raiz + path.sep)) {
      pulados.push({ caminho: d.caminho, motivo: 'caminho fora da pasta' })
      continue
    }
    const chave = destino.toLowerCase()
    if (usados.has(chave)) {
      pulados.push({
        caminho: d.caminho,
        motivo: 'outro arquivo gera o mesmo nome',
      })
      continue
    }
    usados.add(chave)
    await mkdir(path.dirname(destino), { recursive: true })
    await writeFile(destino, texto, 'utf8')
    escritos.push(caminho)
  }

  const linhas = [
    `# ${info.produto}${info.versao ? ` ${info.versao}` : ''}: documentação formatada`,
    '',
    `Gerada em ${info.geradoEm.toLocaleString('pt-BR')} pela ingestão do docs-hub.`,
    'Esta pasta é refeita a cada gravação: edições feitas aqui não voltam ao hub.',
    '',
    '## Artigos',
    '',
    ...escritos.map((c) => `- [${c}](${encodeURI(c)})`),
  ]
  if (pulados.length) {
    linhas.push('', '## Não copiados', '')
    for (const p of pulados) linhas.push(`- ${p.caminho}: ${p.motivo}`)
  }
  await writeFile(
    path.join(raiz, 'LEIAME.md'),
    linhas.join('\n') + '\n',
    'utf8',
  )
  return { pasta: raiz, escritos, pulados }
}
