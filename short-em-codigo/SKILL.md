---
name: short-em-codigo
description: Faz um vídeo curto vertical (Short, 1080x1920) de motion graphics só com código, com som gerado pelo próprio código e loop conferido. Use quando pedirem um vídeo curto vertical com os textos de cada cena.
---

# Short em código (versão 2)

Você vai produzir um vídeo curto vertical **só com código**: uma página HTML animada, fotografada quadro a quadro e transformada em MP4, com os sons gerados pelo próprio programa. Não precisa de placa de vídeo, de serviço pago, de imagem pronta nem de arquivo de som.

O pedido traz: o **tema**, a **duração** e o **texto de cada cena**. Os textos são usados exatamente como vieram. O desenho e o movimento são criação sua, dentro das regras abaixo.

## O que vem neste pacote
- `motor/cena-modelo.html`: o modelo da cena. Já traz o padrão visual, o motor de tempo, a lista de sons e a conferência automática. Tem três cenas de exemplo para apagar.
- `motor/render.mjs`: o programa que fotografa os quadros, gera os sons e monta o MP4.
- `motor/fontes/`: Inter Black e Inter Bold (fonte livre, licença OFL, no arquivo `OFL.txt`).

## Padrão visual (obrigatório)
1. **Tela:** 1080 x 1920, 30 quadros por segundo.
2. **Cores:** uma cor de destaque quente (laranja `rgb(255,140,40)`), uma fria (ciano `#22C3E6`), o fundo azul-marinho e o branco. Quem quiser a própria marca troca só essas cores no começo do modelo. Não use uma terceira cor de destaque.
3. **Fundo:** o azul-noite com a grade fina do modelo.
4. **Texto:** frase pequena **serifada em itálico** + palavra GRANDE em **Inter Black, caixa alta**. O destaque é a cor quente ou o marca-texto (classe `marca-texto`). Etiqueta pequena com a classe `etiqueta`. Linha de apoio em Inter Bold (classe `apoio`).
5. **Texto sempre reto** (nunca inclinado), centralizado, com pelo menos 54 px de margem dos lados.
6. **Área segura:** nada acima de 150 px (ali só o crédito ou a marca) nem abaixo de 1536 px (o último quinto da tela fica livre para os botões do aplicativo).
7. **Crédito:** o modelo traz no canto de cima a linha pequena "feito com a skill do Canal Help". Ela pode ser apagada ou trocada pela marca de quem está fazendo o vídeo.
8. **No máximo 3 elementos de texto por cena** e **um desenho por cena**. Uma ideia por cena.

## O desenho de cada cena (obrigatório)
1. **Feito em código** (SVG ou HTML), animado, dentro da caixa `<div class="desenho" data-mostra="...">`. Nada de emoji, foto ou imagem baixada.
2. **Tudo no desenho tem função.** Em `data-mostra` você escreve, em uma frase, o que o desenho mostra. Cada parte do desenho precisa caber nessa frase. O que não cabe, sai.
3. **Nada de enfeite:** nada de balão aleatório, nada de ponto solto, nada flutuando sem motivo, nada de brilho ou partícula "para preencher". Se um ponto se move, ele está indo de um lugar para outro por uma razão que a cena explica.
4. **Acabamento limpo:** use formas geométricas simples e exatas (retângulo de canto arredondado, círculo, linha, seta, cursor, barra, anel). **Não desenhe mãos, rostos nem pessoas:** ficam grosseiros. Traço com a mesma espessura no desenho inteiro (6 a 8 px), pontas arredondadas, tudo alinhado e centralizado na caixa.
5. **O desenho mostra a ideia acontecendo**, do começo ao fim da cena (algo enche, liga, anda, fecha), e não fica só piscando.

## Regras de movimento (obrigatórias)
1. **O quadro 0 é a capa:** no primeiro quadro o título já está inteiro e legível. O movimento parte dele.
2. **Toda entrada dura no máximo 0,5 s** e acontece no começo da cena. Depois dela, o texto fica parado e legível.
3. **Nunca a tela 100% parada por mais de 1 s:** o desenho da cena continua acontecendo.
4. **Entradas diferentes:** o mesmo efeito de entrada não se repete em duas cenas seguidas.
5. **Sem corte seco entre as cenas:** uma cena sai enquanto a outra entra.

## Loop conferido (obrigatório)
O vídeo roda em loop. A **última cena repete a capa**: os mesmos textos, no mesmo lugar, com o mesmo desenho, de modo que o último quadro emende com o primeiro. Se o pedido tiver uma pergunta final, ela aparece **antes** e sai; o vídeo só termina depois de voltar para a capa. A conferência automática compara o último quadro com o quadro 0 e reprova se não baterem. Sem tela de encerramento e sem "inscreva-se".

## Sons (obrigatório, gerados pelo código)
- Todo elemento que **entra** leva `data-som="clique"`: o motor toca um clique curto no instante da entrada.
- Em toda **troca de cena** o motor toca sozinho um whoosh.
- Os sons são criados pelo `render.mjs`, por código. **Não baixe arquivo de som, não use música, não use nada com direito autoral.** Sem narração, a não ser que o pedido traga uma.

## Como produzir (passo a passo)
1. Crie uma pasta de trabalho e copie para ela `cena-modelo.html` (com o nome `cena.html`), `render.mjs` e a pasta `fontes`.
2. Prepare as ferramentas, tudo gratuito: Node 18 ou mais novo, o pacote `playwright` com o Chromium (`npm i playwright` e `npx playwright install chromium`) e o `ffmpeg`. Se já existir um Chrome ou Chromium que funcione na máquina, pode usar ele com a variável `CHROME_PATH`.
3. Em `cena.html`: troque `window.DURACAO` pela duração pedida, apague as três cenas de exemplo e escreva as suas. Siga as 8 regras do motor que estão no comentário do arquivo.
4. Confira: `node render.mjs cena.html --conferir`. O programa lista as falhas e salva na pasta `conferencia/` um quadro de cada cena, o primeiro e o último quadro, e o desenho de cada cena **ampliado** (`zoom-*.png`).
5. **Olhe os quadros, um por um.** Abra cada `zoom-*.png` e pergunte: está limpo? está alinhado? tem alguma coisa sem função? parece grosseiro? Abra `quadro-0-capa.png` e `quadro-final.png` lado a lado: são a mesma imagem? **Refaça o que estiver grosseiro**, mesmo que a conferência automática tenha aprovado.
6. Repita os passos 4 e 5 até dar `APROVADO` e até os quadros estarem bons de verdade.
7. Grave: `node render.mjs cena.html short.mp4`.
8. Confira o arquivo final: duração certa, 1080x1920, 30 quadros por segundo, com trilha de som, abre e toca.

## Conferência antes de entregar (responda cada item no relatório)
- O quadro 0 serve de capa? Dá para ler o título inteiro?
- Algum texto cortado, encostado na borda, em cima de outro texto ou em cima do desenho? Algum acento cortado?
- Algum texto na faixa de cima (150 px) ou no último quinto da tela?
- Os textos são exatamente os do pedido, com acentos?
- Cada desenho mostra a ideia da cena acontecendo? Qual é a função de cada parte dele?
- Sobrou algum enfeite sem função (balão, ponto, brilho)? Algum desenho grosseiro nos quadros ampliados?
- O último quadro é igual ao primeiro (loop)?
- O vídeo tem som: clique nas entradas e whoosh nas trocas de cena?

## Entrega
1. O arquivo **MP4** (H.264, 1080x1920, 30 quadros por segundo, com o som gerado pelo código).
2. O arquivo `cena.html` final.
3. Um **relatório curto**: a hora em que começou e a hora em que terminou; o que precisou instalar; onde travou; o que você conferiu, **o que refez por estar grosseiro** e o que corrigiu sozinho; e o que ainda ficou imperfeito, se ficou.

## Limites
- Só ferramentas gratuitas, instaladas no seu próprio computador de trabalho. Não compre nada, não assine nada, não crie conta em lugar nenhum.
- Não envie e-mail nem mensagem para ninguém e não publique nada.
- Se alguma etapa exigir pagamento, conta ou dado pessoal: pare e avise, em vez de seguir.
