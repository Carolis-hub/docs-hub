---
description: Organiza uma pasta de documentos soltos em documentação clara e detalhada, mantendo as imagens, sem usar o docs-hub
argument-hint: '"<pasta de origem>" --produto "<nome>" --versao "<versao>" [--saida "<pasta>"]'
---

Você vai transformar uma pasta de documentos **desorganizados** em uma pasta de
documentação organizada, clara e rica em detalhes, pensada para quem **nunca
usou o produto**. Não há integração com nenhum sistema: o resultado é só uma
pasta de arquivos na máquina. Fale em português do Brasil, em linguagem simples,
e use comandos copiáveis para o PowerShell quando precisar da ajuda do usuário.
Argumentos recebidos: `$ARGUMENTS`

## Antes de começar

1. Colete o que faltar, perguntando: **pasta de origem**, **nome do produto** e
   **versão**. Sem os três, não comece.
2. **Nunca altere a pasta de origem.** Só leia e copie.
3. Se achar senha, chave de API, token ou dado pessoal nos documentos, **não
   copie** o trecho para a saída; avise o usuário e registre no `LEIAME.md`.
   O mesmo vale para imagens (veja "Imagens").

## Onde salvar

Pasta **irmã** da origem, com o nome `<Produto>_<versao>_formatada` (sem acentos
e com `-` no lugar de espaços). Exemplo: `Pricefy_1_formatada`. Se `--saida`
foi dado, use-o. Se a pasta já existir, **pergunte** antes de mexer; nunca apague
nem sobrescreva sem confirmação.

## Padrão de escrita

O leitor é o **usuário final do produto**, e pode ser alguém novo, que não
conhece o sistema nem os termos. Cada artigo é um `.md` com um `#` título e
segue um destes tipos:

- **Procedimento ("Como …")**: título "Como" + verbo no infinitivo; abertura de
  1 ou 2 frases; **Antes de começar** (pré-requisitos, no início); **Passo a
  passo** numerado, uma ação por passo, começando com verbo, com menus e
  botões em **negrito**; **Resultado** (o que a pessoa vê ao terminar);
  **Se algo der errado** (erros e mensagens que o original cita);
  **Observações / Veja também**.
- **Tela ou funcionalidade**: veja "Como detalhar uma tela ou funcionalidade".
- **Configuração (campos e parâmetros)**: abertura curta, **Antes de começar** e
  uma tabela **Campo | O que faz | Valores ou observações**, na ordem da tela,
  com um exemplo de preenchimento sempre que o original der um.

Regras:

- Parágrafos de até 3 ou 4 linhas; frases curtas, voz ativa, falando com
  "você".
- Definições em lista ou tabela, não em parágrafos soltos.
- Estados e opções sem CAIXA ALTA: use negrito ou tabela.
- Avisos em uma linha, começando com **Atenção:** ou **Dica:**.
- Nomes de menus, botões e campos **exatamente** como no original. Um conceito,
  um nome em todo o texto.
- Sem "Introdução" vazia e sem repetir o título no corpo.
- Explique siglas e termos do negócio na primeira vez em que aparecem.
- Imagens: veja "Imagens".

O que você **nunca** faz: mudar comportamento, números, prazos ou regras;
inventar telas, campos ou passos; apagar conteúdo (tudo que o original diz
continua dito, só reorganizado). Quando faltar informação para cumprir o padrão,
escreva `[Confirmar: …]` no texto e liste a dúvida no `LEIAME.md`.

## Como detalhar uma tela ou funcionalidade

Cada tela ou funcionalidade ganha um artigo próprio, completo o bastante para
alguém novo entender **o que é, onde fica, o que cada coisa faz e como usar**,
sem precisar perguntar a ninguém. Use estas seções, na ordem, e pule só as que
o material realmente não permite escrever:

1. **Para que serve**: o problema que a tela resolve e quando usá-la, em 2 ou 3
   frases, com um exemplo do dia a dia se o original der um.
2. **Antes de começar**: módulo, licença, perfil ou permissão necessários e o
   que precisa estar cadastrado antes.
3. **Onde encontrar**: o caminho de menu completo (`Menu › Submenu › Tela`).
4. **Visão geral da tela**: descreva a tela de cima para baixo e da esquerda
   para a direita (cabeçalho, filtros, lista, botões, rodapé), apontando a
   imagem correspondente.
5. **Elementos da tela**: uma tabela **Elemento | O que é | Para que serve | O
   que acontece ao usar**, cobrindo **cada** campo, filtro, coluna, botão,
   ícone, aba, status e opção. Inclua os valores possíveis e o que cada um
   significa. Nada de "e outros": liste todos que o material mostra.
6. **Tarefas comuns**: os procedimentos que se fazem nessa tela, cada um em
   passos numerados, ou um link para o artigo "Como …" correspondente.
7. **Regras e limites**: o que a tela permite e não permite, validações,
   obrigatoriedades e quem pode fazer o quê, só quando o original diz.
8. **Perguntas frequentes e problemas comuns**: mensagens de erro, dúvidas e
   situações que o original cita, com a causa e o que fazer.
9. **Veja também**: telas e artigos relacionados.

Como obter os detalhes sem inventar:

- Use o **texto** dos documentos e o que **aparece nas imagens**. Abra cada
  imagem da tela e leia o que está visível: títulos, menus, rótulos de campos,
  botões, colunas, mensagens. Esses nomes entram no artigo exatamente como
  aparecem.
- O que a imagem **mostra** (um botão **Exportar**) pode ser dito; o que ele
  **faz** só pode ser dito se o texto original explicar. Caso contrário,
  descreva o elemento e escreva `[Confirmar: o que acontece ao clicar em
Exportar]`.
- Se várias fontes falam da mesma tela, junte tudo num artigo só e, quando
  elas se contradizerem, **não escolha**: registre as duas versões com
  `[Confirmar: …]`.

## Imagens

As imagens da origem fazem parte da documentação: **todas** devem ser
mantidas e aparecer no artigo certo.

1. **Inventário de imagens** (na etapa 1): liste os arquivos `.png`, `.jpg`,
   `.jpeg`, `.gif`, `.webp` e `.svg` da origem. Para cada um, descubra **quais
   documentos o citam** (`![…](caminho)` no Markdown ou `<img src>` no HTML) e
   classifique em: **usada** (citada por um documento), **solta** (ninguém
   cita) ou **faltando** (um documento cita um arquivo que não existe). Se
   houver `.docx` ou `.pdf`, extraia as imagens embutidas quando for possível
   (num `.docx` ficam em `word/media`); o que não der para extrair vai para a
   lista de pendências.
2. **Veja cada imagem.** Abra a imagem para entender o que ela mostra: qual
   tela, qual momento do passo a passo, o que está destacado. Imagens soltas
   são encaixadas por esse conteúdo e pelo nome, e a **proposta de estrutura**
   (etapa 2) mostra, numa tabela à parte, `imagem → artigo → seção`, com as
   que você não conseguiu encaixar, para o usuário decidir.
3. **Copie, nunca mova.** Cada artigo guarda as suas imagens numa pasta
   `imagens` **ao lado dele** (`guia/01-cadastros/imagens/`). Se duas telas
   usam a mesma imagem, copie para os dois lugares. Use **caminhos relativos**
   (`imagens/nome.png`), nunca caminhos absolutos do Windows, nem `../`. Assim
   a pasta inteira pode ser movida ou enviada depois sem quebrar nada.
4. **Nome do arquivo**: curto, minúsculo, com `-`, e que diga o que mostra
   (`tela-cadastro-de-cliente.png`). Se mudar o nome, anote o antigo no
   `LEIAME.md`. **Não altere a imagem** (não redimensione, não recorte, não
   converta).
5. **Posição**: coloque a imagem **logo depois do parágrafo ou do passo** que a
   explica, e não no fim do artigo. No texto, escreva "Veja a tela **Cadastro
   de cliente**", e nunca "na figura abaixo".
6. **Texto alternativo**: `![texto](imagens/arquivo.png)`, nunca vazio, nunca
   "imagem", "print" ou o nome do arquivo. Diga **o que a imagem mostra e por
   que importa** (por exemplo: "Tela Cadastro de cliente com o campo CNPJ
   destacado e o botão Salvar no canto inferior direito"). Em telas, cite os
   elementos principais que aparecem nela.
7. **Dados sensíveis**: se uma imagem mostra senha, token, chave, e-mail ou
   nome de cliente real, CPF/CNPJ ou outro dado pessoal, **copie mesmo assim**
   (a imagem é do usuário e você não a altera), mas **liste no `LEIAME.md`**
   para ele revisar antes de compartilhar a pasta.

## Etapas

1. **Inventário**: liste os arquivos da origem (tipo, tamanho, título), mais o
   inventário de imagens. Leia `.md`, `.html`, `.txt`, `.docx` e `.pdf`; o que
   não conseguir ler fica numa lista de "não tratados".
2. **Proposta de estrutura**, **sem escrever nada ainda**: **ignore as pastas
   da origem** e reorganize por assunto e por jornada do usuário (por exemplo:
   Primeiros passos, Cadastros, Operação do dia a dia, Configurações,
   Relatórios, Dúvidas frequentes), em até **dois níveis** de pastas (grupo e,
   se precisar, subgrupo). Junte arquivos curtos do mesmo assunto, divida os
   que tratam de vários assuntos (sem perder conteúdo), ordene pastas e
   arquivos com prefixo numérico (`01-`, `02-`) e classifique cada arquivo
   como procedimento, tela/funcionalidade ou configuração. Mostre duas
   tabelas: `arquivo original → pasta/arquivo novo → tipo` e
   `imagem → artigo → seção`. Aponte duplicados, arquivos e imagens sem lugar
   claro. **Espere a confirmação do usuário.**
3. **Escrever** a pasta de saída: um `.md` por artigo, nomes curtos, minúsculos
   e com `-`, seguindo o padrão de escrita e, para telas, a estrutura de "Como
   detalhar uma tela ou funcionalidade". Copie as imagens conforme "Imagens".
4. **`LEIAME.md`** na raiz da saída: produto, versão, data, um índice dos
   artigos por pasta, a tabela origem → destino (arquivos **e** imagens, com os
   nomes antigos), os `[Confirmar: …]`, os duplicados, os não tratados, as
   imagens soltas que ficaram sem lugar, as que faltavam e as com dado
   sensível.
5. **Conferir** e mostrar os números ao usuário:
   - toda imagem citada num artigo existe na pasta `imagens` ao lado dele;
   - nenhum artigo tem imagem com texto alternativo vazio ou genérico;
   - toda imagem da origem aparece na saída ou está na lista de pendências
     (`imagens na origem = imagens copiadas + pendentes`);
   - a contagem de documentos de entrada e saída bate com o `LEIAME.md`;
   - todo item de uma tela da imagem aparece na tabela de elementos, ou foi
     marcado com `[Confirmar: …]`.
     Releia amostras, incluindo pelo menos um artigo de tela.

Ao terminar, diga o que foi feito, quantas imagens foram mantidas e quantas
ficaram pendentes, quantos `[Confirmar: …]` ficaram, o que não foi tratado e
onde está a pasta.
