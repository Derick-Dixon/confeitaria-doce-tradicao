// FASE 2 — JavaScript: tema claro/escuro, abas + busca, carrossel, formulário
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const root = document.documentElement;

// 1. Modo claro/escuro (lembra a escolha no navegador)
function setTheme(t){
  root.dataset.theme = t;                       // o CSS troca as cores por [data-theme=dark]
  localStorage.setItem('tema', t);
  const b = $('#tema'); if (b) b.textContent = t === 'dark' ? '☀️ Claro' : '🌙 Escuro';
}
setTheme(localStorage.getItem('tema') || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'));
$('#tema')?.addEventListener('click', () => setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark'));

// 2. Abas de categoria + busca (escondem/mostram os cartões)
let aba = 'todos';
function filtrar(){
  const q = $('#busca').value.toLowerCase();
  $$('#produtos .card').forEach(c => {
    const ok = (aba === 'todos' || c.dataset.cat === aba) && c.textContent.toLowerCase().includes(q);
    c.classList.toggle('hidden', !ok);
  });
}
$$('.tabs button').forEach(b => b.addEventListener('click', () => {
  aba = b.dataset.cat;
  $$('.tabs button').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
  filtrar();
}));
$('#busca')?.addEventListener('input', filtrar);

// 3. Carrossel (anterior/próximo)
const slides = $$('.slide'); let i = 0;
function ir(n){
  if (!slides.length) return;
  i = (n + slides.length) % slides.length;     // volta ao início/fim
  slides.forEach((s, k) => s.classList.toggle('active', k === i));
}
$('.prev')?.addEventListener('click', () => ir(i - 1));
$('.next')?.addEventListener('click', () => ir(i + 1));

// 4. Formulário de contato (simulado, sem servidor)
$('#contato-form')?.addEventListener('submit', e => {
  e.preventDefault();
  $('#msg').textContent = 'Obrigado! Responderemos em até 24 horas.';
  e.target.reset();
});

// FASE 3 — acessibilidade, carrossel com pausa, login
// 5. Tamanho da fonte (80% a 150%)
let tam = +localStorage.getItem('fonte') || 100;
function setFonte(p){ tam = Math.min(150, Math.max(80, p)); root.style.fontSize = tam + '%'; localStorage.setItem('fonte', tam); }
setFonte(tam);
$('#aMais')?.addEventListener('click', () => setFonte(tam + 10));
$('#aMenos')?.addEventListener('click', () => setFonte(tam - 10));

// 6. Alto contraste
function setContraste(on){
  root.dataset.contrast = on ? 'high' : '';
  localStorage.setItem('contraste', on ? '1' : '');
  $('#contraste')?.setAttribute('aria-pressed', String(on));
}
setContraste(!!localStorage.getItem('contraste'));
$('#contraste')?.addEventListener('click', () => setContraste(!root.dataset.contrast));

// 7. Carrossel automático com botão de pausa (WCAG 2.2.2); respeita "reduzir movimento"
let timer; const pb = $('#pausa');
function play(){ timer = setInterval(() => ir(i + 1), 5000); pb.textContent = '⏸ Pausar'; }
function pause(){ clearInterval(timer); timer = null; pb.textContent = '▶ Reproduzir'; }
if (pb){
  pb.onclick = () => timer ? pause() : play();
  matchMedia('(prefers-reduced-motion: reduce)').matches ? pause() : play();
}

// 8. Login (demonstração: valida no navegador, não há servidor)
$('#login')?.addEventListener('submit', e => {
  e.preventDefault();
  const email = $('#email'), senha = $('#senha'), msg = $('#erro');
  if (!/^\S+@\S+\.\S+$/.test(email.value)){ msg.textContent = 'Digite um e-mail válido.'; email.focus(); }
  else if (senha.value.length < 6){ msg.textContent = 'A senha precisa ter ao menos 6 caracteres.'; senha.focus(); }
  else msg.textContent = 'Login simulado com sucesso! (demonstração, sem servidor)';
});
$('#ver')?.addEventListener('change', e => $('#senha').type = e.target.checked ? 'text' : 'password');
