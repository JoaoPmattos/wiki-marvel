/* Marvel Wiki Now V2 · código comum a todas as páginas (home e páginas de personagem):
   tema, menu, topo ao rolar, item ativo, atalho de busca, voltar ao topo, toast, copiar link,
   animação de entrada e contadores. Tudo é opcional: se o elemento não existe, nada acontece. */
(function () {
    'use strict';
    var $ = function (s, el) { return (el || document).querySelector(s); };
    var $$ = function (s, el) { return Array.prototype.slice.call((el || document).querySelectorAll(s)); };
    var reduz = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    /* ---- tema ---- */
    $$('[data-tema]').forEach(function (b) {
        if (b === document.documentElement) return;
        b.addEventListener('click', function () {
            var novo = document.documentElement.dataset.tema === 'escuro' ? 'claro' : 'escuro';
            document.documentElement.dataset.tema = novo;
            try { localStorage.setItem('mwn-tema', novo); } catch (e) { /* modo privado */ }
        });
    });

    /* ---- menu (celular e tablet) ---- */
    var menu = $('#menu'), btnMenu = $('#btn-menu');
    function fechaMenu() {
        if (!menu || !btnMenu) return;
        menu.classList.remove('aberto');
        btnMenu.setAttribute('aria-expanded', 'false');
        btnMenu.setAttribute('aria-label', 'Abrir menu');
    }
    if (menu && btnMenu) {
        btnMenu.addEventListener('click', function () {
            var abre = !menu.classList.contains('aberto');
            menu.classList.toggle('aberto', abre);
            btnMenu.setAttribute('aria-expanded', String(abre));
            btnMenu.setAttribute('aria-label', abre ? 'Fechar menu' : 'Abrir menu');
        });
        $$('a', menu).forEach(function (a) { a.addEventListener('click', fechaMenu); });
        document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && menu.classList.contains('aberto')) { fechaMenu(); btnMenu.focus(); } });
        document.addEventListener('click', function (e) {
            if (menu.classList.contains('aberto') && !menu.contains(e.target) && !btnMenu.contains(e.target)) fechaMenu();
        });
        window.matchMedia('(min-width: 1200px)').addEventListener('change', function (m) { if (m.matches) fechaMenu(); });
    }

    /* ---- topo com sombra e botão de voltar ao topo ---- */
    var topo = $('#topo'), topoBtn = $('#topo-btn');
    function aoRolar() {
        var y = window.scrollY;
        if (topo) topo.classList.toggle('rolou', y > 10);
        if (topoBtn) topoBtn.classList.toggle('on', y > 600);
    }
    window.addEventListener('scroll', aoRolar, { passive: true });
    aoRolar();
    if (topoBtn) topoBtn.addEventListener('click', function (e) {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: reduz ? 'auto' : 'smooth' });
        history.replaceState(null, '', location.pathname + location.search);
    });

    /* ---- item do menu ativo conforme a seção na tela ---- */
    var links = $$('#menu a[data-sec]');
    var secoes = links.map(function (a) { return document.getElementById(a.dataset.sec); }).filter(Boolean);
    if (secoes.length && 'IntersectionObserver' in window) {
        var marca = function (id) {
            links.forEach(function (a) { a.classList.toggle('ativo', a.dataset.sec === id); });
            $$('.barra-cel a').forEach(function (a) { a.classList.toggle('ativo', a.getAttribute('href') === '#' + id); });
        };
        var io = new IntersectionObserver(function (ents) {
            ents.forEach(function (en) { if (en.isIntersecting) marca(en.target.id); });
        }, { rootMargin: '-45% 0px -50% 0px' });
        secoes.forEach(function (s) { io.observe(s); });
    }

    /* ---- atalho de busca: na home rola e foca; nas outras páginas segue o link ---- */
    $$('[data-buscar]').forEach(function (a) {
        a.addEventListener('click', function (e) {
            var campo = $('#busca');
            if (!campo) return;
            e.preventDefault();
            fechaMenu();
            var alvo = $('#personagens');
            if (alvo) alvo.scrollIntoView({ behavior: reduz ? 'auto' : 'smooth' });
            setTimeout(function () { campo.focus({ preventScroll: true }); }, reduz ? 0 : 450);
        });
    });

    /* ---- toast ---- */
    var toastEl = $('#toast'), toastT;
    window.toast = function (msg) {
        if (!toastEl) return;
        toastEl.textContent = msg;
        toastEl.classList.add('on');
        clearTimeout(toastT);
        toastT = setTimeout(function () { toastEl.classList.remove('on'); }, 2600);
    };

    /* ---- copiar link ---- */
    document.addEventListener('click', function (e) {
        var b = e.target.closest('[data-copiar]');
        if (!b) return;
        var url = location.href.split('#')[0];
        var ok = function () { window.toast('Link copiado!'); };
        if (navigator.clipboard && window.isSecureContext) {
            navigator.clipboard.writeText(url).then(ok, function () { window.prompt('Copie o link:', url); });
        } else {
            window.prompt('Copie o link:', url);
        }
    });

    /* ---- contadores ---- */
    function conta(el) {
        var fim = +el.dataset.conta;
        if (reduz || !fim) { el.textContent = fim; return; }
        var ini = performance.now(), dur = 1100;
        (function passo(t) {
            var k = Math.min(1, (t - ini) / dur);
            el.textContent = Math.round(fim * (1 - Math.pow(1 - k, 3)));
            if (k < 1) requestAnimationFrame(passo);
        })(ini);
    }

    /* ---- entrada ao aparecer na tela (exposto para a home observar o que ela desenha) ---- */
    var revela;
    if ('IntersectionObserver' in window && !reduz) {
        var ioR = new IntersectionObserver(function (ents) {
            ents.forEach(function (en) {
                if (!en.isIntersecting) return;
                en.target.classList.add('visivel');
                $$('[data-conta]', en.target).forEach(conta);
                if (en.target.dataset.conta) conta(en.target);
                ioR.unobserve(en.target);
            });
        }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
        revela = function (els) { els.forEach(function (el) { ioR.observe(el); }); };
    } else {
        revela = function (els) { els.forEach(function (el) { el.classList.add('visivel'); }); };
    }
    window.revela = revela;
    revela($$('[data-reveal], .marco'));

    /* ---- minha lista de leitura: fases marcadas como "Já li", salvas no navegador ---- */
    var CHAVE = 'mwn-lidos';
    function le() { try { return JSON.parse(localStorage.getItem(CHAVE)) || []; } catch (e) { return []; } }
    function grava(l) { try { localStorage.setItem(CHAVE, JSON.stringify(l)); } catch (e) { /* modo privado */ } }
    function sinc(root) {
        var l = le();
        $$('[data-lido]', root).forEach(function (c) {
            c.checked = l.indexOf(c.dataset.lido) >= 0;
            var fase = c.closest('.fase');
            if (fase) fase.classList.toggle('lida', c.checked);
        });
        $$('[data-progresso]', root).forEach(function (p) {
            var total = +p.dataset.total, pref = p.dataset.progresso + ':';
            var n = Math.min(total, l.filter(function (k) { return k.indexOf(pref) === 0; }).length);
            var i = p.querySelector('i'), t = p.querySelector('.progresso-txt');
            if (i) i.style.width = (total ? n / total * 100 : 0) + '%';
            if (t) t.textContent = n + ' de ' + total + (n === 1 ? ' lida' : ' lidas');
            p.classList.toggle('completo', n >= total);
        });
    }
    document.addEventListener('change', function (e) {
        var c = e.target.closest('[data-lido]');
        if (!c) return;
        var l = le().filter(function (k) { return k !== c.dataset.lido; });
        if (c.checked) l.push(c.dataset.lido);
        grava(l);
        sinc(document);
        if (window.toast) window.toast(c.checked ? 'Marcado como lido' : 'Desmarcado');
        document.dispatchEvent(new CustomEvent('mwn-lidos'));
    });
    window.lidos = { todos: le, sinc: sinc };
    sinc(document);

    /* contadores do topo começam logo ao carregar */
    var numeros = $('.hero-numeros');
    if (numeros) $$('[data-conta]', numeros).forEach(conta);
})();
