// @vitest-environment node
import { mkdtemp, readFile, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'
import {
  arquivoLocal,
  nomeDaPastaFormatada,
  salvarCopiaLocal,
} from './copia-local.ts'

let base: string
beforeAll(async () => {
  base = await mkdtemp(path.join(tmpdir(), 'copia-'))
})
afterAll(async () => {
  await rm(base, { recursive: true, force: true })
})

describe('nomeDaPastaFormatada', () => {
  it('monta Produto_versao_formatada sem acentos nem espaços', () => {
    expect(nomeDaPastaFormatada('Pricefy', '1')).toBe('Pricefy_1_formatada')
    expect(nomeDaPastaFormatada('Gestão de Preços', '4.2')).toBe(
      'Gestao-de-Precos_4.2_formatada',
    )
    expect(nomeDaPastaFormatada('Pricefy', '')).toBe('Pricefy_formatada')
  })
})

describe('arquivoLocal', () => {
  it('devolve o título como H1 no Markdown', () => {
    expect(
      arquivoLocal({
        caminho: 'a/b.txt',
        titulo: 'Como fazer',
        conteudo: 'Passo\n',
        formato: 'markdown',
      }),
    ).toEqual({ caminho: 'a/b.md', texto: '# Como fazer\n\nPasso\n' })
  })
  it('gera HTML completo para conteúdo HTML', () => {
    const r = arquivoLocal({
      caminho: 'x.txt',
      titulo: 'A <b>',
      conteudo: '<p>oi</p>',
      formato: 'html',
    })
    expect(r.caminho).toBe('x.html')
    expect(r.texto).toContain('<h1>A &lt;b&gt;</h1>')
  })
})

describe('salvarCopiaLocal', () => {
  it('grava na estrutura de pastas, com LEIAME, e recusa caminho fora', async () => {
    const pasta = path.join(base, 'Pricefy_1_formatada')
    const r = await salvarCopiaLocal(
      pasta,
      { produto: 'Pricefy', versao: '1', geradoEm: new Date() },
      [
        {
          caminho: 'guias/a.md',
          titulo: 'A',
          conteudo: 'x',
          formato: 'markdown',
        },
        {
          caminho: '../fora.md',
          titulo: 'F',
          conteudo: 'x',
          formato: 'markdown',
        },
        {
          caminho: 'guias/A.md',
          titulo: 'A2',
          conteudo: 'y',
          formato: 'markdown',
        },
      ],
    )
    expect(r.escritos).toEqual(['guias/a.md'])
    expect(r.pulados.map((p) => p.caminho).sort()).toEqual([
      '../fora.md',
      'guias/A.md',
    ])
    expect(await readFile(path.join(pasta, 'guias', 'a.md'), 'utf8')).toBe(
      '# A\n\nx',
    )
    expect(await readFile(path.join(pasta, 'LEIAME.md'), 'utf8')).toContain(
      '[guias/a.md](guias/a.md)',
    )
  })
})
