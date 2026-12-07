const projectGrid = document.querySelector('#projects .project-grid');
const projectToolbar = document.querySelector('#projects .project-toolbar');

if (projectGrid && projectToolbar) {
  const cards = projectGrid.querySelectorAll('.project-card');
  const filters = projectToolbar.querySelectorAll('button[data-filter]');

  for (const button of filters) {
    button.addEventListener('click', () => {
      for (const card of cards) {
        card.hidden = !card.matches(button.dataset.filter);
      }

      for (const filter of filters) {
        const active = filter === button;
        filter.classList.toggle('active', active);
        filter.setAttribute('aria-pressed', String(active));
      }
    });
  }

  projectToolbar.hidden = false;
}
