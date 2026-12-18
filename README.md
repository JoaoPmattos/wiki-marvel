# Marvel Wiki Now · do Figma ao código

Wiki de fã sobre personagens e quadrinhos da Marvel. O projeto começou como protótipo no Figma, virou uma primeira versão em HTML e CSS e agora, na V2, foi refeito do zero como uma landing page completa, pensada primeiro para o celular.

**Site:** https://joaopmattos.github.io/wiki-marvel/

![Página inicial](docs/preview.png)

| Celular | Tema escuro |
|---|---|
| ![Celular](docs/celular.png) | ![Tema escuro](docs/escuro.png) |

## O que tem

- **Topo em uma linha:** logo, menu com destaque em Personagens, busca, tema claro/escuro e botão "Começar a ler". Abaixo de 1200px o menu vira hambúrguer, e no celular aparece uma barra de atalhos fixa embaixo.
- **Início:** título, dois botões, números da wiki e carrossel de destaques (troca sozinho, pausa com mouse ou foco, aceita arrastar no celular).
- **Personagens:** busca que ignora acentos ("capitao" acha "Capitão") e destaca o trecho encontrado, filtros por grupo e cards que abrem a ficha.
- **Ficha completa:** estreia, criadores, poderes, dica de por onde começar, três leituras essenciais (com ano, autores e edições), personagens relacionados e curiosidade. Abre em janela (`<dialog>`), navega com as setas do teclado e o link fica no endereço (`#p=wolverine`).
- **Página de cada personagem:** `personagens/<id>/`, com a mesma ficha, "Veja também" e anterior/próximo.
- **Criadores:** Stan Lee, Jack Kirby, Steve Ditko, Chris Claremont, Frank Miller e John Romita Sr., com obras principais e quem cada um co-criou.
- **Por onde começar:** três trilhas de leitura (Nunca li, Vim dos filmes, Clássicos), quatro histórias cada, com a linha entre as etapas animada.
- **Guia:** linha do tempo de 1939 a 2006, com a linha vermelha avançando conforme a rolagem.
- **Dúvidas:** perguntas frequentes de quem está começando.
- **Equipes:** Vingadores, X-Men e Quarteto Fantástico com página própria e membros clicáveis.
- **Fases e galeria:** linha do tempo de quadrinhos por fase de cada herói (com "já li" salvo no navegador), principais vilões com foto e galeria de capas reais.
- **Quiz e busca geral:** busca em heróis, equipes, sagas, vilões e fases, com filtro por era.
- **Leve e acessível:** imagens WebP em dois tamanhos carregadas sob demanda, botões de no mínimo 48px, foco visível e respeito a quem prefere menos animação.

## Como foi feito

HTML, CSS e JavaScript puros, sem framework nem biblioteca.

```
index.html                    home
css/style.css                 visual (mobile-first), tema escuro e responsivo
js/dados.js                   personagens, leituras, criadores, trilhas, guia e dúvidas
js/render.js                  monta a ficha e o card (usado pela home e pelo gerador)
js/comum.js                   tema, menu, topo, busca, voltar ao topo (todas as páginas)
js/home.js                    carrossel, grade, ficha rápida, criadores, trilhas, guia, dúvidas
scripts/gerar-personagens.mjs gera personagens/<id>/index.html a partir de js/dados.js
personagens/                  páginas geradas (não edite à mão)
img/                          imagens em WebP
```

Depois de mudar `js/dados.js`, `js/render.js` ou o topo/rodapé do `index.html`, gere as páginas de novo:

```
node scripts/gerar-personagens.mjs
```

Para rodar localmente, sirva a pasta com qualquer servidor estático (por exemplo `python -m http.server`) e abra `http://localhost:8000`.

## Aviso

Projeto de fã e de estudo de front-end, sem fins comerciais e sem vínculo com a Marvel. Personagens, nomes, logotipos e imagens pertencem aos seus respectivos donos. Os textos são meus.
