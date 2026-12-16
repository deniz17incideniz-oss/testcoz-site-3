(() => {
  const byId = id => document.getElementById(id);
  const filters = ['level','course','findTool'].map(byId);
  const [level,course,search] = filters;
  const fold = text => text.toLocaleLowerCase('tr').normalize('NFD').replace(/\p{M}/gu,'').replaceAll('ı','i');
  function filter() {
    let total = 0;
    for (const group of document.querySelectorAll('.tool-categories section')) {
      const subject = group.getAttribute('aria-label');
      let visible = 0;
      for (const card of group.querySelectorAll('[data-tool]')) {
        const [first,last] = card.dataset.grades.split('-').map(Number);
        card.hidden = Boolean((course.value && course.value !== subject) ||
          (level.value && (+level.value < first || +level.value > last)) ||
          !fold(card.textContent).includes(fold(search.value.trim())));
        if (!card.hidden) visible++;
      }
      group.hidden = !visible;
      total += visible;
    }
    byId('matches').textContent = total ? total + ' etkinlik' : 'Uygun etkinlik yok. Filtreleri temizleyip tekrar dene.';
  }
  filters.forEach(field => field.addEventListener('input', filter));
  byId('clearTools').addEventListener('click', () => {
    filters.forEach(field => {field.value = '';});
    filter();
    level.focus();
  });
  document.querySelectorAll('[data-tool]').forEach(card => card.addEventListener('click', () => {
    const url = new URL(location.href);
    url.searchParams.set('arac', card.dataset.tool);
    url.hash = '';
    history.replaceState(null, '', url);
    byId('tool-title').tabIndex = -1;
    byId('tool-title').focus({preventScroll:true});
  }));
  filter();
})();