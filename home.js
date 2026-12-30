(() => {
  'use strict'
  const one = selector => document.querySelector(selector)
  const all = selector => [...document.querySelectorAll(selector)]
  const scene = one('.scene')
  const root = document.documentElement
  const labelScene = () => {
    const dark = root.dataset.scene === 'night'
    scene.title = dark ? '切换到白天' : '切换到夜景'
    scene.setAttribute('aria-label', scene.title)
    one('meta[name="theme-color"]').content = dark ? '#101524' : '#f8fbff'
  }
  labelScene()
  scene.addEventListener('click', () => {
    root.dataset.scene = root.dataset.scene === 'night' ? 'day' : 'night'
    labelScene()
    try { localStorage.setItem('bms-scene', root.dataset.scene) } catch {}
  })
  const nav = one('#nav')
  const toggle = one('.nav-toggle')
  function menu(open) {
    nav.classList.toggle('visible', open)
    toggle.setAttribute('aria-expanded', String(open))
    toggle.setAttribute('aria-label', open ? '关闭导航' : '打开导航')
  }
  toggle.addEventListener('click', () => menu(!nav.classList.contains('visible')))
  document.addEventListener('click', event => {
    if (!toggle.contains(event.target)) menu(false)
  })
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && nav.classList.contains('visible')) {
      menu(false)
      toggle.focus()
    }
  })
  one('.mast').addEventListener('focusout', event => {
    if (!event.currentTarget.contains(event.relatedTarget)) menu(false)
  })
  function followLocation() {
    const hash = location.hash
    if (hash === '#upgrade') one('#upgrade').open = true
    const section = ['#alpha','#stable'].includes(hash) ? '#download'
      : hash === '#upgrade' ? '#changelog' : hash === '#capabilities' ? '#features' : hash
    for (const link of nav.querySelectorAll('a')) {
      if (section && link.hash === section) link.setAttribute('aria-current', 'location')
      else link.removeAttribute('aria-current')
    }
  }
  addEventListener('hashchange', followLocation)
  one('a[href="#upgrade"]').addEventListener('click', () => { one('#upgrade').open = true })
  followLocation()

  const tabs = all('[role=tab]')
  const wrap = (n, length) => (n + length) % length
  let tabIndex = 0
  function showTab(index, focus) {
    tabIndex = wrap(index, tabs.length)
    tabs.forEach((tab, i) => {
      tab.tabIndex = i === tabIndex ? 0 : -1
      tab.setAttribute('aria-selected', String(i === tabIndex))
      document.getElementById(tab.getAttribute('aria-controls')).hidden = i !== tabIndex
    })
    if (focus) tabs[tabIndex].focus()
  }
  tabs.forEach((tab, i) => tab.addEventListener('click', () => showTab(i, false)))
  one('.tabs').addEventListener('keydown', event => {
    const targets = { ArrowRight: tabIndex + 1, ArrowLeft: tabIndex - 1, End: tabs.length - 1, Home: 0 }
    if (!Object.hasOwn(targets, event.key)) return
    event.preventDefault()
    showTab(targets[event.key], true)
  })
  for (const button of all('[data-move]')) {
    button.addEventListener('click', () => showTab(tabIndex + Number(button.dataset.move)))
  }

  const dialog = one('dialog')
  const photos = all('[data-photo]')
  let current = 0
  function show(index) {
    current = wrap(index, photos.length)
    const link = photos[current]
    const { alt } = link.querySelector('img')
    one('#large').alt = alt
    one('#large').src = link.href
    one('#full').href = link.href
    one('#photo-name').textContent = alt
    one('#photo-count').textContent = (current + 1) + ' / ' + photos.length
  }
  photos.forEach((link, index) => link.addEventListener('click', event => {
    if (!dialog.showModal || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    show(index)
    dialog.showModal()
  }))
  one('[data-close]').addEventListener('click', () => dialog.close())
  dialog.addEventListener('click', event => {
    if (event.target === dialog || event.target === one('.viewer')) dialog.close()
  })
  dialog.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault()
      show(current + (event.key === 'ArrowLeft' ? -1 : 1))
    }
  })
  for (const button of all('[data-swipe]')) {
    button.addEventListener('click', () => show(current + Number(button.dataset.swipe)))
  }
  let start
  dialog.addEventListener('touchstart', event => {
    start = event.touches.length === 1 ? event.touches[0] : null
  }, {passive:true})
  dialog.addEventListener('touchend', event => {
    if (!start || event.touches.length > 0) return
    const end = event.changedTouches[0]
    const dx = end.clientX - start.clientX
    if (Math.abs(dx) > 54 && Math.abs(dx) > 2 * Math.abs(end.clientY - start.clientY)) show(current + (dx < 0 ? 1 : -1))
    start = null
  })

  let timeout
  const status = one('.status')
  for (const button of all('[data-hash]')) {
    button.addEventListener('click', async () => {
      clearTimeout(timeout)
      try {
        await navigator.clipboard.writeText(button.dataset.hash)
        status.textContent = '已复制 SHA-256 校验值'
      } catch {
        const range = document.createRange()
        range.selectNodeContents(button.previousElementSibling)
        const selection = window.getSelection()
        selection.removeAllRanges()
        selection.addRange(range)
        status.textContent = '已选中校验值，请手动复制'
      }
      timeout = setTimeout(() => { status.textContent = '' }, 2400)
    })
  }
})()
