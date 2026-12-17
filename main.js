/* ==========================================================
   Caroline da Paz — Portfólio · interações
   ========================================================== */

/* ✏️  CONTATOS — preencha aqui. Campos vazios ficam ocultos no site. */
const CONTATO = {
  email: 'Pazcarol43@gmail.com',
  whatsapp: '5598982498149',          // só números, com 55 + DDD
  whatsappTexto: '+55 98 98249-8149',
  linkedin: ''    // ex.: 'https://www.linkedin.com/in/seu-perfil'
};

{
  const root = document.documentElement;
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const reduz = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const mouseFino = matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* ---------- Ano no rodapé ---------- */
  const ano = $('#ano');
  if (ano) ano.textContent = new Date().getFullYear();

  /* ---------- Contatos configuráveis ---------- */
  $$('[data-contato]').forEach(li => {
    const v = CONTATO[li.dataset.contato];
    if (!v) return;
    li.hidden = false;
    $$('[data-href]', li).forEach(a => a.href = a.dataset.href.replace('{v}', v));
    $$('[data-text]', li).forEach(el => el.textContent = el.dataset.text === '{wt}' ? CONTATO.whatsappTexto : v);
  });

  $$('[data-contato-link]').forEach(a => {
    const v = CONTATO[a.dataset.contatoLink];
    if (v) { a.href = v; a.hidden = false; }
  });

  /* ---------- Carrosséis no celular: pontos indicadores ---------- */
  $$('[data-snap]').forEach(trilho => {
    const itens = [...trilho.children];
    const pontos = document.createElement('div');
    pontos.className = 'snap-dots';
    pontos.setAttribute('aria-hidden', 'true');
    pontos.innerHTML = itens.map(() => '<i></i>').join('');
    trilho.after(pontos);
    const marcar = () => {
      const centro = trilho.scrollLeft + trilho.clientWidth / 2;
      let ativo = 0, menor = Infinity;
      itens.forEach((el, i) => {
        const d = Math.abs(el.offsetLeft + el.offsetWidth / 2 - centro);
        if (d < menor) { menor = d; ativo = i; }
      });
      [...pontos.children].forEach((p, i) => p.classList.toggle('on', i === ativo));
    };
    trilho.addEventListener('scroll', () => requestAnimationFrame(marcar), { passive: true });
    marcar();
  });

  /* ---------- Toast ---------- */
  const toast = $('#toast');
  let toastT;
  const avisar = msg => {
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastT);
    toastT = setTimeout(() => toast.classList.remove('show'), 2200);
  };

  $$('[data-copy]').forEach(b => b.addEventListener('click', async () => {
    const v = CONTATO[b.dataset.copy];
    const rotulo = b.dataset.copy === 'email' ? 'E-mail copiado' : 'Número copiado';
    try { await navigator.clipboard.writeText(b.dataset.copy === 'whatsapp' ? CONTATO.whatsappTexto : v); avisar(rotulo); }
    catch (e) { avisar(v); }
  }));

  /* ---------- Hero: letras uma a uma ---------- */
  $$('.split').forEach(el => {
    const txt = el.textContent;
    el.textContent = '';
    [...txt].forEach((c, i) => {
      const s = document.createElement('span');
      s.className = 'ch';
      s.style.setProperty('--i', i + (el.classList.contains('serif') ? 6 : 0));
      s.textContent = c === ' ' ? '\u00a0' : c;
      el.appendChild(s);
    });
  });

  /* ---------- Faixa de tecnologias: duplica para loop contínuo ---------- */
  const track = $('.marquee-track');
  if (track) track.innerHTML += track.innerHTML;

  /* ---------- Loader ---------- */
  const terminar = () => root.classList.add('loaded');
  if (reduz) terminar();
  else {
    const inicio = performance.now();
    const pronto = () => setTimeout(terminar, Math.max(0, 1050 - (performance.now() - inicio)));
    if (document.readyState === 'complete') pronto();
    else addEventListener('load', pronto, { once: true });
    setTimeout(terminar, 3500); // garantia
  }

  /* ---------- Revelação ao rolar ---------- */
  const revelar = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.classList.add('in');
      revelar.unobserve(e.target);
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: .08 });

  // pequeno atraso em cascata entre irmãos
  $$('[data-reveal]').forEach(el => {
    const irmaos = [...el.parentElement.children].filter(n => n.hasAttribute('data-reveal'));
    el.style.setProperty('--d', `${Math.min(irmaos.indexOf(el), 5) * 0.08}s`);
    revelar.observe(el);
  });
  // os itens do hero entram junto com o loader
  $$('.hero [data-reveal]').forEach((el, i) => {
    revelar.unobserve(el);
    el.style.setProperty('--d', `${0.9 + i * 0.1}s`);
    const ligar = () => el.classList.add('in');
    if (root.classList.contains('loaded')) ligar();
    else new MutationObserver((_, obs) => { if (root.classList.contains('loaded')) { ligar(); obs.disconnect(); } })
      .observe(root, { attributes: true, attributeFilter: ['class'] });
  });

  /* ---------- Navegação: fundo, esconder, progresso, seção ativa ---------- */
  const nav = $('#nav');
  const barra = $('.progress i');
  const tlFill = $('#tl-fill');
  const timeline = $('#timeline');
  const parallax = $$('[data-parallax]');
  const dock = $('#dock');
  const hero = $('#topo');
  let ultimoY = scrollY, tick = false;

  const aoRolar = () => {
    const y = scrollY;
    const max = document.documentElement.scrollHeight - innerHeight;
    barra.style.setProperty('--p', max > 0 ? (y / max).toFixed(4) : 0);
    nav.classList.toggle('scrolled', y > 24);
    if (!root.classList.contains('menu-open')) nav.classList.toggle('hide', y > ultimoY && y > 400);
    ultimoY = y;

    if (dock) {
      const fimHero = hero.offsetTop + hero.offsetHeight * 0.75;
      const perto = $('#curriculo').getBoundingClientRect().top < innerHeight;
      dock.classList.toggle('show', y > fimHero && !perto && !root.classList.contains('menu-open'));
    }
    if (timeline && tlFill) {
      const r = timeline.getBoundingClientRect();
      const t = Math.min(1, Math.max(0, (innerHeight * 0.6 - r.top) / r.height));
      tlFill.style.setProperty('--t', t.toFixed(3));
    }
    if (!reduz) parallax.forEach(el => {
      const r = el.getBoundingClientRect();
      const meio = r.top + r.height / 2 - innerHeight / 2;
      const img = el.querySelector('img');
      if (img && root.classList.contains('loaded')) img.style.translate = `0 ${(-meio * +el.dataset.parallax).toFixed(1)}px`;
    });
    tick = false;
  };
  addEventListener('scroll', () => { if (!tick) { tick = true; requestAnimationFrame(aoRolar); } }, { passive: true });
  aoRolar();

  const links = $$('.nav-links a');
  const secoes = links.map(a => $(a.getAttribute('href'))).filter(Boolean);
  const ativa = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id));
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  secoes.forEach(s => ativa.observe(s));

  /* ---------- Menu móvel ---------- */
  const burger = $('#burger');
  const menu = $('#menu');
  const abrirMenu = abrir => {
    root.classList.toggle('menu-open', abrir);
    burger.setAttribute('aria-expanded', abrir);
    burger.setAttribute('aria-label', abrir ? 'Fechar menu' : 'Abrir menu');
    menu.setAttribute('aria-hidden', !abrir);
    if (abrir) { nav.classList.remove('hide'); dock.classList.remove('show'); }
  };
  burger.addEventListener('click', () => abrirMenu(!root.classList.contains('menu-open')));
  $$('a', menu).forEach(a => a.addEventListener('click', () => abrirMenu(false)));
  addEventListener('keydown', e => { if (e.key === 'Escape') abrirMenu(false); });

  /* ---------- Tema claro/escuro com transição circular ---------- */
  const botaoTema = $('#tema');
  const temaAtual = () => root.dataset.theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  botaoTema.addEventListener('click', e => {
    const novo = temaAtual() === 'dark' ? 'light' : 'dark';
    const aplicar = () => {
      root.dataset.theme = novo;
      try { localStorage.setItem('cp-tema', novo); } catch (err) {}
    };
    if (!document.startViewTransition || reduz) return aplicar();
    const x = e.clientX || innerWidth - 60, y = e.clientY || 36;
    const raio = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    document.startViewTransition(aplicar).ready.then(() => {
      root.animate({ clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${raio}px at ${x}px ${y}px)`] },
        { duration: 700, easing: 'cubic-bezier(.7,0,.2,1)', pseudoElement: '::view-transition-new(root)' });
    });
  });

  /* ---------- Cursor personalizado ---------- */
  if (mouseFino && !reduz) {
    root.classList.add('has-cursor');
    const cur = $('.cursor'), dot = $('.cursor-dot'), ring = $('.cursor-ring');
    let mx = -100, my = -100, rx = -100, ry = -100;
    addEventListener('pointermove', e => {
      if (rx < -50) { rx = e.clientX; ry = e.clientY; }
      cur.classList.remove('is-hidden');
      mx = e.clientX; my = e.clientY;
      dot.style.transform = `translate(${mx}px, ${my}px)`;
      const alvo = e.target.closest?.('[data-cursor], a, button, input');
      cur.classList.toggle('is-view', !!alvo && alvo.hasAttribute('data-cursor') && !e.target.closest('a:not([data-cursor]), button'));
      cur.classList.toggle('is-link', !!alvo && !cur.classList.contains('is-view'));
    }, { passive: true });
    document.addEventListener('pointerleave', () => cur.classList.add('is-hidden'));
    document.addEventListener('pointerenter', () => cur.classList.remove('is-hidden'));
    const loop = () => {
      rx += (mx - rx) * 0.18; ry += (my - ry) * 0.18;
      ring.style.transform = `translate(${rx.toFixed(1)}px, ${ry.toFixed(1)}px)`;
      requestAnimationFrame(loop);
    };
    loop();
  }

  /* ---------- Botões magnéticos e brilho nos cards ---------- */
  if (mouseFino && !reduz) {
    $$('.magnetic').forEach(b => {
      b.addEventListener('pointermove', e => {
        const r = b.getBoundingClientRect();
        const x = e.clientX - r.left - r.width / 2, y = e.clientY - r.top - r.height / 2;
        b.style.transform = `translate(${x * 0.22}px, ${y * 0.32}px)`;
      });
      b.addEventListener('pointerleave', () => b.style.transform = '');
    });
    $$('.case, .card').forEach(c => c.addEventListener('pointermove', e => {
      const r = c.getBoundingClientRect();
      c.style.setProperty('--mx', `${e.clientX - r.left}px`);
      c.style.setProperty('--my', `${e.clientY - r.top}px`);
    }));
  }

  /* ==========================================================
     LABORATÓRIO 1 — Validador de CPF (mesma regra do formulário)
     ========================================================== */
  const cpfIn = $('#cpf-demo');
  const cpfSteps = $('#cpf-steps');
  const cpfVerdict = $('#cpf-verdict');
  const passo = (nome, estado, calc = '') => {
    const li = $(`[data-step="${nome}"]`, cpfSteps);
    li.classList.toggle('pass', estado === true);
    li.classList.toggle('fail', estado === false);
    const b = $('.calc', li);
    if (b) b.textContent = calc;
  };
  const digito = (base, pesoInicial) => {
    let soma = 0;
    for (let i = 0; i < base.length; i++) soma += Number(base[i]) * (pesoInicial - i);
    const resto = (soma * 10) % 11;
    return resto === 10 ? 0 : resto;
  };
  const mascara = v => v.replace(/\D/g, '').slice(0, 11)
    .replace(/(\d{3})(\d)/, '$1.$2').replace(/(\d{3})(\d)/, '$1.$2').replace(/(\d{3})(\d{1,2})$/, '$1-$2');

  const validarCpf = () => {
    cpfIn.value = mascara(cpfIn.value);
    const cpf = cpfIn.value.replace(/\D/g, '');
    cpfIn.classList.remove('valid', 'invalid');
    cpfVerdict.className = 'verdict';
    if (!cpf) {
      ['len', 'rep', 'd1', 'd2'].forEach(s => passo(s, null));
      cpfVerdict.textContent = 'Digite um CPF para começar.';
      return;
    }
    const tam = cpf.length === 11;
    passo('len', tam ? true : null, `${cpf.length}/11`);
    if (!tam) {
      ['rep', 'd1', 'd2'].forEach(s => passo(s, null));
      cpfVerdict.textContent = 'Continue digitando…';
      return;
    }
    const rep = !/^(\d)\1{10}$/.test(cpf);
    passo('rep', rep);
    const d1 = digito(cpf.slice(0, 9), 10), d2 = digito(cpf.slice(0, 10), 11);
    const ok1 = rep && d1 === +cpf[9], ok2 = ok1 && d2 === +cpf[10];
    passo('d1', rep ? ok1 : null, rep ? `esperado ${d1}` : '');
    passo('d2', ok1 ? ok2 : null, ok1 ? `esperado ${d2}` : '');
    const valido = rep && ok1 && ok2;
    cpfIn.classList.add(valido ? 'valid' : 'invalid');
    cpfVerdict.classList.add(valido ? 'good' : 'bad');
    cpfVerdict.textContent = valido ? 'CPF válido.' : 'Insira um CPF válido.';
  };
  cpfIn.addEventListener('input', validarCpf);

  $('#cpf-gerar').addEventListener('click', () => {
    let base;
    do { base = Array.from({ length: 9 }, () => Math.floor(Math.random() * 10)).join(''); }
    while (/^(\d)\1{8}$/.test(base));
    const d1 = digito(base, 10);
    const d2 = digito(base + d1, 11);
    cpfIn.value = base + d1 + d2;
    validarCpf();
  });

  /* ==========================================================
     LABORATÓRIO 2 — verificarSaldo() com camada visual
     ========================================================== */
  const brl = n => n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  const saldoIn = $('#saldo-demo'), gastoIn = $('#gasto-demo');
  const fill = $('#meter-fill'), maxEl = $('#meter-max'), saldoVerdict = $('#saldo-verdict');
  const figResto = $('#fig-resto'), figPct = $('#fig-pct');

  function verificarSaldo(saldoAtual, gasto) {
    const saldoRestante = saldoAtual - gasto;
    if (saldoRestante >= 0) return { ok: true, texto: `Saldo disponível após o gasto: ${brl(saldoRestante)}` };
    return { ok: false, texto: `Atenção: gasto excede o saldo em ${brl(Math.abs(saldoRestante))}` };
  }
  const atualizarSaldo = () => {
    const s = Math.max(0, parseFloat(saldoIn.value) || 0);
    const g = Math.max(0, parseFloat(gastoIn.value) || 0);
    const r = verificarSaldo(s, g);
    const pct = s > 0 ? Math.min(100, (g / s) * 100) : (g > 0 ? 100 : 0);
    fill.style.width = pct + '%';
    fill.classList.toggle('over', !r.ok);
    maxEl.textContent = brl(s);
    figResto.textContent = brl(s - g);
    figResto.classList.toggle('neg', !r.ok);
    figPct.textContent = s > 0 ? Math.round((g / s) * 100).toLocaleString('pt-BR') + '%' : '—';
    figPct.classList.toggle('neg', !r.ok);
    saldoVerdict.textContent = r.texto;
    saldoVerdict.className = 'verdict ' + (r.ok ? 'good' : 'bad');
  };
  [saldoIn, gastoIn].forEach(i => i.addEventListener('input', atualizarSaldo));
  atualizarSaldo();
}
