// @vitest-environment node
import { execFile } from 'node:child_process'
import { promisify } from 'node:util'
import { describe, expect, it } from 'vitest'

const executar = promisify(execFile)

// Os scripts rodam direto no Node (sem Vite): importações sem a extensão `.ts`
// quebram só aqui, e o vitest e o tsc não pegam.
describe('CLIs rodam no Node puro', () => {
  it.each([
    ['scripts/migrate/index.ts', /Uso: node scripts\/migrate/],
    ['scripts/doc-sync/index.ts', /Uso: node scripts\/doc-sync/],
    ['scripts/padronizar/index.ts', /Uso: node scripts\/padronizar/],
    ['scripts/backup/index.ts', /Uso: node scripts\/backup/],
    ['scripts/backup/restaurar.ts', /Uso: node scripts\/backup\/restaurar/],
    [
      'scripts/cloudinary-limpeza/index.ts',
      /Uso: node scripts\/cloudinary-limpeza/,
    ],
    ['scripts/verificar-links/index.ts', /Uso: node scripts\/verificar-links/],
    ['scripts/alt-texto/index.ts', /Uso: node scripts\/alt-texto/],
    ['scripts/estrutura/index.ts', /Uso: node scripts\/estrutura/],
    ['scripts/ingestao/index.ts', /Uso: node scripts\/ingestao/],
    ['scripts/ingestao/remover.ts', /Uso: node scripts\/ingestao\/remover/],
    ['scripts/assistente/index.ts', /Uso: node scripts\/assistente\/index/],
    ['scripts/assistente/avaliar.ts', /Uso: node scripts\/assistente\/avaliar/],
    [
      'scripts/migrate/adaptadores/smartshare-kb.ts',
      /Uso: node scripts\/migrate\/adaptadores/,
    ],
  ])('%s', async (script, saida) => {
    // Sem argumentos o adaptador mostra o uso e sai com 2: lê a saída mesmo assim.
    const { stdout } = await executar(process.execPath, [
      script,
      ...(script.includes('adaptadores') ? [] : ['--ajuda']),
    ]).catch((e: { stdout: string }) => e)
    expect(stdout).toMatch(saida)
  })
})
