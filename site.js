(function () {
  const tabs = Array.from(document.querySelectorAll('[data-panel]'));
  const panels = Array.from(document.querySelectorAll('[data-panel-content]'));

  function openPanel(name, shouldScroll) {
    if (!panels.some((panel) => panel.dataset.panelContent === name)) return;
    panels.forEach((panel) => {
      const active = panel.dataset.panelContent === name;
      panel.classList.toggle('active', active);
      panel.hidden = !active;
    });
    tabs.forEach((tab) => {
      const active = tab.dataset.panel === name;
      tab.classList.toggle('active', active);
      if (tab.getAttribute('role') === 'tab') tab.setAttribute('aria-selected', String(active));
    });
    history.replaceState(null, '', '#' + name);
    if (shouldScroll) document.getElementById('experiencia').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  document.querySelectorAll('[data-open-panel]').forEach((control) => {
    control.addEventListener('click', (event) => {
      event.preventDefault();
      openPanel(control.dataset.openPanel, true);
    });
  });

  document.querySelectorAll('.section-tab').forEach((tab) => {
    tab.addEventListener('click', () => openPanel(tab.dataset.panel, false));
  });

  const requested = location.hash.replace('#', '');
  openPanel(panels.some((panel) => panel.dataset.panelContent === requested) ? requested : 'funciones', false);

  const screenshotDialog = document.getElementById('screenshot-dialog');
  const screenshotImage = document.getElementById('screenshot-full');
  const screenshotTitle = document.getElementById('screenshot-title');
  const screenshotCopy = document.getElementById('screenshot-copy');

  document.querySelectorAll('[data-screenshot]').forEach((card) => {
    card.addEventListener('click', () => {
      screenshotImage.src = card.dataset.screenshot;
      screenshotImage.alt = `Vista ampliada de ${card.dataset.title} en Tablero Académico`;
      screenshotTitle.textContent = card.dataset.title;
      screenshotCopy.textContent = card.dataset.copy;
      screenshotDialog.showModal();
    });
  });

  screenshotDialog.querySelector('.dialog-close').addEventListener('click', () => screenshotDialog.close());
  screenshotDialog.addEventListener('click', (event) => {
    if (event.target === screenshotDialog) screenshotDialog.close();
  });

  const form = document.getElementById('feedback-form');
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const rating = data.get('rating');
    const name = String(data.get('name') || '').trim() || 'Anónimo/a';
    const comment = String(data.get('comment') || '').trim();
    const permission = data.get('publishPermission') ? 'Sí, de forma anónima' : 'No';
    const subject = `Valoración de Tablero Académico: ${rating}/5`;
    const body = [`Puntuación: ${rating}/5`, `Nombre o apodo: ${name}`, '', 'Comentario:', comment, '', `Permiso para publicar de forma anónima: ${permission}`].join('\n');
    document.getElementById('feedback-status').textContent = 'Se abrirá tu aplicación de correo para que revises y envíes el mensaje.';
    window.location.href = `mailto:tableroacademico@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
})();
