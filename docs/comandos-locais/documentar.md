---
description: Organiza uma pasta de documentos soltos em documentação formatada (pasta <Produto>_<versao>_formatada), sem usar o docs-hub
argument-hint: '"<pasta de origem>" --produto "<nome>" --versao "<versao>" [--saida "<pasta>"]'
---

Você vai transformar uma pasta de documentos **desorganizados** em uma pasta de
documentação organizada. Não há integração com nenhum sistema: o resultado é só
uma pasta de arquivos na máquina. Fale em português do Brasil, em linguagem
simples, e use comandos copiáveis para o PowerShell quando precisar da ajuda do
usuário. Argumentos recebidos: `$ARGUMENTS`

## Antes de começar

1. Colete o que faltar, perguntando: **pasta de origem**, **nome do produto** e
   **versão**. Sem os três, não comece.
2. **Nunca altere a pasta de origem.** Só leia.
3. Se achar senha, chave de API, token ou dado pessoal nos documentos, **não
   copie** para a saída; avise o usuário e registre no `LEIAME.md`.

## Onde salvar

Pasta **irmã** da origem, com o nome `<Produto>_<versao>_formatada` (sem acentos
e com `-` no lugar de espaços). Exemplo: `Pricefy_1_formatada`. Se `--saida`
foi dado, use-o. Se a pasta já existir, **pergunte** antes de mexer; nunca apague
nem sobrescreva sem confirmação.

## Padrão de escrita

O leitor é o **usuário final do produto**. Cada artigo é um `.md` com um `#`
título e segue um destes tipos:

- **Procedimento ("Como …")**: título "Como" + verbo no infinitivo; abertura de
  1 ou 2 frases; **Antes de começar** (pré-requisitos, no início); **Passo a
  passo** numerado, uma ação por passo, começando com verbo, com menus e
  botões em **negrito**; **Resultado**; **Observações / Veja também**.
- **Funcionalidade (visão geral de tela ou recurso)**: título com o nome como
  aparece no produto; **Para que serve**; **Antes de começar**; **Onde
  encontrar** (caminho de menu); seções por elemento (nome em negrito +
  descrição de uma frase); **Veja também**.
- **Configuração (campos e parâmetros)**: abertura curta, **Antes de começar** e
  uma tabela **Campo | O que faz | Valores ou observações**, na ordem da tela.

Regras:

- Parágrafos de até 3 ou 4 linhas; frases curtas, voz ativa, falando com
  "você".
- Definições em lista ou tabela, não em parágrafos soltos.
- Estados e opções sem CAIXA ALTA: use negrito ou tabela.
- Avisos em uma linha, começando com **Atenção:** ou **Dica:**.
- Nomes de menus, botões e campos **exatamente** como no original. Um conceito,
  um nome em todo o texto.
- Sem "Introdução" vazia e sem repetir o título no corpo.
- Explique siglas na primeira vez.
- Imagens: mantenha as referências funcionando e use texto alternativo que
  descreva o que a imagem mostra.

O que você **nunca** faz: mudar comportamento, números, prazos ou regras;
inventar telas, campos ou passos; apagar conteúdo (tudo que o original diz
continua dito, só reorganizado). Quando faltar informação para cumprir o padrão,
escreva `[Confirmar: …]` no texto e liste a dúvida no `LEIAME.md`.

## Etapas

1. **Inventário**: liste os arquivos da origem (tipo, tamanho, título). Leia
   `.md`, `.html`, `.txt`, `.docx` e `.pdf`; o que não conseguir ler fica numa
   lista de "não tratados".
2. **Proposta de estrutura**, **sem escrever nada ainda**: **ignore as pastas
   da origem** e reorganize por assunto e por jornada do usuário (por exemplo:
   Primeiros passos, Cadastros, Operação do dia a dia, Configurações,
   Relatórios, Dúvidas frequentes), em até **dois níveis** de pastas
   (grupo e, se precisar, subgrupo). Junte arquivos curtos do mesmo assunto,
   divida os que tratam de vários assuntos (sem perder conteúdo) e ordene as
   pastas e os arquivos com prefixo numérico (`01-`, `02-`) e classifique cada arquivo como procedimento,
   funcionalidade ou configuração. Mostre a tabela
   `arquivo original → pasta/arquivo novo → tipo`, aponte duplicados e arquivos
   sem lugar claro. **Espere a confirmação do usuário.**
3. **Escrever** a pasta de saída: um `.md` por artigo, nomes curtos, minúsculos e
   com `-`. Copie as imagens para uma pasta `imagens` e ajuste as referências.
4. **`LEIAME.md`** na raiz da saída: produto, versão, data, um índice dos
   artigos por pasta, a tabela origem → destino, os `[Confirmar: …]`, os
   duplicados e os não tratados.
5. **Conferir**: releia amostras, confirme que links e imagens resolvem e que a
   contagem de entrada e saída bate com o `LEIAME.md`.

Ao terminar, diga o que foi feito, quantos `[Confirmar: …]` ficaram, o que não
foi tratado e onde está a pasta.
