import { mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { getApps, initializeApp } from 'firebase-admin/app'
import { getFirestore } from 'firebase-admin/firestore'
import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest'
import { ingerir } from '../../scripts/ingestao/ingerir'
import { removerFonte } from '../../scripts/ingestao/remocao'
import { criarResolvedorImagens } from '../../scripts/migrate/images'

const db = () =>
  getFirestore(getApps()[0] ?? initializeApp({ projectId: 'demo-docs-hub' }))

let pasta: string
const escrever = async (rel: string, texto: string) => {
  await mkdir(path.dirname(path.join(pasta, rel)), { recursive: true })
  await writeFile(path.join(pasta, rel), texto)
}
const ingestao = () =>
  ingerir(db(), {
    pasta,
    produto: 'Pricefy',
    fonte: 'pricefy-docs',
    gravar: true,
    autorId: 'ingestao',
    agora: 1_700_000_000_000,
    resolverImagem: criarResolvedorImagens({
      baseDir: pasta,
      cache: new Map(),
      pular: true,
      cloudinary: null,
    }),
  })
const remover = (extra = {}) =>
  removerFonte(db(), {
    fonte: 'pricefy-docs',
    gravar: true,
    autorId: 'ingestao',
    incluirEditados: false,
    agora: 1_700_000_100_000,
    ...extra,
  })
const contar = async (colecao: string) =>
  (await db().collection(colecao).get()).size
const titulos = async () =>
  (await db().collection('articles').get()).docs.map((d) => d.get('titulo'))

beforeAll(async () => {
  pasta = await mkdtemp(path.join(tmpdir(), 'remocao-it-'))
})
afterAll(() => rm(pasta, { recursive: true, force: true }))

beforeEach(async () => {
  await fetch(
    'http://127.0.0.1:8080/emulator/v1/projects/demo-docs-hub/databases/(default)/documents',
    { method: 'DELETE' },
  )
  await rm(pasta, { recursive: true, force: true })
  await mkdir(pasta, { recursive: true })
  await db().doc('blocks/p-pf').set({
    nome: 'Pricefy',
    slug: 'pricefy',
    parentId: null,
    productId: 'p-pf',
  })
  await escrever('a.md', '# Artigo A\n\nTexto de A.\n')
  await escrever('guias/b.md', '# Artigo B\n\nTexto de B.\n')
  await escrever('guias/avancado/c.md', '# Artigo C\n\nTexto de C.\n')
})

describe('remover uma ingestão', () => {
  it('simulação não apaga nada', async () => {
    await ingestao()
    const antes = await contar('articles')
    const r = await remover({ gravar: false })
    expect(r.removidos).toHaveLength(3)
    expect(r.blocos).toHaveLength(2)
    expect(await contar('articles')).toBe(antes)
  })

  it('apaga artigos, subprodutos, registros e o painel, e deixa o produto', async () => {
    await ingestao()
    await db()
      .doc('blocks/p-pf')
      .get()
      .then((s) => expect(s.exists).toBe(true))
    const r = await remover()
    expect(r.removidos).toHaveLength(3)
    expect(r.mantidos).toHaveLength(0)
    expect(await contar('articles')).toBe(0)
    expect(await contar('fontes')).toBe(0)
    expect(await contar('sincronizacoes')).toBe(0)
    const blocos = (await db().collection('blocks').get()).docs.map((d) => d.id)
    expect(blocos).toEqual(['p-pf'])
    const log = (await db().collection('auditLog').get()).docs.map((d) =>
      d.get('acao'),
    )
    expect(log).toContain('ingestao.remover')
  })

  it('permite ingerir de novo depois de remover', async () => {
    await ingestao()
    await remover()
    const r = await ingestao()
    expect(r.contagem.novo).toBe(3)
  })

  it('mantém artigo publicado e artigo editado por uma pessoa', async () => {
    await ingestao()
    const docs = (await db().collection('articles').get()).docs
    const por = (t: string) => docs.find((d) => d.get('titulo') === t)!
    await por('Artigo A').ref.update({ status: 'published' })
    await por('Artigo B').ref.update({ atualizadoPor: 'uid-de-pessoa' })

    const r = await remover()
    expect(r.removidos.map((x) => x.titulo)).toEqual(['Artigo C'])
    expect(r.mantidos.map((x) => x.titulo).sort()).toEqual([
      'Artigo A',
      'Artigo B',
    ])
    expect((await titulos()).sort()).toEqual(['Artigo A', 'Artigo B'])
    // O painel e o registro dos mantidos ficam; o subproduto "guias" ainda tem o B.
    expect(await contar('sincronizacoes')).toBe(1)
    expect(await contar('fontes')).toBe(2)
    const nomes = (await db().collection('blocks').get()).docs.map((d) =>
      d.get('nome'),
    )
    expect(nomes).toContain('Guias')
    expect(nomes).not.toContain('Avancado')
  })

  it('--incluir-editados remove o editado, mas nunca o publicado', async () => {
    await ingestao()
    const docs = (await db().collection('articles').get()).docs
    const por = (t: string) => docs.find((d) => d.get('titulo') === t)!
    await por('Artigo A').ref.update({ status: 'published' })
    await por('Artigo B').ref.update({ atualizadoPor: 'uid-de-pessoa' })
    const r = await remover({ incluirEditados: true })
    expect(r.removidos.map((x) => x.titulo).sort()).toEqual([
      'Artigo B',
      'Artigo C',
    ])
    expect(await titulos()).toEqual(['Artigo A'])
  })

  it('apaga também versões, comentários e a alteração pendente', async () => {
    await ingestao()
    const a = (await db().collection('articles').get()).docs[0]!
    await a.ref.collection('comentarios').doc('c1').set({ texto: 'oi' })
    await a.ref.collection('revisoes').doc('atual').set({ titulo: 'x' })
    await remover()
    const sobrou = await db().collectionGroup('comentarios').get()
    expect(sobrou.size).toBe(0)
    expect((await db().collectionGroup('revisoes').get()).size).toBe(0)
  })

  it('fonte inexistente não apaga nada', async () => {
    await ingestao()
    const r = await remover({ fonte: 'outra-fonte' })
    expect(r.removidos).toHaveLength(0)
    expect(await contar('articles')).toBe(3)
  })
})
