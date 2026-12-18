/* Marvel Wiki Now V2 · só da home: carrossel, grade com busca e filtros, ficha rápida,
   criadores, trilhas de leitura, guia (linha do tempo) e dúvidas. */
(function () {
    'use strict';
    var D = window.WIKI, R = window.WikiRender;
    if (!D || !R) return;
    var $ = function (s, el) { return (el || document).querySelector(s); };
    var $$ = function (s, el) { return Array.prototype.slice.call((el || document).querySelectorAll(s)); };
    var esc = R.esc;
    var reduz = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var revela = window.revela || function () {};
    var OP = { modo: 'ficha', raiz: '', grupos: D.grupos };
    var porId = {};
    D.personagens.forEach(function (p, i) { porId[p.id] = i; });
    function norm(t) { return String(t).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase(); }

    /* ================= CARROSSEL ================= */
    var slides = $('#slides'), dots = $('#dots');
    if (slides && dots) {
        slides.innerHTML = D.slides.map(function (s, i) {
            var acao = s.equipe
                ? '<a class="btn btn-solid" href="equipes/' + s.equipe + '/">Ver equipe</a>'
                : s.alvo.charAt(0) === '#'
                    ? '<a class="btn btn-solid" href="' + s.alvo + '">Ver trilhas</a>'
                    : '<button type="button" class="btn btn-solid" data-abre="' + s.alvo + '">Ver fases</button>';
            return '<div class="slide' + (i === 0 ? ' ativo' : '') + '" role="group" aria-roledescription="slide" aria-label="' + (i + 1) + ' de ' + D.slides.length + '"' + (i ? ' aria-hidden="true"' : '') + '>' +
                '<img src="img/' + s.img + '-960.webp" srcset="img/' + s.img + '-960.webp 960w, img/' + s.img + '-1600.webp 1600w" sizes="(max-width: 992px) 92vw, 600px" width="960" height="540" alt="' + esc(s.alt || '') + '"' + (i ? ' loading="lazy"' : ' fetchpriority="high"') + '>' +
                '<div class="slide-texto"><span class="slide-kicker">' + esc(s.kicker) + '</span>' +
                '<h2 class="slide-titulo">' + esc(s.titulo) + '</h2><p class="slide-desc">' + esc(s.texto) + '</p>' + acao + '</div></div>';
        }).join('');
        dots.innerHTML = D.slides.map(function (s, i) {
            return '<button type="button" role="tab" aria-label="Slide ' + (i + 1) + ': ' + esc(s.titulo) + '" aria-selected="' + (i === 0) + '"></button>';
        }).join('');
        var itens = $$('.slide', slides), bolas = $$('button', dots), atual = 0, timer = null;
        var vai = function (n) {
            atual = (n + itens.length) % itens.length;
            itens.forEach(function (el, i) {
                var on = i === atual;
                el.classList.toggle('ativo', on);
                if (on) el.removeAttribute('aria-hidden'); else el.setAttribute('aria-hidden', 'true');
                $$('a, button', el).forEach(function (b) { b.tabIndex = on ? 0 : -1; });
            });
            bolas.forEach(function (b, i) { b.setAttribute('aria-selected', String(i === atual)); });
        };
        var para = function () { clearInterval(timer); timer = null; };
        var toca = function () { if (reduz) return; para(); timer = setInterval(function () { vai(atual + 1); }, 6000); };
        vai(0);
        $('.car-seta.prev').addEventListener('click', function () { vai(atual - 1); toca(); });
        $('.car-seta.next').addEventListener('click', function () { vai(atual + 1); toca(); });
        bolas.forEach(function (b, i) { b.addEventListener('click', function () { vai(i); toca(); }); });
        var car = $('.carrossel');
        car.addEventListener('mouseenter', para);
        car.addEventListener('mouseleave', toca);
        car.addEventListener('focusin', para);
        car.addEventListener('focusout', toca);
        var x0 = null;
        slides.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; para(); }, { passive: true });
        slides.addEventListener('touchend', function (e) {
            if (x0 === null) return;
            var dx = e.changedTouches[0].clientX - x0;
            if (Math.abs(dx) > 40) vai(atual + (dx < 0 ? 1 : -1));
            x0 = null; toca();
        });
        document.addEventListener('visibilitychange', function () { if (document.hidden) para(); else toca(); });
        toca();
    }

    /* ================= GRADE: BUSCA E FILTROS ================= */
    /* A busca procura em heróis (grade) e também em equipes, sagas, vilões, fases e leituras
       (lista "Também encontrado"). O filtro de era vale para essa lista: clássica até 1985,
       moderna de 1986 em diante. */
    var grade = $('#grade'), vazio = $('#vazio'), contagem = $('#contagem'), busca = $('#busca');
    var achados = $('#achados'), achList = $('#achados-lista'), achTit = $('#achados-titulo'), achMais = $('#achados-mais');
    var termo = '', grupo = 'todos', era = 'todas', limite = 8;
    var ERA_CORTE = 1986;
    function anoDe(t) { var m = /\d{4}/.exec(String(t)); return m ? +m[0] : 0; }
    function naEra(ano) {
        if (era === 'todas' || !ano) return era === 'todas';
        return era === 'classica' ? ano < ERA_CORTE : ano >= ERA_CORTE;
    }
    function realca(txt) {
        if (!termo) return esc(txt);
        var n = norm(txt), i = n.indexOf(termo);
        if (i < 0) return esc(txt);
        return esc(txt.slice(0, i)) + '<mark>' + esc(txt.slice(i, i + termo.length)) + '</mark>' + esc(txt.slice(i + termo.length));
    }

    /* índice de tudo que não é card de herói */
    var INDICE = [];
    function alvoHeroi(id) { return { abre: id }; }
    function alvoEquipe(id) { return { href: 'equipes/' + id + '/' }; }
    function alvoRef(r) { return r && r.equipe ? alvoEquipe(r.equipe) : (r ? alvoHeroi(r.id) : null); }
    D.equipes.forEach(function (e) {
        INDICE.push({ tipo: 'Equipe', titulo: e.nome, sub: e.lema, ano: e.ano, extra: e.formacao, alvo: alvoEquipe(e.id) });
    });
    D.sagas.forEach(function (g) {
        INDICE.push({ tipo: 'Saga', titulo: g.titulo, sub: g.edicoes + ' · ' + g.autores, ano: g.ano, extra: g.texto, alvo: alvoRef(g.refs[0]) });
    });
    function doDono(dono, alvo, ehEquipe) {
        (dono.viloes || []).forEach(function (v) {
            INDICE.push({ tipo: (ehEquipe ? 'Inimigo dos ' : 'Vilão · ') + dono.nome, titulo: v.nome, sub: v.texto, ano: v.ano, alvo: alvo });
        });
        (dono.leituras || []).forEach(function (l) {
            INDICE.push({ tipo: 'Leitura · ' + dono.nome, titulo: l.titulo, sub: l.edicoes + ' · ' + l.autores, ano: l.ano, extra: l.porque, alvo: alvo });
        });
        (dono.fases || []).forEach(function (fz) {
            INDICE.push({ tipo: 'Fase · ' + dono.nome, titulo: fz.titulo, sub: fz.anos + ' · ' + fz.leia, ano: anoDe(fz.anos), extra: fz.autores + ' ' + fz.resumo, alvo: alvo });
        });
    }
    D.personagens.forEach(function (p) { doDono(p, alvoHeroi(p.id), false); });
    D.equipes.forEach(function (e) { doDono(e, alvoEquipe(e.id), true); });
    INDICE.forEach(function (it) { it.busca = norm([it.tipo, it.titulo, it.sub, it.ano, it.extra || ''].join(' ')); });
    var ORDEM = { 'Equipe': 0, 'Saga': 1 };
    function peso(it) {
        var o = ORDEM[it.tipo];
        if (o === undefined) o = /^Vil|^Inim/.test(it.tipo) ? 2 : /^Leit/.test(it.tipo) ? 3 : 4;
        return (norm(it.titulo).indexOf(termo) >= 0 ? 0 : 10) + o;
    }

    /* equipes de cada herói: buscar "x-men" também mostra o Wolverine */
    var equipesDe = {};
    D.equipes.forEach(function (e) {
        e.membros.forEach(function (m) { if (m.id) equipesDe[m.id] = (equipesDe[m.id] || '') + ' ' + e.nome; });
    });
    function heroiCasa(p) {
        var txt = [p.nome, p.alterEgo, p.ano, p.estreia, (p.viloes || []).map(function (v) { return v.nome; }).join(' '), equipesDe[p.id] || ''].join(' ');
        return norm(txt).indexOf(termo) >= 0;
    }
    function itemHTML(it) {
        var corpo = '<span class="achado-tipo">' + esc(it.tipo) + (it.ano ? ' <b>' + it.ano + '</b>' : '') + '</span>' +
            '<span class="achado-titulo">' + realca(it.titulo) + '</span>' +
            '<span class="achado-sub">' + realca(it.sub) + '</span>';
        if (it.alvo && it.alvo.href) return '<li><a class="achado" href="' + it.alvo.href + '">' + corpo + '</a></li>';
        if (it.alvo && it.alvo.abre) return '<li><button type="button" class="achado" data-abre="' + it.alvo.abre + '">' + corpo + '</button></li>';
        return '<li><span class="achado">' + corpo + '</span></li>';
    }
    function desenhaAchados() {
        if (!achados) return 0;
        var lista = [];
        if (termo.length >= 2) {
            lista = INDICE.filter(function (it) { return it.busca.indexOf(termo) >= 0 && naEra(it.ano); });
            lista.sort(function (a, b) { return peso(a) - peso(b) || (a.ano || 0) - (b.ano || 0); });
            achTit.textContent = lista.length ? 'Também encontrado (' + lista.length + ')' : '';
        } else if (era !== 'todas') {
            /* sem texto, a era mostra as sagas e leituras daquela época */
            lista = INDICE.filter(function (it) { return (it.tipo === 'Saga' || /^Leit/.test(it.tipo)) && naEra(it.ano); });
            lista.sort(function (a, b) { return a.ano - b.ano; });
            achTit.textContent = (era === 'classica' ? 'Sagas e leituras clássicas' : 'Sagas e leituras modernas') + ' (' + lista.length + ')';
        }
        achados.hidden = !lista.length;
        achList.innerHTML = lista.slice(0, limite).map(itemHTML).join('');
        achMais.hidden = lista.length <= limite;
        achMais.textContent = 'Ver mais ' + Math.min(8, lista.length - limite) + ' de ' + (lista.length - limite);
        return lista.length;
    }
    function desenha() {
        if (!grade) return;
        var visiveis = D.personagens.filter(function (p) {
            if (grupo !== 'todos' && p.grupo !== grupo) return false;
            return !termo || heroiCasa(p);
        });
        grade.innerHTML = visiveis.map(function (p, i) {
            return '<li style="animation-delay:' + (i * 60) + 'ms">' + R.card(p, OP, realca(p.nome), realca(p.alterEgo)) + '</li>';
        }).join('');
        $$('.card', grade).forEach(function (c, i) { c.style.animationDelay = (i * 60) + 'ms'; });
        var outros = desenhaAchados();
        vazio.hidden = visiveis.length > 0;
        vazio.textContent = outros ? 'Nenhum herói com esse nome, mas veja o que achamos abaixo.' : 'Nada encontrado. Tente outro nome, uma equipe, uma saga ou um vilão.';
        contagem.textContent = (!termo && grupo === 'todos')
            ? D.personagens.length + ' personagens'
            : visiveis.length + ' de ' + D.personagens.length + ' personagens' + (termo ? ' para "' + busca.value.trim() + '"' : '');
    }
    if (grade && busca) {
        busca.addEventListener('input', function () { termo = norm(busca.value.trim()); limite = 8; desenha(); });
        $('#form-busca').addEventListener('submit', function (e) {
            e.preventDefault();
            termo = norm(busca.value.trim()); limite = 8; desenha();
            var primeiro = $('.card', grade) || $('.achado', achList);
            if (primeiro) primeiro.focus();
        });
        function liga(sel, aplica) {
            var chips = $$(sel);
            chips.forEach(function (c) {
                c.addEventListener('click', function () {
                    aplica(c);
                    chips.forEach(function (o) {
                        o.classList.toggle('ativo', o === c);
                        o.setAttribute('aria-pressed', String(o === c));
                    });
                    limite = 8;
                    desenha();
                });
            });
        }
        liga('.chip[data-grupo]', function (c) { grupo = c.dataset.grupo; });
        liga('.chip[data-era]', function (c) { era = c.dataset.era; });
        if (achMais) achMais.addEventListener('click', function () { limite += 8; desenhaAchados(); });
        desenha();
    }

    /* ================= FICHA RÁPIDA ================= */
    var dlg = $('#ficha'), conteudo = $('#ficha-conteudo'), aberto = -1, voltarFoco = null;
    function abre(id) {
        var i = porId[id];
        if (i === undefined || !dlg) return;
        aberto = i;
        var p = D.personagens[i];
        conteudo.innerHTML = R.ficha(p, OP);
        if (window.lidos) window.lidos.sinc(conteudo);
        conteudo.scrollTop = 0;
        $('#ficha-pagina').href = 'personagens/' + p.id + '/';
        var ant = D.personagens[(i - 1 + D.personagens.length) % D.personagens.length];
        var prox = D.personagens[(i + 1) % D.personagens.length];
        $('#ficha-ant').setAttribute('aria-label', 'Anterior: ' + ant.nome);
        $('#ficha-prox').setAttribute('aria-label', 'Próximo: ' + prox.nome);
        if (!dlg.open) {
            voltarFoco = document.activeElement;
            dlg.showModal();
            document.documentElement.style.overflow = 'hidden';
        }
        history.replaceState(null, '', '#p=' + p.id);
    }
    function fecha() { if (dlg && dlg.open) dlg.close(); }
    if (dlg) {
        dlg.addEventListener('close', function () {
            document.documentElement.style.overflow = '';
            aberto = -1;
            if (/^#p=/.test(location.hash)) history.replaceState(null, '', location.pathname + location.search);
            if (voltarFoco && document.contains(voltarFoco)) voltarFoco.focus({ preventScroll: true });
        });
        $('#ficha-fechar').addEventListener('click', fecha);
        $('#ficha-ant').addEventListener('click', function () { abre(D.personagens[(aberto - 1 + D.personagens.length) % D.personagens.length].id); });
        $('#ficha-prox').addEventListener('click', function () { abre(D.personagens[(aberto + 1) % D.personagens.length].id); });
        dlg.addEventListener('click', function (e) { if (e.target === dlg) fecha(); });
        dlg.addEventListener('keydown', function (e) {
            if (e.target.closest('input, textarea')) return;
            if (e.key === 'ArrowLeft') $('#ficha-ant').click();
            if (e.key === 'ArrowRight') $('#ficha-prox').click();
        });
    }
    /* qualquer [data-abre] da página (cards, slides, trilhas, criadores, relacionados) */
    document.addEventListener('click', function (e) {
        var b = e.target.closest('[data-abre]');
        if (!b) return;
        e.preventDefault();
        abre(b.dataset.abre);
    });

    /* ================= CRIADORES ================= */
    var listaC = $('#lista-criadores');
    if (listaC) {
        listaC.innerHTML = D.criadores.map(function (c) {
            var tags = c.cocriou.map(function (t) {
                return (t.id || t.equipe)
                    ? R.linkRef(t, esc(t.nome), OP, 'tag tag-link')
                    : '<span class="tag">' + esc(t.nome) + '</span>';
            }).join('');
            return '<article class="criador" data-reveal>' +
                '<div class="criador-topo"><span class="avatar" aria-hidden="true">' + esc(c.sigla) + '</span>' +
                '<div><h3>' + esc(c.nome) + '</h3><span class="criador-papel">' + esc(c.papel) + '</span>' +
                '<span class="criador-periodo">' + esc(c.periodo) + '</span></div></div>' +
                '<p class="criador-bio">' + esc(c.bio) + '</p>' +
                '<div><p class="mini-titulo">Principais obras</p><ul class="obras">' + c.obras.map(function (o) { return '<li>' + esc(o) + '</li>'; }).join('') + '</ul></div>' +
                '<div><p class="mini-titulo">Co-criou</p><div class="tags">' + tags + '</div></div>' +
                '</article>';
        }).join('');
        revela($$('.criador', listaC));
    }

    /* ================= TRILHAS ================= */
    var abas = $('#trilha-abas'), trilhas = $('#trilhas');
    if (abas && trilhas) {
        abas.innerHTML = D.trilhas.map(function (t, i) {
            return '<button type="button" class="aba" role="tab" id="aba-' + t.id + '" aria-controls="trilha-' + t.id + '" aria-selected="' + (i === 0) + '"' + (i ? ' tabindex="-1"' : '') + '>' +
                '<span class="aba-num">' + (i + 1) + '</span>' + esc(t.titulo) + '</button>';
        }).join('');
        trilhas.innerHTML = D.trilhas.map(function (t, i) {
            return '<div class="trilha' + (i === 0 ? ' ativa' : '') + '" role="tabpanel" id="trilha-' + t.id + '" aria-labelledby="aba-' + t.id + '">' +
                '<div class="trilha-head"><h3>' + esc(t.titulo) + '</h3><p>' + esc(t.sub) + '</p></div>' +
                '<ol class="passos">' + t.passos.map(function (p, k) {
                    var link = p.id ? R.linkRef(p, 'Ver fases do herói', OP, 'passo-link')
                        : p.equipe ? R.linkRef(p, 'Ver a equipe', OP, 'passo-link') : '';
                    return '<li class="passo"><span class="passo-num" aria-hidden="true">' + (k + 1) + '</span>' +
                        '<div class="passo-card"><span class="passo-ano">' + p.ano + '</span><h4>' + esc(p.titulo) + '</h4><p>' + esc(p.texto) + '</p>' + link + '</div></li>';
                }).join('') + '</ol></div>';
        }).join('');
        var botoes = $$('.aba', abas), paineis = $$('.trilha', trilhas);
        var acende = function (painel) {
            painel.classList.remove('on');
            void painel.offsetWidth;
            painel.classList.add('on');
        };
        var escolhe = function (i, foca) {
            botoes.forEach(function (b, k) {
                b.setAttribute('aria-selected', String(k === i));
                b.tabIndex = k === i ? 0 : -1;
            });
            paineis.forEach(function (p, k) { p.classList.toggle('ativa', k === i); if (k !== i) p.classList.remove('on'); });
            acende(paineis[i]);
            if (foca) botoes[i].focus();
            botoes[i].scrollIntoView({ block: 'nearest', inline: 'center', behavior: reduz ? 'auto' : 'smooth' });
        };
        window.escolheTrilha = function (id) {
            var i = D.trilhas.map(function (t) { return t.id; }).indexOf(id);
            if (i >= 0) escolhe(i);
        };
        botoes.forEach(function (b, i) {
            b.addEventListener('click', function () { escolhe(i); });
            b.addEventListener('keydown', function (e) {
                if (e.key === 'ArrowRight') { e.preventDefault(); escolhe((i + 1) % botoes.length, true); }
                if (e.key === 'ArrowLeft') { e.preventDefault(); escolhe((i - 1 + botoes.length) % botoes.length, true); }
            });
        });
        /* a linha da trilha só "anda" quando a seção aparece */
        if ('IntersectionObserver' in window) {
            var ioT = new IntersectionObserver(function (ents) {
                if (ents[0].isIntersecting) { acende($('.trilha.ativa', trilhas)); ioT.disconnect(); }
            }, { threshold: 0.3 });
            ioT.observe(trilhas);
        } else { paineis[0].classList.add('on'); }
    }

    /* ================= QUIZ: POR ONDE EU COMEÇO? ================= */
    var quiz = $('#quiz');
    if (quiz && D.quiz) {
        var Q = D.quiz.perguntas, resp = [];
        var desenhaQuiz = function () {
            var n = resp.length;
            if (n < Q.length) {
                var q = Q[n];
                quiz.innerHTML = '<div class="quiz-topo"><span class="quiz-passo">Pergunta ' + (n + 1) + ' de ' + Q.length + '</span>' +
                    '<span class="quiz-barra" aria-hidden="true"><i style="width:' + (n / Q.length * 100) + '%"></i></span></div>' +
                    '<h3 class="quiz-pergunta" tabindex="-1">' + esc(q.p) + '</h3>' +
                    '<div class="quiz-opcoes">' + q.opcoes.map(function (o, k) {
                        return '<button type="button" class="quiz-op" data-op="' + k + '">' + esc(o.t) + '</button>';
                    }).join('') + '</div>' +
                    (n ? '<button type="button" class="quiz-voltar" data-quiz="voltar">Voltar</button>' : '');
                return;
            }
            var placar = {};
            resp.forEach(function (k, i) {
                var pts = Q[i].opcoes[k].pontos;
                Object.keys(pts).forEach(function (t) { placar[t] = (placar[t] || 0) + pts[t]; });
            });
            var melhor = D.trilhas.slice().sort(function (a, b) { return (placar[b.id] || 0) - (placar[a.id] || 0); })[0];
            quiz.innerHTML = '<div class="quiz-topo"><span class="quiz-passo">Resultado</span><span class="quiz-barra" aria-hidden="true"><i style="width:100%"></i></span></div>' +
                '<p class="quiz-kicker">A sua trilha é</p><h3 class="quiz-pergunta" tabindex="-1">' + esc(melhor.titulo) + '</h3>' +
                '<p class="quiz-txt">' + esc(melhor.sub) + ' Comece por <strong>' + esc(melhor.passos[0].titulo) + '</strong>.</p>' +
                '<div class="quiz-acoes"><button type="button" class="btn btn-solid btn-pulse" data-quiz="ver" data-trilha="' + melhor.id + '">Ver a minha trilha</button>' +
                '<button type="button" class="btn btn-linha" data-quiz="refaz">Refazer</button></div>';
        };
        quiz.addEventListener('click', function (e) {
            var op = e.target.closest('[data-op]'), ac = e.target.closest('[data-quiz]');
            if (op) resp.push(+op.dataset.op);
            else if (ac && ac.dataset.quiz === 'voltar') resp.pop();
            else if (ac && ac.dataset.quiz === 'refaz') resp = [];
            else if (ac && ac.dataset.quiz === 'ver') {
                if (window.escolheTrilha) window.escolheTrilha(ac.dataset.trilha);
                $('#trilha-abas').scrollIntoView({ behavior: reduz ? 'auto' : 'smooth', block: 'start' });
                return;
            } else return;
            desenhaQuiz();
            var h3 = $('.quiz-pergunta', quiz);
            if (h3) h3.focus({ preventScroll: true });
        });
        desenhaQuiz();
    }

    /* ================= MINHA LISTA DE LEITURA ================= */
    var minha = $('#minha-lista');
    if (minha) {
        var desenhaLista = function () {
            var lidos = window.lidos ? window.lidos.todos() : [];
            var conta = function (id, total) {
                return Math.min(total, lidos.filter(function (k) { return k.indexOf(id + ':') === 0; }).length);
            };
            var total = 0, feitos = 0;
            var linhas = D.personagens.map(function (p) {
                var n = conta(p.id, p.fases.length);
                total += p.fases.length; feitos += n;
                var pct = Math.round(n / p.fases.length * 100);
                return '<li><button type="button" class="ml-item" data-abre="' + p.id + '">' +
                    '<span class="ml-nome">' + esc(p.nome) + '</span>' +
                    '<span class="ml-barra" aria-hidden="true"><i style="width:' + pct + '%"></i></span>' +
                    '<span class="ml-num">' + n + '/' + p.fases.length + '</span></button></li>';
            }).join('');
            var pctT = Math.round(feitos / total * 100);
            minha.innerHTML = '<div class="ml-topo"><div><span class="eyebrow">Minha lista de leitura</span>' +
                '<h3>' + (feitos ? 'Você já leu ' + feitos + ' de ' + total + ' fases' : 'Marque as fases que você já leu') + '</h3>' +
                '<p>' + (feitos ? 'Continue de onde parou: abra um herói e marque a próxima fase.' : 'Abra a ficha de um herói e toque em "Já li" em cada fase. Fica salvo neste navegador.') + '</p></div>' +
                '<div class="ml-total" role="img" aria-label="' + pctT + '% lido"><strong>' + pctT + '%</strong><span class="ml-barra"><i style="width:' + pctT + '%"></i></span></div></div>' +
                '<ul class="ml-lista">' + linhas + '</ul>';
        };
        desenhaLista();
        document.addEventListener('mwn-lidos', desenhaLista);
    }

    /* ================= EQUIPES ================= */
    var listaE = $('#lista-equipes');
    if (listaE && D.equipes) {
        listaE.innerHTML = D.equipes.map(function (e) {
            return '<article class="equipe" data-reveal>' +
                '<div class="equipe-img">' + R.arte(e, '', 960, 720, { alt: '', attrs: 'loading="lazy"' }) + '<span class="ficha-ano">' + e.ano + '</span></div>' +
                '<div class="equipe-corpo"><span class="equipe-lema">' + esc(e.lema) + '</span>' +
                '<h3>' + esc(e.nome) + '</h3><p>' + esc(e.resumo) + '</p>' +
                '<p class="mini-titulo">Formação original</p><p class="equipe-form">' + esc(e.formacao) + '</p>' +
                '<p class="mini-titulo">Comece por</p><p class="equipe-form"><strong>' + esc(e.leituras[0].titulo) + '</strong> (' + e.leituras[0].ano + ')</p>' +
                '<a class="btn btn-solid" href="equipes/' + e.id + '/">Fases da equipe</a></div></article>';
        }).join('');
        revela($$('.equipe', listaE));
    }

    /* ================= SAGAS ================= */
    var listaS = $('#lista-sagas');
    if (listaS && D.sagas) {
        var nomeRef = function (r) {
            if (r.equipe) { var e = D.equipes.filter(function (x) { return x.id === r.equipe; })[0]; return e ? e.nome : r.equipe; }
            var i = porId[r.id]; return i === undefined ? r.id : D.personagens[i].nome;
        };
        listaS.innerHTML = D.sagas.map(function (s) {
            return '<li class="saga" data-reveal><span class="saga-ponto" aria-hidden="true"></span>' +
                '<article class="saga-card"><div class="saga-topo"><span class="saga-ano">' + s.ano + '</span><span class="saga-ed">' + esc(s.edicoes) + '</span></div>' +
                '<h3>' + esc(s.titulo) + '</h3><p>' + esc(s.texto) + '</p>' +
                '<p class="saga-autores">' + esc(s.autores) + '</p>' +
                '<div class="tags">' + s.refs.map(function (r) { return R.linkRef(r, esc(nomeRef(r)), OP, 'tag tag-link'); }).join('') + '</div>' +
                '</article></li>';
        }).join('');
        revela($$('.saga', listaS));
    }

    /* ================= DO QUADRINHO PARA A TELA ================= */
    var listaT = $('#lista-telas');
    if (listaT && D.telas) {
        listaT.innerHTML = D.telas.map(function (t) {
            return '<li class="tela" data-reveal>' +
                '<div class="tela-lado tela-tela"><span class="tela-tipo">' + esc(t.tipo) + ' · ' + t.ano + '</span><strong>' + esc(t.tela) + '</strong></div>' +
                '<span class="tela-seta" aria-hidden="true"><svg><use href="#i-seta"/></svg></span>' +
                '<div class="tela-lado tela-hq"><span class="tela-tipo">Quadrinho · ' + t.hqAno + '</span><strong>' + esc(t.hq) + '</strong>' +
                R.linkRef(t, t.equipe ? 'Ver a equipe' : 'Ver fases do herói', OP, 'tela-link') + '</div></li>';
        }).join('');
        revela($$('.tela', listaT));
    }

    /* ================= GUIA ================= */
    var linha = $('#linha');
    if (linha) {
        linha.innerHTML = D.guia.map(function (m) {
            return '<li class="marco"><span class="marco-ponto" aria-hidden="true"></span>' +
                '<div class="marco-card"><div class="marco-topo"><span class="marco-ano">' + m.ano + '</span><span class="marco-era">' + esc(m.era) + '</span></div>' +
                '<h3>' + esc(m.titulo) + '</h3><p>' + esc(m.texto) + '</p></div></li>';
        }).join('');
        revela($$('.marco', linha));
        var progresso = function () {
            var r = linha.getBoundingClientRect(), vh = window.innerHeight;
            var k = (vh * 0.6 - r.top) / r.height;
            linha.style.setProperty('--progresso', Math.max(0, Math.min(1, k)).toFixed(3));
        };
        window.addEventListener('scroll', progresso, { passive: true });
        window.addEventListener('resize', progresso);
        progresso();
    }

    /* ================= DÚVIDAS ================= */
    var faq = $('#faq');
    if (faq) {
        faq.innerHTML = D.faq.map(function (f) {
            return '<details data-reveal><summary>' + esc(f.p) + '</summary><p>' + esc(f.r) + '</p></details>';
        }).join('');
        revela($$('details', faq));
    }

    /* ================= AO CARREGAR ================= */
    var h = location.hash;
    if (/^#p=/.test(h)) abre(h.slice(3));
    else if (h === '#buscar' && busca) setTimeout(function () { busca.focus({ preventScroll: true }); }, 300);
})();
