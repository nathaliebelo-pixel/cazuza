'use strict';
const $ = s => document.querySelector(s);
const misturar = l => { l = [...l]; for (let i = l.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [l[i], l[j]] = [l[j], l[i]]; } return l; };

// ---------- linha do tempo ----------
let atual = 0;
const anos = $('.anos');
anos.innerHTML = VIDA.map(([a], i) => `<button type="button" role="tab" id="ano${i}" aria-controls="momento">${a}</button>`).join('');
const abas = [...anos.children];
function irPara(i, focar) {
  atual = Math.max(0, Math.min(VIDA.length - 1, i));
  abas.forEach((b, j) => { b.setAttribute('aria-selected', j === atual); b.tabIndex = j === atual ? 0 : -1; });
  const [, titulo, texto] = VIDA[atual], b = abas[atual];
  $('#momento').innerHTML = `<h3>${titulo}</h3><p>${texto}</p>`;
  $('#momento').setAttribute('aria-labelledby', b.id);
  $('#antes').disabled = atual === 0; $('#depois').disabled = atual === VIDA.length - 1;
  anos.scrollLeft = b.offsetLeft - anos.offsetLeft - (anos.clientWidth - b.offsetWidth) / 2;
  if (focar) b.focus({preventScroll: true});
}
abas.forEach((b, i) => b.addEventListener('click', () => irPara(i)));
anos.addEventListener('keydown', e => {
  const n = {ArrowRight: atual + 1, ArrowLeft: atual - 1, Home: 0, End: VIDA.length - 1}[e.key];
  if (n !== undefined) { e.preventDefault(); irPara(n, true); }
});
$('#antes').addEventListener('click', () => irPara(atual - 1));
$('#depois').addEventListener('click', () => irPara(atual + 1));
irPara(0);

// ---------- curiosidades ----------
$('#fatos').innerHTML = CURIOSIDADES.map(([t, x]) => `<article><h3>${t}</h3><p>${x}</p></article>`).join('');

// ---------- discos ----------
$('#lista').innerHTML = DISCOS.map(([ano, nome, tipo, texto]) =>
  `<details name="disco"><summary><span>${ano}</span><b>${nome}</b><i>${tipo}</i></summary><p>${texto}</p></details>`).join('');

// ---------- quiz ----------
const palco = $('#palco'), N_FATOS = 10, N_VERSOS = 5; // perguntas por rodada
let modo, rodada, n, acertos, erros;
const normal = s => s.normalize('NFD').replace(/[^a-zA-Z]/g, '').toLowerCase();

// Sorteia sem repetir: uma pergunta só volta depois que o banco inteiro já saiu.
const pilhas = new Map();
function sortear(banco, k) {
  let pilha = pilhas.get(banco) || [];
  const saem = pilha.splice(0, k);
  if (saem.length < k) {
    pilha = misturar(banco.filter(q => !saem.includes(q)));
    saem.push(...pilha.splice(0, k - saem.length));
  }
  pilhas.set(banco, pilha);
  return saem;
}

function inicio() {
  palco.innerHTML = `<h2 tabindex="-1">Você sabe de cor?</h2><p>As perguntas são sorteadas entre ${FATOS.length + LETRAS.length}. Jogue de novo e virão outras.</p>
    <div class="modos">
      <button type="button" data-modo="vida"><b>Fatos da vida</b><span>Dez perguntas com quatro alternativas.</span></button>
      <button type="button" data-modo="letra"><b>Complete a letra</b><span>Cinco versos. Digite o que falta em cada um.</span></button>
      <button type="button" data-modo="tudo"><b>Tudo junto</b><span>Cinco fatos e cinco versos, misturados.</span></button>
    </div>`;
  palco.querySelectorAll('[data-modo]').forEach(b => b.addEventListener('click', () => comecar(b.dataset.modo)));
}
function comecar(m) {
  modo = m; n = acertos = 0; erros = [];
  rodada = m === 'vida' ? sortear(FATOS, N_FATOS) : m === 'letra' ? sortear(LETRAS, N_VERSOS)
    : misturar([...sortear(FATOS, N_FATOS / 2), ...sortear(LETRAS, N_VERSOS)]);
  perguntar();
}
function perguntar() {
  const q = rodada[n], letra = !!q.v;
  palco.innerHTML = `<div class="andamento"><span>Pergunta ${n + 1} de ${rodada.length}</span><span>Acertos: ${acertos}</span></div>
    <div class="barra"><i style="width:${n / rodada.length * 100}%"></i></div>
    <h2 class="pergunta" tabindex="-1">${letra ? '“' + (q.v + '”').replace(/___(\S*)/, '<span class="junto"><span class="lacuna"><span class="palavra" aria-label="palavra que falta">&nbsp;</span></span>$1</span>') : q.p}</h2>
    ${letra ? `<form><label for="resposta">O que falta no verso?</label>
      <input id="resposta" autocomplete="off" autocapitalize="none" spellcheck="false" enterkeyhint="done">
      <button class="botao">Conferir</button><button class="botao claro" type="button" id="dica">Dica</button></form>`
    : `<div class="opcoes">${misturar(q.o).map(o => `<button type="button">${o}</button>`).join('')}</div>`}
    <div id="retorno" aria-live="polite"></div>`;
  if (letra) {
    const campo = $('#resposta'), form = palco.querySelector('form');
    $('#dica').addEventListener('click', e => {
      e.target.disabled = true; e.target.textContent = `Começa com “${q.r[0]}”, ${normal(q.r).length} letras${q.r.includes(' ') ? ', duas palavras' : ''}`; campo.focus();
    });
    form.addEventListener('submit', e => {
      e.preventDefault();
      if (!normal(campo.value)) { campo.focus(); return; }
      form.hidden = true; form.style.display = 'none';
      const p = palco.querySelector('.palavra'); p.textContent = q.r; p.removeAttribute('aria-label');
      responder(normal(campo.value) === normal(q.r), q, campo.value.trim());
    });
    campo.focus({preventScroll: true});
  } else {
    const bs = [...palco.querySelectorAll('.opcoes button')];
    bs.forEach(b => b.addEventListener('click', () => {
      const certo = b.textContent === q.o[0];
      bs.forEach(x => { x.disabled = true; if (x.textContent === q.o[0]) x.className = 'certa'; });
      if (!certo) b.className = 'errada';
      responder(certo, q);
    }));
    palco.querySelector('h2').focus({preventScroll: true});
  }
  palco.scrollIntoView({block: 'start'});
}
function responder(certo, q, dito) {
  if (certo) acertos++; else erros.push(q);
  const ultima = n === rodada.length - 1;
  const ouvir = q.v ? `<a href="https://www.youtube.com/results?search_query=${encodeURIComponent('Cazuza ' + q.m)}" target="_blank" rel="noopener">Ouvir no YouTube</a>` : '';
  const caixa = $('#retorno');
  caixa.innerHTML = `<div class="retorno"><strong>${certo ? 'Acertou!' : 'Não foi dessa vez.'}</strong><p></p>
    <div class="acoes"><button type="button" class="botao" id="segue">${ultima ? 'Ver resultado' : 'Próxima pergunta'}</button>${ouvir}</div></div>`;
  // textContent: o que a pessoa digitou nunca vira HTML
  caixa.querySelector('p').textContent = q.v
    ? `${certo ? '' : `Você escreveu “${dito}”; o certo é “${q.r}”. `}O verso é de “${q.m}”, de ${q.a}.`
    : `${certo ? '' : `A resposta é ${q.o[0]}. `}${q.x}`;
  palco.querySelector('.andamento span:last-child').textContent = 'Acertos: ' + acertos;
  palco.querySelector('.barra i').style.width = (n + 1) / rodada.length * 100 + '%';
  $('#segue').addEventListener('click', () => { n++; ultima ? resultado() : perguntar(); });
  $('#segue').focus({preventScroll: true});
  caixa.scrollIntoView({block: 'nearest'});
}
function resultado() {
  const t = rodada.length, fala = acertos === t ? 'Exagerado! Você acertou tudo.' : acertos >= t * .7 ? 'Você conhece bem o Cazuza.'
    : acertos >= t * .4 ? 'Bom começo. Vale ouvir os discos de novo.' : 'Boa hora para conhecer os discos.';
  palco.innerHTML = `<div class="nota" aria-hidden="true">${acertos}/${t}</div>
    <h2 class="pergunta" tabindex="-1">${fala}</h2>
    ${erros.length ? `<ul class="revisao" aria-label="Para rever">${erros.map(q => `<li>${q.v ? `“${q.v.replace('___', `<b>${q.r}</b>`)}” (${q.m})` : `${q.p} <b>${q.o[0]}</b>`}</li>`).join('')}</ul>` : ''}
    <div class="acoes"><button type="button" class="botao" id="denovo">Jogar de novo</button><button type="button" class="botao claro" id="trocar">Trocar de quiz</button><button type="button" class="botao claro" id="mandar">Desafiar alguém</button></div>`;
  palco.querySelector('h2').setAttribute('aria-label', `${acertos} de ${t}. ${fala}`);
  $('#denovo').addEventListener('click', () => comecar(modo));
  $('#trocar').addEventListener('click', () => { inicio(); palco.querySelector('h2').focus(); });
  $('#mandar').addEventListener('click', async e => {
    const b = e.currentTarget, url = location.href.split('#')[0] + '#quiz', text = `Acertei ${acertos} de ${t} no quiz do Cazuza. E você?`;
    try {
      if (navigator.share) await navigator.share({text, url});
      else { await navigator.clipboard.writeText(text + ' ' + url); b.textContent = 'Desafio copiado'; }
    } catch (x) { if (x.name !== 'AbortError') b.textContent = 'Não deu para copiar'; }
  });
  palco.scrollIntoView({block: 'start'}); palco.querySelector('h2').focus({preventScroll: true});
}
inicio();
