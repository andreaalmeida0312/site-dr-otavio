// Aviso de cookies (LGPD): o Google Analytics e o Google Ads só são carregados se a pessoa aceitar.
// A escolha vale por 12 meses e pode ser mudada na página /privacidade/.
(function () {
  var CHAVE = 'consentimento_cookies';
  var VALIDADE = 365 * 24 * 60 * 60 * 1000;
  var GTAG = 'https://www.googletagmanager.com/gtag/js?id=AW-18476924700';
  var carregado = false, escolhaNaPagina = null, caixa = null;

  function ler() {
    try {
      var s = JSON.parse(localStorage.getItem(CHAVE));
      if (s && (s.escolha === 'aceito' || s.escolha === 'recusado') && Date.now() - s.em < VALIDADE) return s.escolha;
    } catch (e) {}
    return escolhaNaPagina;
  }

  function gravar(v) {
    escolhaNaPagina = v;
    try { localStorage.setItem(CHAVE, JSON.stringify({ escolha: v, em: Date.now() })); } catch (e) {}
  }

  function carregar() {
    if (carregado) return;
    carregado = true;
    var s = document.createElement('script');
    s.async = true;
    s.src = GTAG;
    document.head.appendChild(s);
  }

  function apagarCookies() {
    var host = location.hostname.replace(/^www\./, '');
    document.cookie.split(';').forEach(function (c) {
      var nome = c.split('=')[0].trim();
      if (!/^(_ga|_gid|_gcl|_gac)/.test(nome)) return;
      ['', '; domain=' + host, '; domain=.' + host].forEach(function (d) {
        document.cookie = nome + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/' + d;
      });
    });
    try {
      Object.keys(localStorage).forEach(function (k) { if (k.indexOf('_gcl') === 0) localStorage.removeItem(k); });
    } catch (e) {}
  }

  function mostrarEstado() {
    var alvo = document.querySelector('[data-cc-estado]');
    if (!alvo) return;
    var e = ler();
    alvo.textContent = e === 'aceito' ? 'Você aceitou os cookies.'
      : e === 'recusado' ? 'Você rejeitou: ficam só os cookies essenciais.'
      : 'Você ainda não escolheu.';
  }

  function ajustarAltura() {
    if (caixa) document.documentElement.style.setProperty('--cc-altura', caixa.offsetHeight + 'px');
  }

  function fechar() {
    if (!caixa) return;
    caixa.remove();
    caixa = null;
    document.documentElement.classList.remove('cc-aberto');
    window.removeEventListener('resize', ajustarAltura);
  }

  function abrir() {
    if (caixa) return;
    caixa = document.createElement('div');
    caixa.className = 'cc';
    caixa.setAttribute('role', 'region');
    caixa.setAttribute('aria-label', 'Aviso de cookies');
    caixa.innerHTML =
      '<p>Usamos cookies para garantir que você tenha a melhor experiência e para melhorar nossos serviços. ' +
      'Ao aceitar, você garante o acesso a todas as funções do site e nos ajuda a medir nossos anúncios.</p>' +
      '<div class="cc-botoes"><button type="button" data-cc="recusado">Rejeitar</button>' +
      '<button type="button" data-cc="aceito">Aceitar</button></div>';
    document.body.appendChild(caixa);
    document.documentElement.classList.add('cc-aberto');
    ajustarAltura();
    window.addEventListener('resize', ajustarAltura);
  }

  function escolher(v) {
    var antes = ler();
    gravar(v);
    fechar();
    mostrarEstado();
    if (v === 'aceito') { carregar(); return; }
    window['ga-disable-G-1HES65MM4S'] = true;
    apagarCookies();
    // Quem tinha aceitado e mudou de ideia: recarrega para descarregar as ferramentas do Google
    if (antes === 'aceito' || carregado) location.reload();
  }

  var css = document.createElement('style');
  css.textContent =
    '.cc{position:fixed; left:12px; right:12px; bottom:calc(12px + env(safe-area-inset-bottom, 0px)); z-index:180; max-width:760px; margin:0 auto; ' +
    'display:flex; align-items:center; gap:18px; padding:16px 18px; background:#fff; color:#243B4A; border:1px solid rgba(36,59,74,.18); border-radius:4px; ' +
    'box-shadow:0 14px 40px -12px rgba(14,19,23,.35); font:400 .92rem/1.5 Inter,sans-serif; text-align:left;}' +
    '.cc p{margin:0; flex:1; color:#243B4A;}' +
    '.cc a{color:#94603A; text-decoration:underline;}' +
    '.cc-botoes{display:flex; gap:10px; flex:none;}' +
    '.cc button{min-width:112px; min-height:44px; padding:10px 18px; border:1px solid #243B4A; border-radius:2px; background:#243B4A; color:#fff; ' +
    'font:600 .9rem Sora,sans-serif; cursor:pointer;}' +
    '@media(max-width:640px){ .cc{flex-direction:column; align-items:stretch; gap:10px; padding:12px 14px; font-size:.85rem; left:8px; right:8px; bottom:calc(8px + env(safe-area-inset-bottom, 0px));} .cc button{flex:1;} }' +
    'html.cc-aberto .floating-cta{bottom:calc(var(--cc-altura, 0px) + 24px) !important;}' +
    'html.cc-aberto body{padding-bottom:calc(var(--cc-altura, 0px) + 16px);}';
  document.head.appendChild(css);

  document.addEventListener('click', function (e) {
    if (!e.target.closest) return;
    var b = e.target.closest('[data-cc]');
    if (b) { escolher(b.getAttribute('data-cc')); return; }
    if (e.target.closest('[data-cc-mudar]')) abrir();
  });

  var escolha = ler();
  if (escolha === 'aceito') carregar();
  else if (escolha === 'recusado') apagarCookies();
  else {
    apagarCookies(); // cookies deixados por visitas anteriores ao aviso
    abrir();
  }
  mostrarEstado();
})();
