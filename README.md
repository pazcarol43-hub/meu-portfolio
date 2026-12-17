# Portfólio · Caroline da Paz

Meu portfólio profissional, desenvolvido durante o **Programa Trilhas (Inova Maranhão)** e pensado para ser usado em processos seletivos e candidaturas daqui para frente.

**Ver online:** https://pazcarol43-hub.github.io/meu-portfolio/

![Prévia do portfólio](assets/img/projeto-portfolio.jpg)

## Objetivo

Apresentar quem eu sou, meus projetos e minha trajetória em um site rápido, acessível e com identidade própria, unindo minha base em gestão financeira ao desenvolvimento front-end.

## Tecnologias

- HTML5 semântico
- CSS3 (Grid, Flexbox, variáveis, `clamp()`, `color-mix()`)
- JavaScript puro (sem frameworks e sem bibliotecas)
- GitHub Pages

## Funcionalidades

- **Tema claro e escuro**, com transição circular (View Transitions API) e preferência salva no navegador.
- **Animações**: abertura com monograma, nome letra a letra, foto revelada em arco, elementos que surgem ao rolar e faixa de tecnologias em movimento.
- **Laboratório interativo**: validador de CPF (a mesma regra do meu Formulário de Inscrição, passo a passo) e calculadora de saldo baseada na função `verificarSaldo()`.
- **Linha do tempo** que se preenche conforme a rolagem.
- Cursor personalizado, botões magnéticos e brilho que segue o mouse nos cards (apenas em computador).
- **Menu em tela cheia** no celular e layout responsivo do iPhone SE ao monitor grande.
- **Acessibilidade**: link para pular ao conteúdo, foco visível, textos alternativos e animações desligadas para quem prefere menos movimento.
- Currículo em PDF para baixar.

## Como executar

```bash
git clone https://github.com/pazcarol43-hub/meu-portfolio.git
cd meu-portfolio
# abra o index.html no navegador
```

## Como publicar no GitHub Pages

1. No repositório, vá em **Settings → Pages**.
2. Em **Source**, escolha **Deploy from a branch**, branch `main` e pasta `/ (root)`.
3. Salve. Em alguns minutos o site fica disponível no link acima.

## Como editar

- **E-mail e LinkedIn**: preencha o objeto `CONTATO` no topo de `assets/js/main.js`. Campos vazios ficam ocultos no site.
- **Textos e projetos**: estão direto no `index.html`, organizados por seção.
- **Cores e fontes**: variáveis no início de `assets/css/style.css`.

## Estrutura

```
meu-portfolio/
├── index.html
├── README.md
└── assets/
    ├── css/style.css
    ├── js/main.js
    ├── img/            # foto, prévias dos projetos, favicon e imagem de compartilhamento
    └── curriculo-caroline-da-paz.pdf
```

## Autora

**Caroline da Paz Araújo** · [GitHub](https://github.com/pazcarol43-hub) · [Lattes](http://lattes.cnpq.br/5405630902638108)
