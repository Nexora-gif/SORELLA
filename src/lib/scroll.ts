/**
 * Lleva a una sección. El pequeño retraso permite que un panel abierto libere
 * el scroll de la página antes de movernos.
 */
export function goTo(id: string) {
  window.setTimeout(() => {
    const target = document.getElementById(id)
    if (!target) return
    target.scrollIntoView()
    target.focus({ preventScroll: true })
    history.replaceState(null, '', `#${id}`)
  }, 60)
}
