/* Monta o HTML das fichas (heróis e equipes). Usado na ficha rápida (home) e pelo gerador das
   páginas (scripts/gerar-personagens.mjs), para os dois ficarem iguais. */
(function (root) {
    'use strict';

    function esc(t) {
        return String(t).replace(/[&<>"']/g, function (c) {
            return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
        });
    }
    function img(raiz, nome, w) { return raiz + 'img/' + nome + '-' + w + '.webp'; }
    function slug(t) {
        return String(t).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    }
    function sigla(nome) {
        var p = nome.replace(/-/g, ' ').split(' ').filter(function (w) { return w.length > 2 || /^[A-Z]/.test(w); });
        return (p[0].charAt(0) + (p.length > 1 ? p[p.length - 1].charAt(0) : p[0].charAt(1))).toUpperCase();
    }

    /* arte: imagem quando existe; senão, um painel com as iniciais (sem 404) */
    function arte(item, raiz, w, h, extra) {
        if (item.img) {
            return '<img src="' + img(raiz, item.img, w) + '" width="' + w + '" height="' + h + '" alt="' + (extra && extra.alt != null ? extra.alt : esc(item.alt || item.nome)) + '" style="object-position:' + (item.foco || 'center') + '"' + (extra && extra.attrs ? ' ' + extra.attrs : '') + '>';
        }
        return '<span class="arte-vazia arte-' + (item.grupo || 'equipe') + '" aria-hidden="true"><b>' + sigla(item.nome) + '</b><small>' + esc(item.nome) + '</small></span>';
    }

    /* link para um herói ({id}) ou equipe ({equipe}).
       Herói: na ficha rápida abre a ficha; na página vai para a página dele. Equipe: sempre a página. */
    function linkRef(r, texto, op, classe) {
        if (r.equipe) return '<a class="' + classe + '" href="' + op.raiz + 'equipes/' + r.equipe + '/">' + texto + '</a>';
        return linkPersonagem(r.id, texto, op, classe);
    }
    function linkPersonagem(id, texto, op, classe) {
        if (op.modo === 'pagina') {
            return '<a class="' + classe + '" href="' + op.raiz + 'personagens/' + id + '/">' + texto + '</a>';
        }
        return '<button type="button" class="' + classe + '" data-abre="' + id + '">' + texto + '</button>';
    }

    /* fotos: retrato de vilão/coadjuvante (dados.fotos) ou a arte do herói, quando tem página */
    function W() { return root.WIKI || {}; }
    function heroi(id) { return (W().personagens || []).filter(function (p) { return p.id === id; })[0]; }
    function retrato(nome, id, raiz, w, classe) {
        var h = id && (id.indexOf('eq:') === 0 ? (W().equipes || []).filter(function (e) { return 'eq:' + e.id === id; })[0] : heroi(id)), f = (W().fotos || {})[nome];
        if (h && h.img) return '<span class="' + classe + '"><img src="' + img(raiz, h.img, w === 240 ? 480 : 960) + '" alt="" loading="lazy" width="' + w + '" height="' + Math.round(w * .75) + '"></span>';
        if (f) return '<span class="' + classe + '"><img src="' + img(raiz, f, w) + '" alt="" loading="lazy" width="' + w + '" height="' + Math.round(w / .8795) + '"></span>';
        return '<span class="' + classe + ' sem-foto" aria-hidden="true">' + sigla(nome) + '</span>';
    }

    var CORES = ['capa-red', 'capa-preta', 'capa-amarela'];

    function capa(l, i, raiz) {
        var foto = l.img ? '<img class="capa-img" src="' + img(raiz, l.img, 240) + '" srcset="' + img(raiz, l.img, 240) + ' 240w, ' + img(raiz, l.img, 480) + ' 480w" sizes="140px" width="240" height="366" loading="lazy" decoding="async" alt="Capa de ' + esc(l.edicoes) + '">' : '';
        return '<article class="leitura">' +
            '<div class="capa ' + CORES[i % 3] + (l.img ? ' com-img' : '') + '">' + foto +
            '<span class="capa-selo">Marvel</span>' +
            '<span class="capa-ano">' + l.ano + '</span>' +
            '<h4 class="capa-titulo">' + esc(l.titulo) + '</h4>' +
            '<span class="capa-ed">' + esc(l.edicoes) + '</span>' +
            '</div>' +
            '<div class="leitura-corpo"><p>' + esc(l.porque) + '</p>' +
            '<span class="leitura-autores">' + esc(l.autores) + '</span></div>' +
            '</article>';
    }

    function relacionado(r, op) {
        var t = retrato(r.nome, r.id || (r.equipe ? 'eq:' + r.equipe : null), op.raiz, 240, 'rel-av') + '<span class="rel-txt"><span class="rel-nome">' + esc(r.nome) + '</span><span class="rel-tipo">' + esc(r.tipo) + '</span></span>';
        if (r.id || r.equipe) return linkRef(r, t, op, 'rel rel-link');
        return '<span class="rel">' + t + '</span>';
    }

    /* linha do tempo das fases, com "Já li" (lista de leitura salva no navegador) */
    function fases(lista, chave, nome) {
        return '<section class="ficha-bloco" aria-label="Fases e o que ler">' +
            '<div class="bloco-head"><h3 class="bloco-titulo">Fases e o que ler</h3>' +
            '<div class="progresso" data-progresso="' + chave + '" data-total="' + lista.length + '">' +
            '<span class="progresso-barra"><i></i></span><span class="progresso-txt">0 de ' + lista.length + ' lidas</span></div></div>' +
            '<p class="bloco-sub">Marque o que você já leu. A lista fica salva neste navegador.</p>' +
            '<ol class="fases">' + lista.map(function (f) {
                var id = chave + ':' + slug(f.titulo);
                return '<li class="fase">' +
                    '<span class="fase-ponto" aria-hidden="true"></span>' +
                    '<div class="fase-card">' +
                    '<span class="fase-anos">' + esc(f.anos) + '</span>' +
                    '<h4 class="fase-titulo">' + esc(f.titulo) + '</h4>' +
                    '<p class="fase-autores">' + esc(f.autores) + '</p>' +
                    '<p class="fase-resumo">' + esc(f.resumo) + '</p>' +
                    '<p class="fase-leia"><strong>Leia:</strong> ' + esc(f.leia) + '</p>' +
                    '<label class="lido"><input type="checkbox" data-lido="' + id + '" aria-label="Já li: ' + esc(f.titulo) + ' (' + esc(nome) + ')"><span>Já li</span></label>' +
                    '</div></li>';
            }).join('') + '</ol></section>';
    }

    function viloes(lista, titulo, raiz) {
        if (!lista || !lista.length) return '';
        return '<section class="ficha-bloco" aria-label="' + titulo + '">' +
            '<h3 class="bloco-titulo">' + titulo + '</h3>' +
            '<ul class="viloes">' + lista.map(function (v) {
                return '<li class="vilao">' + retrato(v.nome, null, raiz, 480, 'vilao-foto') + '<span class="vilao-corpo"><span class="vilao-nome">' + esc(v.nome) + (v.ano ? ' <small>' + v.ano + '</small>' : '') + '</span><span class="vilao-txt">' + esc(v.texto) + '</span></span></li>';
            }).join('') + '</ul></section>';
    }

    function galeria(id, raiz) {
        var lista = (W().capas || {})[id];
        if (!lista || lista.length < 2) return '';
        return '<section class="ficha-bloco" aria-label="Galeria de capas">' +
            '<h3 class="bloco-titulo">Galeria de capas</h3>' +
            '<ul class="galeria">' + lista.map(function (c) {
                return '<li class="galeria-item"><a class="galeria-link" href="' + img(raiz, c.img, 480) + '" target="_blank" rel="noopener" aria-label="Ampliar a capa de ' + esc(c.titulo) + '">' +
                    '<img src="' + img(raiz, c.img, 240) + '" srcset="' + img(raiz, c.img, 240) + ' 240w, ' + img(raiz, c.img, 480) + ' 480w" sizes="(min-width: 768px) 180px, 42vw" width="240" height="366" loading="lazy" decoding="async" alt="Capa de ' + esc(c.titulo) + ' (' + c.ano + ')"></a>' +
                    '<span class="galeria-tit">' + esc(c.titulo) + ' <small>' + c.ano + '</small></span>' +
                    '<span class="galeria-nota">' + esc(c.nota) + '</span></li>';
            }).join('') + '</ul>' +
            '<p class="galeria-fonte">Capas: Marvel. Toque para ampliar.</p></section>';
    }

    function leituras(lista, raiz) {
        return '<section class="ficha-bloco" aria-label="Leituras essenciais">' +
            '<h3 class="bloco-titulo">Leituras essenciais</h3>' +
            '<div class="leituras">' + lista.map(function (l, i) { return capa(l, i, raiz || ''); }).join('') + '</div>' +
            '</section>';
    }

    /* op: { modo: 'ficha' | 'pagina', raiz: '' | '../../', grupos } */
    function ficha(p, op) {
        var tituloTag = op.modo === 'pagina' ? 'h1' : 'h2';
        return '' +
            '<div class="ficha-topo">' +
            '<div class="ficha-img">' + arte(p, op.raiz, 960, 720, op.modo === 'pagina' ? { attrs: 'fetchpriority="high"' } : null) +
            '<span class="ficha-ano">' + p.ano + '</span></div>' +
            '<div class="ficha-info">' +
            '<p class="ficha-grupo">' + esc(op.grupos[p.grupo]) + '</p>' +
            '<' + tituloTag + ' class="ficha-nome" id="ficha-nome">' + esc(p.nome) + '</' + tituloTag + '>' +
            '<p class="ficha-alter">' + esc(p.alterEgo) + '</p>' +
            '<p class="ficha-resumo">' + esc(p.resumo) + '</p>' +
            '<dl class="ficha-dados">' +
            '<div><dt>Estreia</dt><dd>' + esc(p.estreia) + ' (' + p.ano + ')</dd></div>' +
            '<div><dt>Criação</dt><dd>' + esc(p.criadores) + '</dd></div>' +
            '</dl>' +
            '<ul class="ficha-poderes" aria-label="Poderes e habilidades">' + p.poderes.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul>' +
            '</div></div>' +

            '<div class="ficha-blocos">' +
            '<div class="dica"><span class="dica-ico" aria-hidden="true">!</span><div><strong>Por onde começar</strong><p>' + esc(p.dica) + '</p></div></div>' +
            fases(p.fases, p.id, p.nome) +
            leituras(p.leituras, op.raiz) +
            galeria(p.id, op.raiz) +
            viloes(p.viloes, 'Vilões principais', op.raiz) +
            '<section class="ficha-bloco" aria-label="Personagens relacionados">' +
            '<h3 class="bloco-titulo">Personagens relacionados</h3>' +
            '<div class="relacionados">' + p.relacionados.map(function (r) { return relacionado(r, op); }).join('') + '</div>' +
            '</section>' +
            '<p class="ficha-curio"><strong>Curiosidade:</strong> ' + esc(p.curiosidade) + '</p>' +
            '</div>';
    }

    /* página de equipe (sempre modo página) */
    function equipe(e, op) {
        return '' +
            '<div class="ficha-topo">' +
            '<div class="ficha-img">' + arte(e, op.raiz, 960, 720, { attrs: 'fetchpriority="high"' }) +
            '<span class="ficha-ano">' + e.ano + '</span></div>' +
            '<div class="ficha-info">' +
            '<p class="ficha-grupo">Equipe</p>' +
            '<h1 class="ficha-nome" id="ficha-nome">' + esc(e.nome) + '</h1>' +
            '<p class="ficha-alter">' + esc(e.lema) + '</p>' +
            '<p class="ficha-resumo">' + esc(e.resumo) + '</p>' +
            '<dl class="ficha-dados">' +
            '<div><dt>Estreia</dt><dd>' + esc(e.estreia) + ' (' + e.ano + ')</dd></div>' +
            '<div><dt>Criação</dt><dd>' + esc(e.criadores) + '</dd></div>' +
            '<div><dt>Formação</dt><dd>' + esc(e.formacao) + '</dd></div>' +
            '</dl>' +
            '</div></div>' +
            '<div class="ficha-blocos">' +
            '<section class="ficha-bloco" aria-label="Membros">' +
            '<h3 class="bloco-titulo">Membros de destaque</h3>' +
            '<div class="relacionados">' + e.membros.map(function (m) {
                return relacionado({ nome: m.nome, id: m.id, tipo: m.id ? 'Ver herói' : 'Membro' }, op);
            }).join('') + '</div></section>' +
            fases(e.fases, 'eq-' + e.id, e.nome) +
            leituras(e.leituras, op.raiz) +
            galeria(e.id, op.raiz) +
            viloes(e.viloes, 'Inimigos da equipe', op.raiz) +
            '</div>';
    }

    /* card da grade (home) e do "Veja também" (páginas) */
    function card(p, op, nomeHTML, alterHTML) {
        var corpo = '<div class="card-img">' + arte(p, op.raiz, 480, 360, { alt: '', attrs: 'loading="lazy"' }) + '</div>' +
            '<span class="card-ano">' + p.ano + '</span>' +
            '<div class="card-corpo"><span class="card-grupo">' + esc(op.grupos[p.grupo]) + '</span>' +
            '<h3>' + (nomeHTML || esc(p.nome)) + '</h3><p class="card-alter">' + (alterHTML || esc(p.alterEgo)) + '</p>' +
            '<span class="card-link">Ver ficha</span></div>';
        if (op.modo === 'pagina') return '<a class="card" href="' + op.raiz + 'personagens/' + p.id + '/">' + corpo + '</a>';
        return '<button type="button" class="card" data-abre="' + p.id + '">' + corpo + '</button>';
    }

    root.WikiRender = { esc: esc, slug: slug, arte: arte, ficha: ficha, equipe: equipe, card: card, linkPersonagem: linkPersonagem, linkRef: linkRef, img: img };
})(typeof window !== 'undefined' ? window : globalThis);
