const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const dataBR = d => new Date(d + 'T12:00:00').toLocaleDateString('pt-BR', { day: 'numeric', month: 'long', year: 'numeric' });
function layout(ativo) {
  document.body.insertAdjacentHTML('afterbegin',
    `<header class="topo"><div class="wrap"><a class="logo" href="/"><i></i>Luneta</a>
     <nav><a href="/" class="${ativo === 'home' ? 'on' : ''}">Publicações</a><a href="/novo.html" class="${ativo === 'novo' ? 'on' : ''}">Escrever</a></nav></div></header>`);
  document.body.insertAdjacentHTML('beforeend',
    `<footer><div class="wrap">Luneta · astronomia para quem tem céu e pouco equipamento · © 2026</div></footer>`);
}
