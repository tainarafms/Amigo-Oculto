<p align="center">
  <img src="luzes.svg" alt="Pisca-pisca de Natal" width="100%">
</p>

<p align="center">
  <img src="banner.svg" alt="Amigo Oculto - Psiu! Tem um segredo pra você." width="100%">
</p>

<p align="center">
  <img src="luzes.svg" alt="Pisca-pisca de Natal" width="100%">
</p>

Um site pequeno e natalino para fazer o sorteio de amigo oculto de um grupo de amigos. Cada pessoa abre o link no celular, escolhe o próprio nome e descobre, com direito a suspense e confete, quem vai ganhar o seu presente.

**Acesse:** https://tainarafms.github.io/Amigo-Oculto/

## A ideia

Eu queria um jeito leve e divertido de fazer o amigo oculto sem papelzinho, sem sorteio no chapéu e sem uma pessoa só sabendo de tudo. O objetivo era simples:

- funcionar no celular, porque todo mundo ia abrir pelo telefone;
- ter cara de Natal, com um Papai Noel animado logo na entrada;
- garantir que **ninguém tire a si mesmo** e que **ninguém seja tirado por duas pessoas**.

## Como funciona

1. **Tela inicial:** um Papai Noel animado que fala coisas diferentes a cada toque, e o botão "Descobrir agora".
2. **Quem é você?** A pessoa toca no próprio nome e confirma.
3. **Sorteando:** uma roleta de nomes gira por alguns segundos, para dar aquele suspense.
4. **Resultado:** aparece o nome do amigo oculto, com confete e as informações do encontro.
5. **Esconder o segredo:** um botão volta para a tela inicial, para ninguém espiar por cima do ombro.

## Como o sorteio é justo

O sorteio não acontece na hora, no celular de cada um. Se fosse assim, cada aparelho poderia chegar a um resultado diferente e dois amigos poderiam tirar a mesma pessoa.

Em vez disso, o projeto usa uma **semente fixa**:

1. Os nomes são embaralhados com um gerador pseudoaleatório que depende da semente (o mesmo número sempre gera o mesmo embaralhamento).
2. Os nomes embaralhados formam uma **roda**, e cada pessoa tira a seguinte da roda.
3. A última da roda tira a primeira, fechando o círculo.

Assim, todo mundo tira exatamente uma pessoa, ninguém tira a si mesmo e ninguém é tirado duas vezes. Como a semente é a mesma no código, **todos os celulares chegam ao mesmo resultado**.

Depois que alguém vê o resultado, o navegador guarda o nome escolhido (`localStorage`). Aquele aparelho fica "trancado" naquele nome, e uma nova visita mostra o mesmo resultado em vez de deixar escolher outro.

### Limitações 

- O site não tem servidor nem senha. O trancamento por aparelho funciona na **base da confiança**: quem limpar os dados do navegador consegue escolher outro nome.
- Como o código é aberto, quem ler o `script.js` pode calcular o sorteio de todo mundo. Para um grupo de amigos isso é tranquilo, mas não serve para um sorteio que precise ser realmente secreto.

## Tecnologias

- HTML, CSS e JavaScript puro, sem frameworks nem bibliotecas
- Desenhos feitos em SVG (Papai Noel, presentes, pinheiros e luzinhas)
- Animações em CSS
- Fontes Chewy e Quicksand, do Google Fonts
- Hospedagem no GitHub Pages

## Estrutura

```
.
├── index.html   # estrutura das telas
├── style.css    # visual, cores e animações
├── script.js    # sorteio, telas e interações
├── banner.svg   # banner animado deste README
├── luzes.svg    # pisca-pisca animado deste README
└── README.md
```

## Como usar para o seu grupo

1. Faça um fork ou baixe os arquivos.
2. No começo do `script.js`, edite a configuração:

```javascript
const NOMES = ["Ana", "Bruno", "Carla", "Diego"]; // quem participa
const SEMENTE = 12345;                            // muda o resultado do sorteio
const CHAVE = "meu-amigo-oculto-2026";            // muda a "memória" dos celulares
```

3. No `index.html`, ajuste a data, o horário e o local do encontro na tela de resultado.
4. Troque a `SEMENTE` por um número só seu antes de publicar. Se o repositório for público, evite usar o número do exemplo.
5. Se você refizer o sorteio depois de as pessoas já terem aberto o site, troque também a `CHAVE`. Senão os celulares continuam mostrando o resultado antigo.

## Como publicar no GitHub Pages

1. Suba os arquivos na raiz do repositório.
2. Vá em **Settings → Pages**.
3. Em **Source**, escolha **Deploy from a branch**, depois `main` e `/ (root)`, e salve.
4. Em 1 a 3 minutos, o endereço do site aparece no topo da página.

## Referências visuais

O visual foi inspirado em telas de apps natalinos que eu guardei como referência: fundo vermelho, cartão verde, títulos amarelos grossos e botões com sombra.

## Feito por

**Tainara Souza**, para o amigo oculto de fim de ano entre amigos.

Ho ho ho, e boas festas!

<p align="center">
  <img src="luzes.svg" alt="Pisca-pisca de Natal" width="100%">
</p>
