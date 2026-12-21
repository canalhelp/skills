# Short em código: a skill gratuita do Canal Help (versão 2)

Uma skill para um agente de IA fazer um **vídeo curto vertical (1080x1920) só com código**: sem placa de vídeo, sem serviço pago, sem imagem pronta e sem arquivo de som.

Você entrega a skill ao agente, diz o tema, a duração e o texto de cada cena. Ele escreve a cena, confere as regras, olha os próprios quadros, refaz o que ficou grosseiro e entrega o MP4 com som.

Dúvida, erro ou sugestão? Escreva para **contato@canalhelp.com.br**.

## O que tem nesta pasta

| Arquivo | O que é |
|---|---|
| `short-em-codigo/SKILL.md` | As regras que o agente segue: padrão visual, desenho, movimento, loop, sons, conferência e entrega. |
| `short-em-codigo/motor/cena-modelo.html` | O modelo da cena, com o motor de tempo, a lista de sons e a conferência automática. |
| `short-em-codigo/motor/render.mjs` | O programa que fotografa os quadros, gera os sons por código e monta o MP4. |
| `short-em-codigo/motor/fontes/` | As fontes Inter Black e Inter Bold e a licença delas (`OFL.txt`). |
| `LICENSE` | A licença do nosso código (MIT). |

## Como usar num agente de IA

1. Compacte a pasta `short-em-codigo` num arquivo `.zip`.
2. Anexe o `.zip` na conversa com o agente.
3. Faça o pedido. Um modelo:

```
Use a skill do arquivo em anexo e faça um vídeo curto vertical.
TEMA: (o assunto)
FORMATO: vertical 1080x1920, 12 segundos, 30 quadros por segundo, sem narração e sem música, com os sons simples que a própria skill gera por código.
CENA 1 (0 a 2 s, é a capa): (texto da capa)
CENA 2 (2 a 5 s): (texto)
CENA 3 (5 a 8 s): (texto)
CENA 4 (8 a 10,5 s): (texto)
CENA 5 (10,5 a 12 s): volta para a capa.
Regras: use só ferramentas gratuitas. Não compre nada, não assine nada, não envie e-mail nem mensagem para ninguém e não conecte nenhuma conta minha.
```

4. O agente pode pedir licença para acessar sites e baixar programas gratuitos (o navegador que fotografa os quadros). **Leia cada pedido antes de permitir.** Permita só o que for técnico. Nunca permita compra, pagamento, plano, envio de e-mail ou de mensagem, nem conexão de conta.

## Como usar no seu computador

Precisa de três coisas, todas gratuitas: o Node (versão 18 ou mais nova), o pacote `playwright` com o Chromium e o `ffmpeg`.

```
npm i playwright
npx playwright install chromium
```

Depois, dentro da pasta `motor`, com a sua cena salva como `cena.html`:

```
node render.mjs cena.html --conferir
node render.mjs cena.html short.mp4
```

O primeiro comando não grava nada: confere as regras e salva na pasta `conferencia` um quadro de cada cena, o primeiro e o último quadro e o desenho de cada cena ampliado. O segundo grava o vídeo com som.

Se já existe um Chrome ou Chromium na máquina, dá para usar com a variável `CHROME_PATH`. O caminho do ffmpeg pode ir na variável `FFMPEG_PATH`.

## O que a skill confere sozinha

- Texto dentro da área segura: nada na faixa de cima nem no último quinto da tela, que fica livre para os botões do aplicativo.
- Texto sempre reto e nenhum texto em cima de outro texto ou em cima do desenho.
- Um desenho por cena, com a função dele escrita em uma frase.
- Som em toda cena: um clique na entrada de cada elemento e um whoosh em cada troca de cena.
- **Loop:** o último quadro tem de voltar para a capa. Se não voltar, a conferência reprova.

E o que ela manda o agente conferir com os próprios olhos: os desenhos ampliados, para refazer o que estiver grosseiro, e o primeiro quadro ao lado do último.

## O que esta versão é (e o que não é)

É uma versão enxuta, em 2D, para qualquer pessoa começar. Ela não traz as regras completas da produção do Canal Help.

## O crédito na tela

O modelo traz no canto de cima a linha pequena "feito com a skill do Canal Help". Você pode apagar essa linha ou trocar pela sua marca. As cores também são suas: troque as quatro cores no começo do `cena-modelo.html`.

## Licenças

- **Nosso código** (`SKILL.md`, `cena-modelo.html`, `render.mjs`): licença MIT, no arquivo `LICENSE`. Pode usar, copiar, mudar e distribuir, inclusive em trabalho pago, mantendo o aviso de licença.
- **Fontes Inter** (`short-em-codigo/motor/fontes/`): não são nossas. São do projeto Inter e seguem a SIL Open Font License 1.1, no arquivo `OFL.txt` que está ao lado delas.
- **Sons:** não há arquivo de som. O clique e o whoosh são criados pelo `render.mjs` na hora, por código.

## Aviso

A skill é entregue como está, sem garantia. O resultado depende do agente que você usar e das regras que você acrescentar.
