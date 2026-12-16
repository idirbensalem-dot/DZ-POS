// Page web de DZ-POS : deux améliorations, la page est complète sans elles.
;(() => {
  // 1. Grand écran : les fonctionnalités deviennent un menu, comme celui du logiciel ; l'écran
  //    correspondant s'affiche à côté. Sur téléphone, tout reste à la suite.
  const list = document.querySelector('.features')
  const items = [...list.querySelectorAll('.feature')]
  const wide = window.matchMedia('(min-width: 60rem)')
  const open = (chosen) => {
    for (const item of items) {
      const active = item === chosen
      item.classList.toggle('open', active)
      item.querySelector('button')?.setAttribute('aria-expanded', String(active))
    }
  }
  const layout = () => {
    list.classList.toggle('menu', wide.matches)
    for (const item of items) {
      const title = item.querySelector('h3')
      const button = title.querySelector('button')
      if (wide.matches && !button) {
        const made = document.createElement('button')
        made.type = 'button'
        made.setAttribute('aria-controls', item.querySelector('ul').id)
        made.append(...title.childNodes)
        made.addEventListener('click', () => open(item))
        title.append(made)
      } else if (!wide.matches && button) {
        title.replaceChildren(...button.childNodes)
      }
    }
    if (wide.matches) open(items.find((item) => item.classList.contains('open')) ?? items[0])
  }
  layout()
  wide.addEventListener('change', layout)

  // 2. Le ticket sort de l'imprimante la première fois qu'il apparaît à l'écran.
  const printer = document.querySelector('.printer')
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (!still && 'IntersectionObserver' in window) {
    printer.classList.add('ready')
    const watch = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return
        watch.disconnect()
        printer.classList.add('print')
      },
      { rootMargin: '0px 0px -25% 0px' }
    )
    watch.observe(printer)
  }
})()
