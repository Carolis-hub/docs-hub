---
description: Organiza uma pasta de documentos soltos em formato de documentação (pasta <Produto>_<versao>_formatada) antes da ingestão
argument-hint: '"<pasta de origem>" --produto "<nome>" --versao "<versao>" [--saida "<pasta>"]'
---

Você vai transformar uma pasta de documentos **desorganizados** em uma pasta de
documentação organizada, no padrão do docs-hub, **antes** da ingestão. Fale em
português do Brasil, em linguagem simples, e use comandos copiáveis para o
PowerShell quando precisar da ajuda do usuário. Argumentos recebidos: `$ARGUMENTS`

## Antes de começar

1. Se esta sessão for na nuvem, ela **não enxerga os arquivos da máquina do
   usuário**. Diga isso e peça que rode o comando na máquina dele (Claude Code
   no Windows), ou que informe o conteúdo. Só continue sozinho se a pasta de
   origem existir de verdade.
2. Leia `docs/padrao-de-manual.md`: é **a** referência de como escrever. Não
   crie outro padrão.
3. Colete o que faltar, perguntando: **pasta de origem**, **nome do produto**
   e **versão**. Sem os três, não comece.
4. Segredos nunca entram na saída: se achar senha, chave ou dado interno nos
   documentos, não copie; avise o usuário. O repositório é público, e a pasta
   de saída **não** deve ficar dentro dele.

## Onde salvar

Pasta **irmã** da origem, no explorador de arquivos, com o nome
`<Produto>_<versao>_formatada` (sem acentos e espaços trocados por `-`).
Exemplo: `C:\projetos\dados\SmartShare_4_formatada`. Se `--saida` foi dado,
use-o. Se a pasta já existir, **pergunte** antes de mexer; nunca apague nem
sobrescreva sem confirmação. Nunca altere a pasta de origem.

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

1. **Inventário**: liste os arquivos da origem (tipo, tamanho, título) e o
   inventário de imagens (veja "Imagens"). Aceite
   `.md`, `.html` e `.txt`. `.docx`/`.pdf` a ingestão ainda não lê: converta o
   texto para `.md` se der, ou liste como "não tratados".
2. **Proposta de estrutura**, **sem escrever nada ainda**: **ignore as pastas
   da origem** e reorganize por assunto e por jornada do usuário (por exemplo:
   Primeiros passos, Cadastros, Operação do dia a dia, Configurações,
   Relatórios, Dúvidas frequentes), em até **dois níveis** de pastas
   (grupo e, se precisar, subgrupo). Junte arquivos curtos do mesmo assunto,
   divida os que tratam de vários assuntos (sem perder conteúdo) e ordene as
   pastas e os arquivos com prefixo numérico (`01-`, `02-`) e classifique cada
   arquivo como procedimento, tela/funcionalidade ou configuração. Mostre
   duas tabelas: `arquivo original → pasta/arquivo novo → tipo` e
   `imagem → artigo → seção`. Aponte duplicados, arquivos e imagens sem lugar
   claro. **Espere a confirmação do usuário.**
3. **Escrever** na pasta de saída, um `.md` por artigo, com `#` título e a
   estrutura do tipo escolhido em `docs/padrao-de-manual.md`. Nomes de arquivo
   curtos, minúsculos e com `-`.
   - **Não invente** telas, campos, passos, números ou regras. Se faltar
     informação, deixe `[Confirmar: …]` no texto.
   - **Não apague conteúdo**: tudo que o original diz continua dito.
   - Telas: siga "Como detalhar uma tela ou funcionalidade".
   - Imagens: copie conforme "Imagens", com texto alternativo descritivo.
4. **Índice e pendências**: crie `LEIAME.md` na raiz da saída com produto,
   versão, data, a tabela origem → destino (arquivos e imagens, com os nomes
   antigos), os `[Confirmar: …]`, os duplicados, os não tratados e as imagens
   soltas, faltando ou com dado sensível.
5. **Conferir** e mostrar os números ao usuário: toda imagem citada existe ao
   lado do artigo; nenhum texto alternativo vazio ou genérico; imagens na
   origem = copiadas + pendentes; contagem de documentos de entrada e saída
   bate com o `LEIAME.md`; todo item visível de uma tela está na tabela de
   elementos ou marcado com `[Confirmar: …]`. Releia amostras, incluindo um
   artigo de tela.
6. **Próximo passo** (só sugerir; **não rodar** sem o usuário pedir): primeiro a
   simulação, depois, com confirmação, a gravação:
   `npm run ingestao -- "<pasta de saída>" --projeto docs-hub-dev-16c1f --produto "<nome>" --sem-imagens`
   e, se o resultado estiver certo, repita com `--gravar`. Com `--sem-imagens`
   as imagens viram o aviso `[Imagem não migrada: …]`; para enviá-las, tire a
   opção e defina `CLOUDINARY_CLOUD_NAME` e `CLOUDINARY_UPLOAD_PRESET` (ainda
   não exercitado de verdade). Lembre de abrir **Revisão** como admin para
   aprovar.

Ao terminar, diga o que foi feito, quantos `[Confirmar: …]` ficaram, o que não
foi tratado, quantas imagens foram mantidas e quantas ficaram pendentes, e que a IA aqui só **organiza e reescreve**: quem aprova e publica
é uma pessoa na tela **Revisão**.
