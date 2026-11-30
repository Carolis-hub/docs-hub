---
description: Atualiza artigos antigos para o padrão de manual, comparando o KB e a documentação antiga com o sistema atual na VM, e tira prints do que mudou
argument-hint: '<ids ou títulos dos artigos | --produto "SmartShare 4"> --url <endereço do sistema na VM>'
---

Você vai atualizar documentação antiga: comparar o que está escrito (KB antigo
e artigos já no docs-hub) com o que o **sistema atual na VM** realmente mostra,
reescrever no padrão de manual e **tirar prints só das telas que mudaram**. Fale
em português do Brasil, em linguagem simples, com comandos copiáveis para o
PowerShell. Argumentos recebidos: `$ARGUMENTS`

## Regras que valem o tempo todo

- **Padrão de escrita:** leia `docs/padrao-de-manual.md` no início e siga-o. É a
  única fonte do padrão (o `npm run padronizar` usa o mesmo arquivo).
- **Fiel ao sistema:** só afirme o que você viu na tela ou leu na fonte. Se a
  fonte e a VM não permitem concluir (passo, caminho de menu, comportamento),
  escreva `[Confirmar: …]` no texto e liste a dúvida. Nunca invente.
- **Nada é publicado por você.** O resultado entra pela fila de Revisão ou como
  Sugestão, e um admin aprova na tela. Nunca use `--publicar`.
- **Nunca use `--gravar` sem o usuário confirmar**, depois de ver o relatório
  da simulação.
- **Segredos:** nunca peça, mostre nem repita senhas, tokens ou chaves. O login
  na VM é feito pelo próprio usuário, na janela do navegador.
- **O repositório é público:** prints, textos extraídos e relatórios ficam em
  `C:\projetos\dados\atualizacao\` (fora do repositório). Não commite imagens
  nem conteúdo interno.
- **Prints sem dado real:** antes de salvar, confira se há nome de cliente, CPF,
  e-mail ou dado sensível visível. Se houver, avise o usuário e use outro
  registro ou desfoque; não grave o print assim.

## Antes de começar

1. Esta sessão pode estar na nuvem. A nuvem **não alcança
   `docs.selbetti.com.br` nem a VM** (rede interna). Se for o caso, diga isso e
   entregue os comandos para o usuário rodar na máquina dele, como no
   `/extrair-kb`. Só execute sozinho se a máquina alcançar a VM.
2. Confirme com o usuário, em uma única mensagem, o que não vier em
   `$ARGUMENTS`:
   - **Endereço da VM** (`--url`) e **versão** do sistema (para citar no relatório).
   - **Quais artigos**: ids, títulos ou um produto inteiro (`--produto`).
     Para produto inteiro, comece por um lote pequeno (5 a 10) e peça
     confirmação antes de seguir.
3. Caminhos padrão (confirme se algum não existir):
   - KB antigo: `C:\projetos\dados\kb\<produto>\…` (ou o extrator em
     `C:\Qualidade\smartshare-kb\smartshare-kb`, rodado com `/extrair-kb`)
   - Exportação neutra: `C:\projetos\dados\export-neutro`
   - Área de trabalho desta skill: `C:\projetos\dados\atualizacao\<produto>\<artigo>\`
   - Projeto: `C:\projetos\docs-hub`; Firebase de teste: `docs-hub-dev-16c1f`

## Etapas

### 1. Levantar as fontes de cada artigo

Para cada artigo, junte e liste (sem editar nada) o que existe:

- **KB antigo**: o `.md` em `kb\<produto>\…` (procure pelo `id:` do front matter
  ou pelo título).
- **Documentação antiga no docs-hub**: o artigo importado (na exportação neutra
  ou lido da tela). Se KB e docs-hub divergirem entre si, anote: a divergência
  já é um achado.
- **Imagens** citadas (`[Imagem não migrada: …]` ou links) e seus textos alternativos.

Salve em `…\<artigo>\01-fontes.md` um resumo: origem de cada trecho e o tipo do
artigo (Procedimento, Funcionalidade ou Configuração, conforme o padrão).

### 2. Extrair as afirmações verificáveis

Do texto antigo, monte uma lista numerada do que pode ser conferido na tela:

- caminho de menu ("Portal › Minhas Atividades");
- nomes de botões, abas, campos e opções (exatamente como estão escritos);
- cada passo de procedimento e o resultado esperado;
- valores, estados e pré-requisitos (módulo, licença, perfil);
- cada imagem e a tela que ela deveria mostrar.

Salve em `…\<artigo>\02-afirmacoes.md`. É o roteiro da próxima etapa.

### 3. Conferir no sistema atual (VM)

Use o navegador automatizado (Playwright; instale na máquina do usuário com
`npx playwright install chromium` se faltar) em modo **visível**, para o
usuário acompanhar e fazer o login.

1. Abra a VM em `--url`. Peça ao usuário que **entre com a conta dele na
   janela**; salve a sessão em `C:\projetos\dados\atualizacao\sessao-vm.json`
   (`storageState`) para não pedir de novo. Esse arquivo nunca vai para o Git.
2. Siga o roteiro das afirmações **só leitura**: navegue, abra telas, passe o
   mouse. **Não grave, exclua, envie nem altere dados na VM**. Se um passo
   exigir alterar dados, pare e pergunte antes (ou use um registro de teste
   indicado pelo usuário).
3. Para cada afirmação, registre o veredito:

   | Veredito        | Significa                                                |
   | --------------- | -------------------------------------------------------- |
   | **Igual**       | A tela confirma o texto antigo                           |
   | **Mudou**       | Existe, mas nome, lugar, passo ou aparência são outros   |
   | **Removido**    | Não existe mais no sistema atual                         |
   | **Novo**        | Existe na tela, não está na doc (campo, botão, opção)    |
   | **Não conferi** | Faltou acesso, permissão, módulo ou dado (diga o motivo) |

   Salve em `…\<artigo>\03-comparacao.md`, com o texto antigo e o que a tela
   mostra lado a lado.

### 4. Prints (só do que mudou)

- Tire print de cada tela com veredito **Mudou**, **Novo** ou imagem antiga
  que ficou **desatualizada**. Telas **Iguais** não ganham print novo (aponte
  só que a imagem antiga continua valendo, se existir).
- Janela em tamanho fixo (por exemplo 1440×900), tema padrão, sem barras de
  dev, com o elemento que importa visível e, se ajudar, recorte da área
  relevante.
- Nome do arquivo: `NN-descricao-curta.png` em `…\<artigo>\prints\`
  (`01-menu-portal.png`). Uma imagem por conceito.
- Para cada print, escreva o **texto alternativo** pelo padrão: o que a imagem
  mostra **e por que importa** (nunca "print" ou "imagem"). Guarde em
  `…\<artigo>\prints\alt-textos.md`.
- Mostre ao usuário a lista dos prints tirados e peça conferência de dado
  sensível **antes** de seguir.

### 5. Reescrever no padrão

Gere `…\<artigo>\atualizado\<slug>.md` com front matter igual ao do KB antigo
(para a ingestão reconhecer o arquivo), seguindo `docs/padrao-de-manual.md`:

- estrutura do tipo certo (abertura, **Antes de começar** no início, passos
  numerados com uma ação cada, **Resultado**, **Veja também**);
- nomes de menus e botões **como estão na VM atual**, não como estavam no KB;
- imagens novas logo após o parágrafo que as explica, com o texto alternativo
  da etapa 4; imagens antigas ainda válidas ficam como estão;
- o que ficou **Removido** sai do texto; o **Novo** entra; o que não foi
  conferido leva `[Confirmar: …]`.

Não mude números, prazos ou regras de negócio que a tela não contradiga.

### 6. Relatório e simulação

1. Escreva `…\<artigo>\RELATORIO.md`: artigo, versão da VM, data, tabela de
   vereditos (contagem de Igual/Mudou/Removido/Novo/Não conferi), lista de
   prints, itens `[Confirmar]` e riscos.
2. Mostre ao usuário um resumo curto por artigo (o que mudou, quantos prints,
   o que ficou em aberto) e o texto novo dos artigos mais alterados.
3. **Simule** a entrada no docs-hub (não grava nada), a partir de
   `C:\projetos\docs-hub`:
   `npm run ingestao -- "C:\projetos\dados\atualizacao\<produto>\<artigo>\atualizado" --projeto docs-hub-dev-16c1f --produto "<produto>" --sem-imagens`
   Resuma o relatório da ingestão. Em caso de erro, explique a causa em
   linguagem simples e pare.
4. Opcional, para conferir o padrão sem custo:
   `npm run padronizar -- --projeto docs-hub-dev-16c1f --produto "<produto>" --artigo <id>`

### 7. Gravar, só com confirmação explícita

Se o usuário confirmar:

`$env:GOOGLE_APPLICATION_CREDENTIALS="C:\projetos\service-account-dev.json"`
`npm run ingestao -- "…\atualizado" --projeto docs-hub-dev-16c1f --produto "<produto>" --gravar`

(sem `--sem-imagens`, as imagens locais sobem ao Cloudinary, o que depende das
variáveis do importador; avise isso e só use se estiverem configuradas).

Efeito (da própria ingestão): artigo novo vai para **Revisão**; artigo já
publicado ou editado vira **Sugestão pendente**, com a versão no ar intacta até
um admin aprovar em **Sugestões**. Se der `DEADLINE_EXCEEDED`, rodar de novo é
seguro; acrescente `--rest` se persistir.

## Ao terminar

Diga em linguagem simples:

- o que foi feito por artigo e onde estão os arquivos
  (`C:\projetos\dados\atualizacao\…`);
- o que **não** foi exercitado de verdade (telas sem acesso ou sem permissão,
  upload ao Cloudinary, qualquer parte que dependa de chave);
- o próximo passo: abrir **Sugestões** ou **Revisão** como admin para comparar
  e aprovar (use `/iniciar-kb` para subir o sistema).
