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

## Etapas

1. **Inventário**: liste os arquivos da origem (tipo, tamanho, título). Aceite
   `.md`, `.html` e `.txt`. `.docx`/`.pdf` a ingestão ainda não lê: converta o
   texto para `.md` se der, ou liste como "não tratados".
2. **Proposta de estrutura**, **sem escrever nada ainda**: **ignore as pastas
   da origem** e reorganize por assunto e por jornada do usuário (por exemplo:
   Primeiros passos, Cadastros, Operação do dia a dia, Configurações,
   Relatórios, Dúvidas frequentes), em até **dois níveis** de pastas
   (grupo e, se precisar, subgrupo). Junte arquivos curtos do mesmo assunto,
   divida os que tratam de vários assuntos (sem perder conteúdo) e ordene as
   pastas e os arquivos com prefixo numérico (`01-`, `02-`) e classifique cada
   arquivo como procedimento, funcionalidade ou configuração. Mostre uma
   tabela `arquivo original → pasta/arquivo novo → tipo`, aponte duplicados e
   arquivos que não sabe onde ficam. **Espere a confirmação do usuário.**
3. **Escrever** na pasta de saída, um `.md` por artigo, com `#` título e a
   estrutura do tipo escolhido em `docs/padrao-de-manual.md`. Nomes de arquivo
   curtos, minúsculos e com `-`.
   - **Não invente** telas, campos, passos, números ou regras. Se faltar
     informação, deixe `[Confirmar: …]` no texto.
   - **Não apague conteúdo**: tudo que o original diz continua dito.
   - Imagens: copie para uma pasta `imagens` ao lado do artigo e mantenha as
     referências funcionando. Não reescreva texto alternativo (isso é do
     `npm run alt-texto`).
4. **Índice e pendências**: crie `LEIAME.md` na raiz da saída com produto,
   versão, data, a tabela origem → destino e a lista de `[Confirmar: …]`,
   duplicados e arquivos não tratados.
5. **Conferir**: releia amostras, confirme que links e imagens resolvem e que
   a contagem de arquivos de entrada e saída bate com o `LEIAME.md`.
6. **Próximo passo** (só sugerir; **não rodar** sem o usuário pedir): primeiro a
   simulação, depois, com confirmação, a gravação:
   `npm run ingestao -- "<pasta de saída>" --projeto docs-hub-dev-16c1f --produto "<nome>" --sem-imagens`
   e, se o resultado estiver certo, repita com `--gravar`. Lembre de abrir
   **Revisão** como admin para aprovar.

Ao terminar, diga o que foi feito, quantos `[Confirmar: …]` ficaram, o que não
foi tratado e que a IA aqui só **organiza e reescreve**: quem aprova e publica
é uma pessoa na tela **Revisão**.
