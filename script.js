const menu = document.querySelector('.menu');
const nav = document.querySelector('#navlinks');
menu.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menu.setAttribute('aria-expanded', String(open));
});
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  nav.classList.remove('open'); menu.setAttribute('aria-expanded', 'false');
}));
document.querySelector('#year').textContent = new Date().getFullYear();

async function loadRepositories() {
  const target = document.querySelector('#repo-grid');
  try {
    const response = await fetch('https://api.github.com/users/KrishnaKapoor29/repos?sort=updated&per_page=100');
    if (!response.ok) throw new Error(`GitHub API returned ${response.status}`);
    const repos = await response.json();
    const visible = repos.filter(repo => !repo.fork).sort((a,b) => new Date(b.updated_at)-new Date(a.updated_at)).slice(0,6);
    if (!visible.length) {
      target.innerHTML = '<div class="loading">No public original repositories are currently available.</div>';
      return;
    }
    target.innerHTML = visible.map(repo => `
      <article class="repo">
        <h3><a href="${repo.html_url}" target="_blank" rel="noopener noreferrer">${escapeHTML(repo.name)} ↗</a></h3>
        <p>${escapeHTML(repo.description || 'No public description provided.')}</p>
        <div class="repo-meta"><span>${escapeHTML(repo.language || 'Language n/a')}</span><span>★ ${repo.stargazers_count}</span><span>⑂ ${repo.forks_count}</span></div>
      </article>`).join('');
  } catch (error) {
    target.innerHTML = '<div class="loading">Repository data is temporarily unavailable. <a href="https://github.com/KrishnaKapoor29?tab=repositories">Browse repositories directly ↗</a></div>';
  }
}
function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}
loadRepositories();
