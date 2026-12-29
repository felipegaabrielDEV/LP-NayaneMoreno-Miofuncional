/* ==========================================================================
   Dra. Nayane Moreno — Tratamento Miofuncional — interações da página
   Base: o script.js do site de Ortodontia (versão b3ae086). Menu, links do WhatsApp, FAQ, galeria do consultório,
   fotos ampliadas, revelar ao rolar, números do topo e o botão "ocultar pendências" da prévia.
   Saíram as abas da evolução do caso (só existem na Ortodontia). As avaliações do Google (Elfsight) ficam no fim deste arquivo.
   O formulário antes do WhatsApp fica em lead-form.js, os eventos em eventos.js
   e o aviso de cookies em consent.js.
   ========================================================================== */
(function () {
    "use strict";
    document.documentElement.classList.add("js");

    const reduzMovimento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    /* ---------- WhatsApp ----------
       O número vem da meta tag "whatsapp-number" no <head>. Enquanto estiver
       vazio, o link abre o WhatsApp só com a mensagem, sem destinatário.
       Para mudar o texto de um botão, mexa em "mensagens" pela origem. */
    const numero = (document.querySelector('meta[name="whatsapp-number"]')?.content || "").replace(/\D/g, "");
    /* [PENDENTE: o nome do tratamento nas mensagens ("miofuncional") depende da confirmação da Dra. e da norma do CFO] */
    const base = "Olá! Vim pelo site do tratamento miofuncional e quero agendar uma avaliação com a Dra. Nayane Moreno.";
    const mensagens = {
        sinais: "Olá! Vim pelo site e percebi alguns dos sinais no meu filho. Quero agendar uma avaliação com a Dra. Nayane Moreno.",
        etapas: "Olá! Vim pelo site e quero entender como funciona o tratamento miofuncional com a Dra. Nayane Moreno.",
        faq: "Olá! Vim pelo site e tenho uma dúvida sobre o tratamento miofuncional.",
        horario: "Olá! Vim pelo site e quero saber os horários disponíveis para uma avaliação com a Dra. Nayane Moreno."
    };
    const linkWhats = origem => {
        const texto = encodeURIComponent(mensagens[origem] || base);
        return numero ? `https://wa.me/${numero}?text=${texto}` : `https://wa.me/?text=${texto}`;
    };
    /* O href é a reserva para quem navega sem JavaScript (vai direto ao WhatsApp). Com JavaScript, o clique abre
       o formulário (lead-form.js), que usa a mensagem do botão + as respostas. */
    document.querySelectorAll("[data-wa]").forEach(el => {
        el.href = linkWhats(el.dataset.waOrigin);
        el.target = "_blank";
        el.rel = "noopener";
    });
    window.nmWhats = { numero, mensagem: origem => mensagens[origem] || base };

    /* ---------- Menu ---------- */
    const topo = document.getElementById("topo");
    const botaoMenu = document.querySelector(".menu-botao");
    const menuMovel = document.getElementById("menu-movel");
    const abrirMenu = abrir => {
        botaoMenu.setAttribute("aria-expanded", String(abrir));
        botaoMenu.setAttribute("aria-label", abrir ? "Fechar menu" : "Abrir menu");
        /* O menu começa onde o topo termina de verdade: no início da página a faixa da prévia
           empurra o topo para baixo, e com a altura fixa o menu cobriria o botão de fechar. */
        if (abrir) menuMovel.style.top = Math.max(0, topo.getBoundingClientRect().bottom) + "px";
        menuMovel.hidden = !abrir;
        document.body.classList.toggle("menu-aberto", abrir);
    };
    botaoMenu.addEventListener("click", () => abrirMenu(menuMovel.hidden));
    menuMovel.addEventListener("click", e => { if (e.target.closest("a")) abrirMenu(false); });
    document.addEventListener("keydown", e => {
        if (e.key === "Escape" && !menuMovel.hidden) { abrirMenu(false); botaoMenu.focus(); }
    });

    const aoRolar = () => topo.classList.toggle("rolou", window.scrollY > 10);
    window.addEventListener("scroll", aoRolar, { passive: true });
    aoRolar();

    // Destaca no menu a seção que está na tela.
    const linksMenu = [...document.querySelectorAll(".menu a")];
    if ("IntersectionObserver" in window) {
        const obs = new IntersectionObserver(entradas => {
            entradas.forEach(en => {
                if (!en.isIntersecting) return;
                linksMenu.forEach(a => a.classList.toggle("ativo", a.getAttribute("href") === "#" + en.target.id));
            });
        }, { rootMargin: "-45% 0px -50% 0px" });
        linksMenu.forEach(a => { const s = document.querySelector(a.getAttribute("href")); if (s) obs.observe(s); });
    }

    /* ---------- Animações só onde a pessoa está vendo ----------
       O site tem dezenas de animações infinitas (brilho dos botões, ícones, onda do topo). Mesmo fora da tela elas obrigam o
       navegador a recalcular estilos a cada quadro, o que "tremia" a abertura das perguntas no celular. Aqui cada seção
       que sai da tela ganha a classe .parada (o CSS pausa as animações dela); ao voltar para a tela, a classe sai. */
    if ("IntersectionObserver" in window && !reduzMovimento) {
        const obsParada = new IntersectionObserver(entradas => {
            entradas.forEach(en => en.target.classList.toggle("parada", !en.isIntersecting));
        }, { rootMargin: "120px 0px 120px 0px" });
        document.querySelectorAll("main > section, .rodape").forEach(el => obsParada.observe(el));
    }

    /* ---------- Perguntas frequentes ----------
       Todas começam fechadas e só uma fica aberta por vez: ao abrir uma pergunta, a que estava aberta fecha.
       Clicar de novo na pergunta aberta fecha ela. Para voltar a permitir várias abertas, apague o bloco
       "fecha as outras". */
    const botoesFaq = document.querySelectorAll(".faq-item button");
    const raiz = document.documentElement;
    let travaFaq = null;
    /* Fluidez no celular (técnica FLIP): a pergunta abre/fecha NA HORA no layout e, para parecer animado, as perguntas que
       mudaram de lugar deslizam do lugar antigo para o novo só com `transform` (a placa de vídeo faz isso sem repintar nada),
       e a resposta aparece com um fade. Antes animávamos a altura do cartão, o que repintava tudo abaixo a cada quadro e
       "tremia" no iPhone. Como só uma pergunta fica aberta, a que estava aberta fecha junto, e a rolagem é corrigida uma
       vez para a pergunta tocada ficar parada sob o dedo (o Safari do iPhone não faz isso sozinho).
       Por ~0,5 s também pausa as animações contínuas do site (classe .faq-mexendo). */
    const itensFaq = [...document.querySelectorAll("#duvidas .faq-item")];
    const marcaMexendo = ms => { raiz.classList.add("faq-mexendo"); clearTimeout(travaFaq); travaFaq = setTimeout(() => raiz.classList.remove("faq-mexendo"), ms); };
    const suave = "cubic-bezier(.22, .61, .36, 1)";
    botoesFaq.forEach(botao => {
        botao.addEventListener("click", () => {
            const item = botao.closest(".faq-item");
            const abrir = botao.getAttribute("aria-expanded") !== "true";
            /* (sem a classe .faq-mexendo no <html>: ligar e desligar uma classe na raiz recalcula o estilo da página toda e travava o toque no iPhone) */
            const topoAntes = botao.getBoundingClientRect().top;
            const antes = itensFaq.map(it => it.getBoundingClientRect().top);
            if (abrir) {
                botoesFaq.forEach(outro => {
                    if (outro === botao || outro.getAttribute("aria-expanded") !== "true") return;
                    outro.setAttribute("aria-expanded", "false");
                    outro.closest(".faq-item").classList.remove("aberto");
                });
            }
            botao.setAttribute("aria-expanded", abrir ? "true" : "false");
            item.classList.toggle("aberto", abrir);
            /* mantém a pergunta tocada no mesmo lugar da tela (as de cima podem ter fechado e mudado a altura da página) */
            const dif = botao.getBoundingClientRect().top - topoAntes;
            if (Math.abs(dif) > 0.5) {
                /* a correção tem que ser INSTANTÂNEA: o site usa rolagem suave (scroll-behavior: smooth) e, se a correção também
                   fosse suave, o cartão tocado andaria na tela enquanto a rolagem anima (a "tremida"). O estilo inline vale na hora,
                   em qualquer navegador, e é desfeito logo em seguida. */
                const antigo = raiz.style.scrollBehavior;
                raiz.style.scrollBehavior = "auto";
                window.scrollBy({ top: dif, left: 0, behavior: "auto" });
                raiz.style.scrollBehavior = antigo;
            }
            if (reduzMovimento || !item.animate) return;
            const alturaTela = window.innerHeight;
            itensFaq.forEach((it, i) => {
                const topo = it.getBoundingClientRect().top;
                const d = antes[i] - topo;
                /* só anima o que aparece na tela (antes ou depois): fora dela não adianta e cria camadas à toa no iPhone */
                const aparece = (topo > -120 && topo < alturaTela + 120) || (antes[i] > -120 && antes[i] < alturaTela + 120);
                if (aparece && Math.abs(d) > 0.5) it.animate([{ transform: "translateY(" + d + "px)" }, { transform: "translateY(0)" }], { duration: 340, easing: suave });
            });
            if (abrir) {
                const resp = item.querySelector(".faq-resposta > div > p");
                if (resp) resp.animate([{ opacity: 0, transform: "translateY(-8px)" }, { opacity: 1, transform: "translateY(0)" }], { duration: 300, delay: 60, easing: suave, fill: "backwards" });
            }
        });
    });

    /* ---------- Galeria do consultório ---------- */
    const trilho = document.querySelector(".galeria-trilho");
    if (trilho) {
        const fotos = [...trilho.children];
        const pontos = document.querySelector(".galeria-pontos");
        fotos.forEach(() => pontos.appendChild(document.createElement("span")));
        const atual = () => Math.round(trilho.scrollLeft / (fotos[0].offsetWidth + 12));
        const contador = document.querySelector(".galeria-contador");
        const marcar = () => {
            const i = Math.min(atual(), fotos.length - 1);
            [...pontos.children].forEach((p, k) => p.classList.toggle("ativo", k === i));
            if (contador) contador.textContent = `${i + 1} / ${fotos.length}`;
        };
        const ir = i => {
            const alvo = Math.max(0, Math.min(fotos.length - 1, i));
            trilho.scrollTo({ left: fotos[alvo].offsetLeft - trilho.offsetLeft, behavior: reduzMovimento ? "auto" : "smooth" });
        };
        document.querySelectorAll(".galeria-seta").forEach(b => b.addEventListener("click", () => {
            const prox = atual() + Number(b.dataset.dir);
            ir(prox >= fotos.length ? 0 : prox < 0 ? fotos.length - 1 : prox);
        }));
        trilho.addEventListener("scroll", () => requestAnimationFrame(marcar), { passive: true });
        trilho.addEventListener("keydown", e => {
            if (e.key === "ArrowRight") { e.preventDefault(); ir(atual() + 1); }
            if (e.key === "ArrowLeft") { e.preventDefault(); ir(atual() - 1); }
        });
        marcar();
    }

    /* ---------- Revelar ao rolar ---------- */
    const revelar = document.querySelectorAll(".revelar");
    if (reduzMovimento || !("IntersectionObserver" in window)) {
        revelar.forEach(el => el.classList.add("visivel"));
    } else {
        const obs = new IntersectionObserver(entradas => {
            entradas.forEach(en => { if (en.isIntersecting) { en.target.classList.add("visivel"); obs.unobserve(en.target); } });
        }, { threshold: .12, rootMargin: "0px 0px -40px 0px" });
        revelar.forEach(el => obs.observe(el));
    }

    /* ---------- Prévia: mostrar/ocultar pendências ---------- */
    const alternar = document.querySelector(".previa-alternar:not(.previa-fotos)");
    if (alternar) {
        alternar.addEventListener("click", () => {
            const ocultar = document.body.classList.toggle("sem-pendencias");
            alternar.setAttribute("aria-pressed", String(!ocultar));
            alternar.querySelector("span").textContent = ocultar ? "mostrar pendências" : "ocultar pendências";
        });
    }

    /* ---------- Números do topo: contagem ----------
       Cada número vai de data-inicio (hoje 0) até data-contar, com o prefixo de data-prefixo (hoje nenhum: "15", sem "+").
       Roda quando o número aparece na tela, uma única vez (sem hover). Durante a contagem o cartão ganha a classe
       .contando (sobe e cresce um pouco). O ano do curso (2019) não conta: é um ano, não um contador.
       Para mudar o ponto de partida, troque data-inicio no HTML. */
    const contadores = document.querySelectorAll("[data-contar]");
    const contar = el => {
        if (reduzMovimento || el.dataset.rodando) return;
        const fim = Number(el.dataset.contar);
        const inicio = Number(el.dataset.inicio ?? 0);
        const pre = el.dataset.prefixo ?? "";
        const duracao = 1400;
        const cartao = el.closest(".hero-numero, li");
        el.dataset.rodando = "1";
        el.textContent = pre + inicio;
        cartao?.classList.add("contando");
        setTimeout(() => {
            let t0 = null;
            const passo = t => {
                t0 ??= t;
                const p = Math.min((t - t0) / duracao, 1);
                const suave = 1 - Math.pow(1 - p, 3);
                el.textContent = pre + Math.round(inicio + (fim - inicio) * suave);
                if (p < 1) requestAnimationFrame(passo);
                else { el.textContent = pre + fim; delete el.dataset.rodando; setTimeout(() => cartao?.classList.remove("contando"), 250); }
            };
            requestAnimationFrame(passo);
        }, 450);
    };
    if ("IntersectionObserver" in window) {
        /* Antes de aparecer, o número fica em 0; com movimento reduzido ele já mostra o valor final */
        if (!reduzMovimento) contadores.forEach(el => { el.textContent = (el.dataset.prefixo ?? "") + Number(el.dataset.inicio ?? 0); });
        const obsNum = new IntersectionObserver(entradas => {
            entradas.forEach(en => { if (en.isIntersecting) { contar(en.target); obsNum.unobserve(en.target); } });
        }, { threshold: .65 });
        contadores.forEach(el => obsNum.observe(el));
    }

    /* ---------- "Passo a passo" e "Trabalho em conjunto" no celular: o item no meio da tela "acende" ----------
       Faz o papel do hover do desktop: conforme a pessoa rola, o cartão que passa pela faixa central da tela ganha a classe
       .em-foco (o visual está no CSS, só no celular). Com movimento reduzido o cartão não se mexe (só o brilho). */
    {
        const etapas = [...document.querySelectorAll("#como-funciona .passo, #equipe .equipe li")];
        if (etapas.length && "IntersectionObserver" in window) {
            const obsFoco = new IntersectionObserver(entradas => {
                entradas.forEach(en => en.target.classList.toggle("em-foco", en.isIntersecting));
            }, { rootMargin: "-49% 0px -49% 0px", threshold: 0 });
            etapas.forEach(e => obsFoco.observe(e));
        }
    }

    /* ---------- Fotos ampliadas em tela cheia ----------
       As fotos do consultório abrem em um <dialog> nativo (foco preso, Esc fecha), com botões de fechar, anterior e próxima,
       em qualquer tela. Para acrescentar outro grupo de fotos (o espaço de brincar, quando as fotos chegarem), copie a linha
       do grupo e troque o seletor e o nome. */
    const telaPequena = window.matchMedia("(max-width: 1023px)");
    const grupos = [
        { itens: [...document.querySelectorAll("#consultorio .galeria-trilho figure")], sempre: true,
          nome: (f, i) => "Consultório · foto " + (i + 1) },
        { itens: [...document.querySelectorAll(".exercicios [data-ampliar], .exercicios .momento")], sempre: true,
          nome: (f) => "Exercícios · " + f.dataset.nome }
    ].filter(g => g.itens.length);
    if (grupos.length && typeof HTMLDialogElement === "function") {
        const dlg = document.createElement("dialog");
        dlg.className = "foto-ampliada";
        dlg.setAttribute("aria-label", "Foto ampliada");
        dlg.innerHTML = '<button type="button" class="foto-fechar" aria-label="Fechar foto">&times;</button>' +
            '<button type="button" class="foto-seta foto-ant" aria-label="Foto anterior">&#8249;</button>' +
            '<figure><img alt=""><figcaption></figcaption></figure>' +
            '<button type="button" class="foto-seta foto-prox" aria-label="Próxima foto">&#8250;</button>';
        document.body.appendChild(dlg);
        const img = dlg.querySelector("img"), legenda = dlg.querySelector("figcaption");
        let grupo = grupos[0], atual = 0, origem = null;
        const mostrar = i => {
            const total = grupo.itens.length;
            atual = (i + total) % total;
            const f = grupo.itens[atual], foto = f.querySelector("img") || f.closest("li").querySelector("img");
            const nome = grupo.nome(f, atual);
            img.src = foto.currentSrc || foto.src;
            img.alt = foto.alt + (grupo.sempre ? "" : " (" + nome + ")");
            legenda.textContent = nome + "  ·  " + (atual + 1) + " de " + total;
        };
        const abrir = (g, i) => { getSelection()?.removeAllRanges(); grupo = g; origem = g.itens[i]; mostrar(i); if (!dlg.open) dlg.showModal(); document.documentElement.classList.add("foto-aberta"); };
        const fechar = () => { if (dlg.open) dlg.close(); };
        dlg.addEventListener("close", () => { document.documentElement.classList.remove("foto-aberta"); origem?.focus({ preventScroll: true }); });
        dlg.querySelector(".foto-fechar").addEventListener("click", fechar);
        dlg.querySelector(".foto-ant").addEventListener("click", () => mostrar(atual - 1));
        dlg.querySelector(".foto-prox").addEventListener("click", () => mostrar(atual + 1));
        dlg.addEventListener("mousedown", e => { if (e.detail > 1) e.preventDefault(); }); /* clique duplo não seleciona a foto */
        dlg.addEventListener("dblclick", () => getSelection()?.removeAllRanges());
        dlg.addEventListener("click", e => { if (e.target === dlg || e.target.tagName === "FIGURE") fechar(); });
        dlg.addEventListener("keydown", e => {
            if (e.key === "ArrowLeft") { e.preventDefault(); mostrar(atual - 1); }
            if (e.key === "ArrowRight") { e.preventDefault(); mostrar(atual + 1); }
        });
        /* Gestos: deslizar para os lados troca de foto */
        let x0 = null;
        dlg.addEventListener("touchstart", e => { x0 = e.touches[0].clientX; }, { passive: true });
        dlg.addEventListener("touchend", e => {
            if (x0 === null) return;
            const dx = e.changedTouches[0].clientX - x0; x0 = null;
            if (Math.abs(dx) > 60) mostrar(atual + (dx < 0 ? 1 : -1));
        }, { passive: true });
        /* As fotos viram botões só quando o grupo está ativo na tela atual */
        const ativo = g => g.sempre || telaPequena.matches;
        const preparar = () => grupos.forEach(g => g.itens.forEach((f, i) => {
            if (ativo(g)) {
                f.setAttribute("tabindex", "0"); f.setAttribute("role", "button");
                f.setAttribute("aria-label", "Ampliar foto: " + g.nome(f, i));
            } else {
                f.removeAttribute("tabindex"); f.removeAttribute("role"); f.removeAttribute("aria-label");
            }
        }));
        grupos.forEach(g => g.itens.forEach((f, i) => {
            f.addEventListener("click", () => { if (ativo(g)) abrir(g, i); });
            f.addEventListener("keydown", e => { if (ativo(g) && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); abrir(g, i); } });
        }));
        telaPequena.addEventListener("change", () => { preparar(); if (dlg.open && !ativo(grupo)) dlg.close(); });
        preparar();
    }

    const ano = document.querySelector("[data-ano]");
    if (ano) ano.textContent = new Date().getFullYear();

    /* Avaliações do Google (Elfsight)
       Decisão do Felipe (20/12/2026): o quadro aparece para todo mundo, sem depender do aviso de cookies.
       O script do Elfsight só é baixado quando a seção chega perto da tela (400 px antes), para não pesar a abertura
       do site. Se o navegador ou um bloqueador impedir o carregamento, fica o quadro de reserva com o link para o Google.
       Para voltar a pedir permissão, veja o histórico do git (commit "Publica o bloco de avaliações do Google"). */
    const molduraAval = document.querySelector("[data-avaliacoes-widget]");
    if (molduraAval) {
        let pedido = false;
        const carregarAvaliacoes = () => {
            if (pedido) return;
            pedido = true;
            const loader = document.createElement("script");
            loader.src = "https://elfsightcdn.com/platform.js";
            loader.async = true;
            document.head.appendChild(loader);
            const widget = document.createElement("div");
            widget.className = "elfsight-app-34214394-b603-4c9b-b271-f203c15749db";
            widget.setAttribute("data-elfsight-app-lazy", "");
            molduraAval.querySelector("[data-avaliacoes-reserva]")?.remove();
            molduraAval.appendChild(widget);
        };
        const quandoPerto = () => {
            if (!("IntersectionObserver" in window)) return carregarAvaliacoes();
            const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { obs.disconnect(); carregarAvaliacoes(); } }, { rootMargin: "400px 0px" });
            obs.observe(molduraAval);
        };
        quandoPerto();
    }

    /* Vídeos dos exercícios: duas opções, tocar no próprio cartão ou em tela cheia. Tocam só no clique, um por vez,
       e pausam ao sair da tela. A tela cheia é a do navegador; no iPhone, abre o player do próprio aparelho. */
    const cartoesVideo = [...document.querySelectorAll(".exercicio")].filter((c) => c.querySelector("video"));
    const emTelaCheia = () => document.fullscreenElement || document.webkitFullscreenElement;
    const olhoVideo = "IntersectionObserver" in window
        ? new IntersectionObserver((itens) => itens.forEach((i) => {
            if (i.isIntersecting) { if (i.target.preload === "none") i.target.preload = "metadata"; }
            else if (!emTelaCheia() && !i.target.webkitDisplayingFullscreen) i.target.pause();
        }), { threshold: 0.2 })
        : null;
    cartoesVideo.forEach((cartao) => {
        const video = cartao.querySelector("video");
        const botao = cartao.querySelector(".exercicio-play");
        const nome = cartao.querySelector("h4").textContent;
        const marcar = (tocando) => {
            cartao.classList.toggle("tocando", tocando);
            botao.querySelector("span").textContent = tocando ? "Pausar" : "Assistir";
            botao.setAttribute("aria-label", (tocando ? "Pausar: " : "Assistir: ") + nome);
        };
        const tocar = () => {
            cartoesVideo.forEach((c) => { if (c !== cartao) c.querySelector("video").pause(); });
            return video.play().catch(() => marcar(false));
        };
        const alternar = () => { if (video.paused) tocar(); else video.pause(); };
        const telaCheia = () => {
            const pedir = video.requestFullscreen || video.webkitRequestFullscreen;
            if (pedir) {
                video.controls = true;
                Promise.resolve(pedir.call(video)).catch(() => { video.controls = false; });
            } else if (video.webkitEnterFullscreen) {
                const entrar = () => { try { video.webkitEnterFullscreen(); } catch (e) { /* segue tocando no cartão */ } };
                if (video.readyState > 0) entrar(); else video.addEventListener("loadedmetadata", entrar, { once: true });
            }
            tocar();
        };
        ["fullscreenchange", "webkitfullscreenchange"].forEach((ev) => document.addEventListener(ev, () => { if (emTelaCheia() !== video) video.controls = false; }));
        video.addEventListener("play", () => marcar(true));
        video.addEventListener("pause", () => marcar(false));
        video.addEventListener("timeupdate", () => cartao.style.setProperty("--andamento", video.duration ? video.currentTime / video.duration : 0));
        video.addEventListener("click", () => { if (emTelaCheia() !== video) alternar(); });
        botao.addEventListener("click", alternar);
        cartao.querySelector(".exercicio-cheia").addEventListener("click", telaCheia);
        olhoVideo?.observe(video);
    });
})();
