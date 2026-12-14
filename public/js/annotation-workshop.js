document.querySelectorAll('[data-workshop]').forEach(workshop => {
  const tabs = [...workshop.querySelectorAll('[data-workshop-tab]')];
  function select(tab, focus = false) {
    tabs.forEach(item => {
      const active = item === tab;
      item.setAttribute('aria-selected', String(active));
      item.tabIndex = active ? 0 : -1;
      workshop.querySelector('#' + item.getAttribute('aria-controls')).hidden = !active;
    });
    if (focus) tab.focus();
  }
  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => select(tab));
    tab.addEventListener('keydown', event => {
      let next;
      if (event.key === 'ArrowRight') next = (index + 1) % tabs.length;
      if (event.key === 'ArrowLeft') next = (index + tabs.length - 1) % tabs.length;
      if (event.key === 'Home') next = 0;
      if (event.key === 'End') next = tabs.length - 1;
      if (next !== undefined) { event.preventDefault(); select(tabs[next], true); }
    });
  });
  const segments = [...workshop.querySelectorAll('[data-segment]')];
  segments.forEach((segment, index) => segment.addEventListener('click', () => {
    segments.forEach(item => item.setAttribute('aria-pressed', String(item === segment)));
    workshop.querySelectorAll('.waveform i').forEach((bar, i, bars) => {
      bar.classList.toggle('wave-selected', Math.floor(i / (bars.length / segments.length)) === index);
    });
  }));
  segments[0]?.click();
});
