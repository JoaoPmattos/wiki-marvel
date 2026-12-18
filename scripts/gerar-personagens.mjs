// Gera personagens/<id>/index.html e equipes/<id>/index.html a partir de js/dados.js,
// usando o mesmo js/render.js da home.
// Topo, ícones e rodapé são copiados do index.html (entre os marcadores <!--topo-->, <!--icones-->
// e <!--rodape-->), com os caminhos ajustados para dois níveis abaixo.
// Uso: node scripts/gerar-personagens.mjs
import { readFileSync, writeFileSync, mkdirSync, rmSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const raiz = join(dirname(fileURLToPath(import.meta.url)), '..');
const ctx = { window: {} };
ctx.globalThis = ctx;
vm.createContext(ctx);
vm.runInContext(readFileSync(join(raiz, 'js/dados.js'), 'utf8'), ctx);
vm.runInContext(readFileSync(join(raiz, 'js/render.js'), 'utf8'), ctx);
const D = ctx.window.WIKI;
const R = ctx.window.WikiRender;
const esc = R.esc;

const home = readFileSync(join(raiz, 'index.html'), 'utf8');
function bloco(nome) {
    const m = home.match(new RegExp('<!--' + nome + '-->([\\s\\S]*?)<!--/' + nome + '-->'));
    if (!m) throw new Error('Marcador não encontrado: ' + nome);
    return m[1];
}
const REL = '../../';
function ajusta(html) {
    return html
        .replace(/href="#(topo"|i-)/g, (m, g) => "href=\"@@" + g)
        .replace(/href="#/g, 'href="' + REL + '#')
        .replace(/href="@@/g, "href=\"#")
        .replace(/src="img\//g, 'src="' + REL + 'img/');
}
const icones = bloco('icones');
const topo = ajusta(bloco('topo'));
const rodape = ajusta(bloco('rodape'));

const OP = { modo: 'pagina', raiz: REL, grupos: D.grupos };
const P = D.personagens;

const saida = join(raiz, 'personagens');
if (existsSync(saida)) rmSync(saida, { recursive: true });

const BASE = 'https://joaopmattos.github.io/wiki-marvel/';
function pagina({ titulo, desc, caminho, corpoClasse, voltar, ficha, acoes, veja, nav }) {
    return `<!DOCTYPE html>
<html lang="pt-BR">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
    <title>${esc(titulo)} · Marvel Wiki Now</title>
    <meta name="description" content="${esc(desc)}">
    <meta name="robots" content="noindex">
    <meta name="theme-color" content="#111113">
    <meta property="og:type" content="article">
    <meta property="og:locale" content="pt_BR">
    <meta property="og:site_name" content="Marvel Wiki Now">
    <meta property="og:title" content="${esc(titulo)} · Marvel Wiki Now">
    <meta property="og:description" content="${esc(desc)}">
    <meta property="og:url" content="${BASE}${caminho}">
    <meta property="og:image" content="${BASE}img/og.jpg">
    <meta property="og:image:width" content="1200">
    <meta property="og:image:height" content="630">
    <meta name="twitter:card" content="summary_large_image">
    <link rel="icon" type="image/png" href="${REL}img/favicon.png">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link
        href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Roboto+Condensed:wght@400;700&family=Inter:wght@400;500;600;700&display=swap"
        rel="stylesheet">
    <link rel="stylesheet" href="${REL}css/style.css">
    <script>
        (function () {
            var q = /[?&]tema=(claro|escuro)/.exec(location.search);
            document.documentElement.dataset.tema = (q && q[1]) || localStorage.getItem('mwn-tema') || 'escuro';
        })();
    </script>
</head>

<body class="${corpoClasse}">
    <!-- gerado por scripts/gerar-personagens.mjs: edite js/dados.js e rode o script de novo -->
${icones}
    <a class="pular" href="#conteudo">Pular para o conteúdo</a>
${topo}
    <main id="conteudo">
        <section class="secao sec-escura pg-hero">
            <div>
                <a class="voltar" href="${voltar.href}"><svg aria-hidden="true"><use href="#i-seta"/></svg>${voltar.texto}</a>
                <article class="pg-ficha">
                    ${ficha}
                    <div class="pg-acoes">
                        <button type="button" class="btn btn-linha" data-copiar><svg aria-hidden="true"><use href="#i-link"/></svg>Copiar link</button>
                        ${acoes}
                    </div>
                </article>
            </div>
        </section>

        <section class="secao sec-padrao veja">
            <div class="secao-head" data-reveal>
                <span class="eyebrow">Veja também</span>
                <h2 class="titulo">${veja.titulo}</h2>
            </div>
            <ul class="grade">
                ${veja.itens.map(o => '<li>' + R.card(o, OP) + '</li>').join('\n                ')}
            </ul>
            <nav class="pg-nav" aria-label="${nav.rotulo}">
                <a href="${nav.ant.href}"><small>← Anterior</small><strong>${esc(nav.ant.nome)}</strong></a>
                <a href="${nav.prox.href}"><small>Próximo →</small><strong>${esc(nav.prox.nome)}</strong></a>
            </nav>
        </section>
    </main>
${rodape}
    <script src="${REL}js/comum.js"></script>
</body>

</html>
`;
}

P.forEach((p, i) => {
    const ant = P[(i - 1 + P.length) % P.length];
    const prox = P[(i + 1) % P.length];
    // "Veja também": relacionados que têm ficha primeiro, depois do mesmo grupo, depois o resto
    const ids = [];
    p.relacionados.forEach(r => { if (r.id && r.id !== p.id && !ids.includes(r.id)) ids.push(r.id); });
    P.filter(o => o.grupo === p.grupo && o.id !== p.id).forEach(o => { if (!ids.includes(o.id)) ids.push(o.id); });
    P.forEach(o => { if (o.id !== p.id && !ids.includes(o.id)) ids.push(o.id); });
    const veja = ids.slice(0, 3).map(id => P.find(o => o.id === id));

    const desc = `${p.nome} (${p.alterEgo}): as fases do herói em ordem, o que ler em cada uma, vilões e personagens relacionados. Wiki de fã, projeto de estudo.`;
    const html = pagina({
        titulo: p.nome, desc, caminho: 'personagens/' + p.id + '/', corpoClasse: 'pg-personagem',
        voltar: { href: REL + '#personagens', texto: 'Voltar para personagens' },
        ficha: R.ficha(p, OP),
        acoes: `<a class="btn btn-solid" href="${REL}#comecar">Ver trilhas de leitura</a>`,
        veja: { titulo: 'Outros personagens', itens: veja },
        nav: {
            rotulo: 'Personagem anterior e próximo',
            ant: { href: `${REL}personagens/${ant.id}/`, nome: ant.nome },
            prox: { href: `${REL}personagens/${prox.id}/`, nome: prox.nome }
        }
    });
    const pasta = join(saida, p.id);
    mkdirSync(pasta, { recursive: true });
    writeFileSync(join(pasta, 'index.html'), html);
    console.log('ok', 'personagens/' + p.id + '/');
});

/* ===== equipes ===== */
const E = D.equipes;
const saidaE = join(raiz, 'equipes');
if (existsSync(saidaE)) rmSync(saidaE, { recursive: true });
E.forEach((e, i) => {
    const ant = E[(i - 1 + E.length) % E.length];
    const prox = E[(i + 1) % E.length];
    const membros = e.membros.filter(m => m.id).map(m => P.find(o => o.id === m.id));
    const itens = membros.length ? membros.slice(0, 6) : P.slice(0, 3);
    const html = pagina({
        titulo: e.nome, caminho: 'equipes/' + e.id + '/',
        desc: `${e.nome}: formação, fases da equipe em ordem, leituras essenciais e inimigos. Wiki de fã, projeto de estudo.`,
        corpoClasse: 'pg-personagem pg-equipe',
        voltar: { href: REL + '#equipes', texto: 'Voltar para equipes' },
        ficha: R.equipe(e, OP),
        acoes: `<a class="btn btn-solid" href="${REL}#sagas">Ver grandes sagas</a>`,
        veja: { titulo: 'Heróis da equipe', itens },
        nav: {
            rotulo: 'Equipe anterior e próxima',
            ant: { href: `${REL}equipes/${ant.id}/`, nome: ant.nome },
            prox: { href: `${REL}equipes/${prox.id}/`, nome: prox.nome }
        }
    });
    const pasta = join(saidaE, e.id);
    mkdirSync(pasta, { recursive: true });
    writeFileSync(join(pasta, 'index.html'), html);
    console.log('ok', 'equipes/' + e.id + '/');
});
