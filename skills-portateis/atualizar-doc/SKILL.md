---
name: atualizar-doc
description: Atualiza documentação antiga para um padrão melhor de manual, comparando o KB e a documentação antiga com a versão atual do sistema rodando numa VM, e tira prints das telas que mudaram. Use quando o usuário pedir para atualizar, revisar, padronizar ou conferir artigos/manuais contra o sistema atual, ou para refazer prints de documentação.
argument-hint: '<artigos ou pasta> --url <endereço do sistema>'
---

# Atualizar documentação antiga com base no sistema atual

Compara a documentação antiga (KB e artigos) com o que o **sistema atual**
realmente mostra, reescreve no padrão de manual e **tira prints só das telas
que mudaram**. Fale em português do Brasil, em linguagem simples, e dê comandos
copiáveis (no sistema do usuário, normalmente Windows/PowerShell). Argumentos
recebidos: `$ARGUMENTS`

## Regras que valem o tempo todo

- **Fiel ao sistema:** só afirme o que viu na tela ou leu numa fonte. Se não der
  para concluir (passo, caminho de menu, comportamento), escreva
  `[Confirmar: …]` no texto e liste a dúvida. Nunca invente telas, campos ou passos.
- **Não mude** números, prazos, nomes e regras de negócio que a tela não contradiga.
- **Só leitura na VM:** navegue e abra telas, mas **não grave, exclua, envie nem
  altere dados**. Se um passo exigir isso, pare e pergunte (ou use um registro
  de teste indicado pelo usuário).
- **Segredos:** nunca peça, mostre nem repita senhas, tokens ou chaves. O login
  é feito pelo próprio usuário na janela do navegador.
- **Não publique nada por conta própria.** Entregue arquivos para revisão
  humana; só grave em sistemas externos com confirmação explícita.
- **Prints sem dado real:** antes de salvar, confira se há nome de cliente,
  CPF, e-mail ou dado sensível visível. Se houver, avise e use outro registro
  ou desfoque. Se o repositório for público, prints e textos internos ficam
  **fora** dele.

## Passo 0: combinar o que falta

Em **uma única mensagem**, confirme o que não veio em `$ARGUMENTS`:

1. **Endereço do sistema na VM** e a **versão** (para citar no relatório).
2. **Fonte antiga:** pasta do KB (`.md`) e/ou da documentação antiga (`.md`,
   `.html`, exportação, ou o endereço do site antigo, se acessível).
3. **Quais artigos:** ids, títulos ou todos. Para muitos artigos, comece por um
   lote de 5 a 10 e peça confirmação antes de seguir.
4. **Padrão de manual:** se o projeto tem um arquivo de padrão (por exemplo
   `docs/padrao-de-manual.md`), use-o. Se não tem, use o **padrão embutido**
   abaixo e diga isso ao usuário.
5. **Pasta de saída** (sugira `./atualizacao/<produto>/<artigo>/`, fora do
   controle de versão se o repositório for público).

Se a sessão não alcançar a VM ou o site antigo (nuvem, rede interna), diga isso
e entregue os comandos para o usuário rodar na máquina dele.

## Etapas (por artigo)

### 1. Levantar as fontes

Junte, sem editar nada: o `.md` do KB antigo, a documentação antiga, as imagens
citadas e seus textos alternativos. Se as fontes divergirem entre si, anote:
já é um achado. Defina o tipo do artigo (Procedimento, Funcionalidade ou
Configuração). Salve em `01-fontes.md`.

### 2. Extrair o que dá para conferir na tela

Lista numerada, salva em `02-afirmacoes.md`: caminho de menu; nomes de botões,
abas, campos e opções (exatamente como escritos); cada passo e seu resultado;
valores, estados e pré-requisitos (módulo, licença, perfil); cada imagem e a
tela que deveria mostrar.

### 3. Conferir no sistema atual

Use um navegador automatizado em modo **visível** (Playwright; se faltar,
`npx playwright install chromium`) ou, se estiver disponível, um navegador que o
ambiente já ofereça.

1. Abra a VM. Peça ao usuário que **faça o login na janela**; salve a sessão
   (`storageState`) em arquivo local fora do Git para não pedir de novo.
2. Siga as afirmações, uma a uma, e dê um veredito:

| Veredito        | Significa                                                |
| --------------- | -------------------------------------------------------- |
| **Igual**       | A tela confirma o texto antigo                           |
| **Mudou**       | Existe, mas nome, lugar, passo ou aparência são outros   |
| **Removido**    | Não existe mais no sistema atual                         |
| **Novo**        | Existe na tela e não está na documentação                |
| **Não conferi** | Faltou acesso, permissão, módulo ou dado (diga o motivo) |

Salve em `03-comparacao.md`, com o texto antigo e o que a tela mostra lado a lado.

### 4. Prints (só do que mudou)

- Print de cada tela **Mudou**, **Novo** ou com imagem antiga **desatualizada**.
  Telas **Iguais** não ganham print novo.
- Janela de tamanho fixo (ex.: 1440×900), tema padrão, com o elemento
  importante visível; recorte a área relevante quando ajudar.
- Arquivo `NN-descricao-curta.png` em `prints/`. Uma imagem por conceito.
- Texto alternativo de cada print em `prints/alt-textos.md`: descreve **o que a
  imagem mostra e por que importa** (nunca "print" ou "imagem").
- Liste os prints ao usuário e peça a conferência de dado sensível **antes** de seguir.

### 5. Reescrever no padrão

Gere `atualizado/<slug>.md`, mantendo o front matter do original (se houver) e
seguindo o padrão (do projeto ou o embutido abaixo). Use os nomes de menus e
botões **da VM atual**. Imagens novas ficam logo após o parágrafo que as
explica. O que ficou **Removido** sai; o **Novo** entra; o que não foi
conferido leva `[Confirmar: …]`.

### 6. Relatório

Escreva `RELATORIO.md`: artigo, versão do sistema, data, contagem de vereditos,
lista de prints, itens `[Confirmar]` e riscos. Mostre ao usuário um resumo curto
por artigo e o texto novo dos mais alterados. Se o projeto tiver um fluxo de
importação ou revisão (ferramenta própria, PR, CMS), diga qual é o próximo passo
e **só rode com confirmação**.

## Padrão de manual embutido (use se o projeto não tiver um)

**Princípios:** orientado à tarefa; escaneável (títulos, listas, tabelas, passos
numerados); fiel ao produto (nomes exatos da tela); uma coisa, um nome.

**Procedimento ("Como …"):** título "Como" + verbo no infinitivo; abertura de 1 a
2 frases; **Antes de começar** (permissão, módulo, dados) no início; passo a
passo numerado, uma ação por passo, começando com verbo, menus e botões em
**negrito**; **Resultado**; **Observações / Veja também**.

**Funcionalidade:** título com o nome como na tela; para que serve; antes de
começar; onde encontrar ("Menu › Tela"); cada elemento como item de lista ou
linha de tabela (**nome** + uma frase); veja também.

**Configuração:** abertura curta, antes de começar e tabela
**Campo | O que faz | Valores ou observações**, na ordem da tela.

**Escrita:** parágrafos de até 3 ou 4 linhas; frases curtas na voz ativa,
falando com "você"; definições em lista ou tabela; estados e opções sem CAIXA
ALTA; não dependa de posição ("figura abaixo"), escreva "Veja a tela **X**";
avisos em uma linha com **Atenção:** ou **Dica:**; explique siglas na primeira
vez; sem repetir o título no corpo e sem "Introdução" vazia.

**Imagens:** texto alternativo descritivo, nunca vazio.

## Ao terminar

Diga: o que foi feito por artigo e onde estão os arquivos; o que **não** foi
verificado de verdade (telas sem acesso ou permissão, qualquer etapa que dependa
de chave ou serviço externo); e o próximo passo.
