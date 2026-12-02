import { writeFile, mkdir } from 'node:fs/promises'
import path from 'node:path'
import { parseArgs } from 'node:util'
import { getApps, initializeApp } from 'firebase-admin/app'
import { getFirestore, initializeFirestore } from 'firebase-admin/firestore'
import { removerFonte, type ResultadoRemocao } from './remocao.ts'

const AJUDA = `Uso: node scripts/ingestao/remover.ts --fonte <id> --projeto <id> [opções]

Desfaz uma ingestão: remove do hub os artigos que ela criou, os registros da
fonte e os subprodutos que ficarem vazios. Sem --gravar é só simulação.

  --fonte <id>          Fonte da ingestão: aparece em "Gravado (<fonte>)" no fim da
                        ingestão e no relatório (ex.: pricefy-base-conhecimento-pricefy-liberado)
  --projeto <id>        Projeto Firebase (ou FIREBASE_PROJECT_ID)
  --gravar              Apaga de verdade (sem isto, simulação)
  --incluir-editados    Remove também artigos editados por uma pessoa na tela
  --autor <uid>         Mesmo --autor da ingestão (padrão: ingestao)
  --rest                Usa REST em vez de gRPC (redes com proxy/firewall)
  --saida <pasta>       Onde salvar o relatório (padrão: ./.ingestao)

Nunca remove artigo publicado, em arquivo ou em outro estado além de rascunho e
revisão, nem artigo editado por uma pessoa (sem --incluir-editados). Remove o
artigo com versões, comentários e alteração pendente. Os arquivos da pasta de
origem e as cópias locais não são tocados.

Credenciais: GOOGLE_APPLICATION_CREDENTIALS (ou FIRESTORE_EMULATOR_HOST).
`

export function relatorioDaRemocao(r: ResultadoRemocao, simulacao: boolean) {
  const l = [
    `# Remoção da fonte ${r.fonte}${simulacao ? ' (simulação)' : ''}`,
    '',
    `- Artigos ${simulacao ? 'a remover' : 'removidos'}: ${r.removidos.length}`,
    `- Artigos mantidos: ${r.mantidos.length}`,
    `- Subprodutos ${simulacao ? 'a remover' : 'removidos'}: ${r.blocos.length}`,
    `- Registros da fonte: ${r.registros}`,
    `- Referências a artigos que já não existiam: ${r.orfaos}`,
    '',
  ]
  if (r.mantidos.length) {
    l.push('## Mantidos', '')
    for (const m of r.mantidos) l.push(`- ${m.titulo} (${m.id}): ${m.motivo}`)
    l.push('')
  }
  if (r.blocos.length) {
    l.push('## Subprodutos', '')
    for (const b of r.blocos) l.push(`- ${b.nome} (${b.id})`)
    l.push('')
  }
  l.push('## Artigos', '')
  for (const a of r.removidos) l.push(`- ${a.titulo} (${a.id})`)
  return l.join('\n') + '\n'
}

async function main(): Promise<number> {
  const { values } = parseArgs({
    options: {
      fonte: { type: 'string' },
      projeto: { type: 'string' },
      gravar: { type: 'boolean', default: false },
      'incluir-editados': { type: 'boolean', default: false },
      autor: { type: 'string', default: 'ingestao' },
      rest: { type: 'boolean', default: false },
      saida: { type: 'string' },
      ajuda: { type: 'boolean', default: false },
    },
  })
  if (values.ajuda) {
    console.log(AJUDA)
    return 0
  }
  if (!values.fonte) return erro('Informe a fonte com --fonte <id>.')
  const projeto =
    values.projeto ??
    process.env.FIREBASE_PROJECT_ID ??
    process.env.VITE_FIREBASE_PROJECT_ID
  if (!projeto) return erro('Informe o projeto com --projeto <id>.')

  const app = getApps()[0] ?? initializeApp({ projectId: projeto })
  const db = values.rest
    ? initializeFirestore(app, { preferRest: true })
    : getFirestore(app)
  const r = await removerFonte(db, {
    fonte: values.fonte,
    gravar: values.gravar,
    autorId: values.autor,
    incluirEditados: values['incluir-editados'],
    agora: Date.now(),
  })

  const saida = path.resolve(values.saida ?? '.ingestao')
  await mkdir(saida, { recursive: true })
  const arquivo = path.join(saida, 'relatorio-remocao.md')
  await writeFile(arquivo, relatorioDaRemocao(r, !values.gravar))

  const verbo = values.gravar ? 'Removidos' : 'Seriam removidos'
  console.log(
    `${verbo}: ${r.removidos.length} artigos e ${r.blocos.length} subprodutos. ` +
      `Mantidos: ${r.mantidos.length}. Registros da fonte: ${r.registros}.`,
  )
  if (r.mantidos.length) {
    console.log('Mantidos (veja o motivo no relatório):')
    for (const m of r.mantidos.slice(0, 10))
      console.log(`  - ${m.titulo}: ${m.motivo}`)
  }
  if (r.removidos.length === 0 && r.registros === 0) {
    console.log('Nada encontrado para esta fonte. Confira o nome em --fonte.')
  } else if (!values.gravar) {
    console.log('Nada foi apagado. Use --gravar para aplicar.')
  }
  console.log(`Relatório: ${arquivo}`)
  return 0
}

function erro(msg: string): number {
  console.error(msg)
  return 2
}

main().then(
  (c) => process.exit(c),
  (e) => {
    console.error(e instanceof Error ? e.message : e)
    process.exit(1)
  },
)
