
  // Les apparitions. Un observateur plutôt qu'un écouteur de défilement : le navigateur décide
  // quand regarder, au lieu qu'on le lui demande à chaque pixel.
  const observateur = new IntersectionObserver((entrees) => {
    for (const e of entrees) {
      if (!e.isIntersecting) continue
      e.target.classList.add('vu')
      observateur.unobserve(e.target)  // une fois posé, un élément ne bouge plus
    }
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' })

  // Décalées de proche en proche : quatre cartes qui apparaissent ensemble font un clignotement,
  // les mêmes échelonnées font un mouvement.
  document.querySelectorAll('.anim').forEach((el, i) => {
    el.style.transitionDelay = (i % 6) * 70 + 'ms'
    observateur.observe(el)
  })

  // La barre ne se souligne qu'une fois qu'on a quitté le haut de la page.
  const barre = document.getElementById('barre')
  const suivre = () => barre.classList.toggle('pose', window.scrollY > 8)
  suivre()
  addEventListener('scroll', suivre, { passive: true })
