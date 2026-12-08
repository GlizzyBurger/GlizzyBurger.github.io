const grid = document.querySelector('#game-grid');
const search = document.querySelector('#search');
const count = document.querySelector('#result-count');
const filters = document.querySelector('#filters');
const year = document.querySelector('#year');
if (year) year.textContent = new Date().getFullYear();

const families = [
  { name: 'Afterglow', type: 'arcade', mode: 'dash', desc: 'A little dash through the dusk.', colors: ['#e6a858','#ae6e55','#402d3c'], icon: '☼' },
  { name: 'Pocket Pairs', type: 'puzzle', mode: 'memory', desc: 'Turn the right cards. Trust your eye.', colors: ['#b2c4a0','#647a69','#34463e'], icon: '✳' },
  { name: 'Golden Hour', type: 'reflex', mode: 'reaction', desc: 'Wait for the light. Then be quick.', colors: ['#e6bd77','#b87942','#62463a'], icon: '◉' },
  { name: 'Last Move', type: 'classic', mode: 'tictactoe', desc: 'A classic, with one more round in it.', colors: ['#c5a5bd','#886582','#47394e'], icon: '⌗' }
];
const adjectives = ['Midnight','Velvet','Little','Electric','Quiet','Sundown','Moonlit','Golden','Slow','Neon','Soft','Lucky','Secret','Sunday','After-hours','Blue','Silver','Dreaming','Pocket','Starlight'];
const nouns = ['Drift','Garden','Orbit','Parade','Daydream','Shortcut','Carousel','Postcard','Detour','Mirage','Arcade','Lantern','Reverie','Rooftop','Hideaway'];
const games = Array.from({ length: 300 }, (_, i) => {
  const family = families[i % families.length];
  return { id: i + 1, title: `${adjectives[Math.floor(i / 15) % adjectives.length]} ${nouns[i % nouns.length]}`, ...family, number: String(i + 1).padStart(3, '0') };
});
let activeFilter = 'all';
function render() {
  const term = (search?.value || '').trim().toLowerCase();
  const shown = games.filter(g => (activeFilter === 'all' || g.type === activeFilter) && (!term || `${g.title} ${g.type} ${g.desc}`.toLowerCase().includes(term)));
  count.textContent = `${String(shown.length).padStart(3, '0')} ${shown.length === 1 ? 'CHALLENGE' : 'CHALLENGES'}`;
  grid.innerHTML = shown.map(g => `<a class="game-card" href="game.html?id=${g.id}" aria-label="Play ${g.title}">
    <div class="card-art" style="--c1:${g.colors[0]};--c2:${g.colors[1]};--c3:${g.colors[2]}"><span class="card-number">NO. ${g.number}</span><span class="card-icon">${g.icon}</span><span class="card-play">PLAY <b>↗</b></span></div>
    <div class="card-info"><div><h3>${g.title}</h3><p>${g.desc}</p></div><span class="tag">${g.type}</span></div></a>`).join('');
}
filters?.addEventListener('click', e => {
  const button = e.target.closest('[data-filter]'); if (!button) return;
  filters.querySelector('.active')?.classList.remove('active'); button.classList.add('active'); activeFilter = button.dataset.filter; render();
});
search?.addEventListener('input', render);
document.addEventListener('keydown', e => { if (e.key === '/' && !['INPUT','TEXTAREA'].includes(document.activeElement.tagName)) { e.preventDefault(); search?.focus(); } });
render();
