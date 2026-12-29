const projects = [
  {
    id: 'haidian', type: 'mobile',
    name: ['海淀云上爱教', 'Explore Haidian'],
    tags: ['微信小程序 · 文化导览', 'WeChat Mini Program · City guide'],
    screens: [
      ['导览首页', 'Welcome'], ['场馆地图', 'Map'], ['场馆列表', 'Venues'],
      ['行走的思政课', 'Learning trails'], ['研学路线', 'Itinerary'], ['AI 伴你游', 'AI guide'],
      ['听见海淀', 'Audio tour'], ['我的徽章', 'Badges']
    ]
  },
  {
    id: 'walk', type: 'mobile',
    name: ['万人亿步', '100 Million Steps'],
    tags: ['微信小程序 · 运动健步', 'WeChat Mini Program · Walking'],
    screens: [['健步首页', 'Home'], ['活动总步数', 'Collective steps'], ['每周统计', 'Weekly activity']]
  },
  {
    id: 'shop', type: 'mobile',
    name: ['华北利星行商城', 'Lei Shing Hong Store'],
    tags: ['移动 Web · 工程机械配件', 'Mobile web · Machinery parts'],
    screens: [
      ['商城首页', 'Storefront'], ['配件分类', 'Categories'], ['搜索结果', 'Search'],
      ['零件详情与库存', 'Details and stock'], ['视频发现', 'Videos']
    ]
  },
  {
    id: 'admin', type: 'desktop',
    name: ['Vue3 Admin', 'Vue3 Admin'],
    tags: ['Web 应用 · 数据管理', 'Web app · Analytics'],
    screens: [['数据看板', 'Dashboard'], ['登录页', 'Sign in'], ['布局设置', 'Appearance'], ['英文导航', 'English navigation']]
  },
  {
    id: 'link', type: 'desktop',
    name: ['P2P Audio Link', 'P2P Audio Link'],
    tags: ['桌面应用 · 语音与屏幕共享', 'Desktop app · Voice and screen sharing'],
    screens: [['远程协助请求', 'Screen sharing request']]
  }
]

const root = document.documentElement
const language = document.querySelector('#language')
const theme = document.querySelector('#theme')
const cat = document.querySelector('#cat')
const grid = document.querySelector('#projects')
const filters = document.querySelectorAll('.filters button')
const nav = document.querySelectorAll('nav a')
const header = document.querySelector('header')
const sections = document.querySelectorAll('main section[id]')
const sky = document.querySelector('#sky')
const notes = document.querySelectorAll('.note button')
const samples = document.querySelectorAll('.comparison button')
const spells = document.querySelectorAll('.spells button')
const fusion = document.querySelector('#fusion')
const dialog = document.querySelector('dialog')
const stage = dialog.querySelector('.stage')
const shot = dialog.querySelector('#shot')
const zoom = dialog.querySelector('#zoom')
const closeButton = dialog.querySelector('#close')
const prev = dialog.querySelector('#prev')
const next = dialog.querySelector('#next')
let en = localStorage.getItem('language') === 'en'
let project, slide

function renderProjects() {
  const filter = document.querySelector('.filters [aria-pressed=true]').dataset.filter
  grid.innerHTML = projects.map(({ id, type, name, tags, screens }, index) => `
    <button class="project ${type} ${id}" data-index="${index}" aria-haspopup="dialog"
      ${filter !== 'all' && filter !== type ? 'hidden' : ''}>
      <span class="cover">
        <img src="assets/covers/${id}-1.webp" alt="" loading="lazy">
        ${type === 'mobile' ? `<img src="assets/covers/${id}-2.webp" alt="" loading="lazy">` : ''}
      </span>
      <span class="project-name">${name[+en]}
        <span class="count">
          <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5.5" y="3" width="16" height="15" rx="2.5"/><circle cx="11" cy="8" r="1.3"/><path d="M6 16l4-4 2 2 4-4 5 5M2 7v11a3.5 3.5 0 0 0 3.5 3.5H17"/></svg>
          ${screens.length}<span class="sr-only">${en ? ' screenshots' : ' 张截图'}</span>
        </span>
      </span>
      <span class="tags">${tags[+en]}</span>
    </button>
  `).join('')
}

for (const button of filters) {
  button.onclick = () => {
    for (const option of filters) option.setAttribute('aria-pressed', option === button)
    renderProjects()
  }
}

function setTheme(dark) {
  root.dataset.theme = dark ? 'dark' : 'light'
  document.querySelector('.studio img').src = dark ? 'assets/night.webp' : 'assets/studio.webp'
  document.querySelector('#about img').src = dark ? 'assets/cat-night.webp' : 'assets/cat.webp'
  theme.querySelector('use').setAttribute('href', dark ? '#sun' : '#moon')
  theme.ariaLabel = dark ? (en ? 'Light mode' : '切换到浅色模式') : (en ? 'Dark mode' : '切换到深色模式')
  sky.ariaLabel = sky.title = dark ? (en ? 'Daytime' : '切换到白天') : (en ? 'Nighttime' : '切换到夜晚')
}

sky.onclick = theme.onclick = event => {
  const change = () => {
    setTheme(root.dataset.theme !== 'dark')
    localStorage.setItem('theme', root.dataset.theme)
  }
  if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) return change()
  const { x, y, width, height } = event.currentTarget.getBoundingClientRect()
  root.style.setProperty('--switch-origin', `${x + width / 2}px ${y + height / 2}px`)
  document.startViewTransition(() => {
    change()
    return document.querySelector('.studio img').decode()
  })
}

function selectNote(selected) {
  for (const button of notes) {
    button.setAttribute('aria-expanded', button === selected)
    button.setAttribute('aria-disabled', button === selected)
    document.getElementById(button.getAttribute('aria-controls')).hidden = button !== selected
  }
  const entry = projects[selected.dataset.index]
  selected.dataset.pair.split(',').forEach((number, index) => {
    const button = samples[index]
    button.querySelector('img').src = `assets/covers/${entry.id}-${number}.webp`
    button.querySelector('span').textContent = entry.screens[number - 1][+en]
    button.onclick = () => openGallery(entry, number - 1)
  })
}

for (const button of notes) {
  button.onclick = () => {
    if (button.getAttribute('aria-expanded') === 'false') selectNote(button)
  }
}

function describeSpell(kind) {
  const storm = kind === 'storm'
  fusion.textContent = storm
    ? (en ? 'Fireball + Tornado → Firestorm' : '火球术 + 龙卷风 → 烈焰风暴')
    : (en ? 'Fireball + Rolling Log → Flame Chariot' : '火球术 + 滚木 → 烈焰战车')
}

for (const button of spells) {
  button.onclick = () => {
    for (const option of spells) option.setAttribute('aria-pressed', option === button)
    describeSpell(button.dataset.spell)
    castSpell(button.dataset.spell)
  }
}

function renderLanguage() {
  root.lang = en ? 'en' : 'zh-CN'
  document.title = en ? 'Zhang Yang — Developer' : '张炀 · Zhang Yang — 个人主页'
  for (const node of document.querySelectorAll('[data-en]')) {
    node.dataset.zh ??= node.textContent
    node.textContent = en ? node.dataset.en : node.dataset.zh
  }
  language.textContent = en ? '中' : 'EN'
  language.ariaLabel = en ? '切换到中文' : 'Switch to English'
  cat.ariaLabel = en ? 'Pet the cat' : '摸摸橘猫'
  document.querySelector('.filters').ariaLabel = en ? 'Project type' : '作品分类'
  prev.ariaLabel = en ? 'Previous image' : '上一张'
  next.ariaLabel = en ? 'Next image' : '下一张'
  closeButton.ariaLabel = en ? 'Close' : '关闭'
  selectNote(document.querySelector('.note [aria-expanded=true]'))
  const activeSpell = document.querySelector('.spells [aria-pressed=true]')
  if (activeSpell) describeSpell(activeSpell.dataset.spell)
  setTheme(localStorage.getItem('theme') === 'dark')
  renderProjects()
}

language.onclick = () => {
  en = !en
  renderLanguage()
  localStorage.setItem('language', root.lang)
}
renderLanguage()

function updateNav() {
  const bottom = window.scrollY + innerHeight >= root.scrollHeight - 2
  let active = '#home'
  for (const section of sections) {
    if (section.getBoundingClientRect().top <= Math.max(120, innerHeight * .35)) active = '#' + section.id
  }
  if (bottom) {
    // A tall screen can fit both the game and the entire closing section.
    const target = document.querySelector('main section:target')
    active = target && target.getBoundingClientRect().top >= header.offsetHeight - 3 ? location.hash : '#about'
  }
  header.classList.toggle('scrolled', window.scrollY > 10)
  for (const link of nav) {
    if (link.hash === active && !link.ariaCurrent) link.ariaCurrent = 'location'
    if (link.hash !== active && link.ariaCurrent) link.removeAttribute('aria-current')
  }
}
window.addEventListener('scroll', updateNav)
window.addEventListener('hashchange', updateNav)
window.addEventListener('resize', updateNav)
updateNav()

let meow = 0
cat.onclick = () => {
  const meows = [
    ['喵～', 'Meow!'],
    root.dataset.theme === 'dark' ? ['戳一下月亮！', 'Tap the moon!'] : ['戳一下太阳！', 'Tap the sun!'],
    ['屋顶见！', 'See you on the roof!']
  ]
  const bubble = cat.querySelector('span')
  bubble.textContent = meows[meow][+en]
  meow = (meow + 1) % meows.length
  bubble.getAnimations().forEach(animation => animation.cancel())
  bubble.animate([{ opacity: 0, transform: 'translateY(6px)' }, { opacity: 1, offset: .12 },
    { opacity: 1, offset: .8 }, { opacity: 0, transform: 'translateY(-6px)' }], 1700)
}

function setZoom(state, x = .5, y = .5) {
  stage.classList.toggle('zoomed', state)
  zoom.setAttribute('aria-pressed', state)
  zoom.ariaLabel = state ? (en ? 'Zoom out' : '缩小截图') : (en ? 'Zoom in' : '放大截图')
  if (state) {
    stage.focus({ preventScroll: true })
    stage.scrollTo(shot.offsetLeft + shot.width * x - stage.clientWidth / 2,
      shot.offsetTop + shot.height * y - stage.clientHeight / 2)
  }
}

function showSlide(index) {
  const count = project.screens.length
  slide = (index + count) % count
  const title = project.screens[slide][+en]
  setZoom(false)
  shot.src = `assets/projects/${project.id}-${slide + 1}.${project.id === 'admin' ? 'png' : 'jpg'}`
  shot.alt = project.name[+en] + ' · ' + title
  document.querySelector('#caption').textContent = title
  document.querySelector('#counter').textContent = count > 1 ? ` ${slide + 1} / ${count}` : ''
}

function openGallery(entry, index) {
  project = entry
  document.querySelector('#project-title').textContent = project.name[+en]
  prev.hidden = next.hidden = project.screens.length < 2
  stage.classList.toggle('portrait', project.type === 'mobile')
  showSlide(index)
  dialog.showModal()
  closeButton.focus()
}
grid.onclick = event => {
  const item = event.target.closest('.project')
  if (item) openGallery(projects[item.dataset.index], 0)
}
closeButton.onclick = () => dialog.close()
prev.onclick = () => showSlide(slide - 1)
next.onclick = () => showSlide(slide + 1)
zoom.onclick = () => setZoom(!stage.classList.contains('zoomed'))
stage.onclick = event => {
  if (event.target === stage) return dialog.close()
  setZoom(!stage.classList.contains('zoomed'), event.offsetX / shot.width, event.offsetY / shot.height)
}
dialog.onkeydown = event => {
  if (stage.classList.contains('zoomed') || next.hidden) return
  if (event.key === 'ArrowLeft') prev.click()
  if (event.key === 'ArrowRight') next.click()
}
let touchX
stage.addEventListener('touchstart', event => { touchX = event.touches[0].clientX })
stage.addEventListener('touchend', event => {
  if (stage.classList.contains('zoomed') || next.hidden) return
  const dx = event.changedTouches[0].clientX - touchX
  if (Math.abs(dx) > 50) showSlide(slide + (dx < 0 ? 1 : -1))
})
