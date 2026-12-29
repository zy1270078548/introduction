let spellFrame

function castSpell(kind) {
  const ctx = document.getElementById('spell').getContext('2d')
  const storm = kind === 'storm'
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches
  const start = performance.now()
  const { sin, cos, PI } = Math
  const glow = ctx.createRadialGradient(0, 0, 4, 0, 0, 240)
  glow.addColorStop(0, '#ffb239c0')
  glow.addColorStop(.34, '#ff630038')
  glow.addColorStop(1, '#ff460000')

  function draw(now) {
    const elapsed = (now - start) / 1000
    ctx.clearRect(0, 0, 640, 640)
    if (elapsed >= 2.8) return
    const t = still ? 1 : elapsed
    const power = Math.min(1, elapsed * 4, (2.8 - elapsed) * 2)
    const size = still ? 1 : 1 - (1 - power) ** 3

    ctx.save()
    ctx.translate(320, 320)
    ctx.scale(size, size)
    ctx.globalCompositeOperation = 'lighter'
    ctx.globalAlpha = power
    ctx.fillStyle = glow
    ctx.fillRect(-240, -240, 480, 480)
    ctx.lineCap = 'round'

    // Each stroke follows a rising helix or a curved spoke with a burning rim.
    const spokes = storm ? 2 : 7
    for (let i = 0; i < 98; i++) {
      const seed = i * 2.39996
      const progress = ((i * .719 + i * i * .183) + t * (.6 + .14 * sin(seed))) % 1
      const length = (storm ? .22 : .43) + .17 * cos(seed)
      const phase = i % spokes * 2 * PI / spokes
      ctx.beginPath()
      for (let j = 0; j <= 32; j++) {
        const p = Math.max(0, progress - length * (1 - j / 32))
        const ripple = 8 * sin(32 * p + seed + t * 4) + 4 * sin(55 * p - seed)
        if (storm) {
          const radius = 21 + 190 * p ** 1.7 + 13 * sin(seed) + ripple
          const angle = 12 * p - t * 4 + phase + cos(seed) * .19
          ctx.lineTo(radius * cos(angle) + 31 * sin(6 * p + t * 3),
            186 - 362 * p + .18 * radius * sin(angle) + 12 * cos(seed))
        } else {
          const radius = (i % 3 ? 18 + 205 * p : 171 + 31 * p) + 10 * sin(seed) + ripple
          const angle = t * 2.7 + phase - (i % 3 ? p ** 2 * .94 : 3 * p) + .16 * cos(seed)
          ctx.lineTo(radius * cos(angle), radius * sin(angle))
        }
      }
      ctx.globalAlpha = power * sin(PI * progress)
      ctx.lineWidth = 11 + 4 * cos(seed)
      ctx.strokeStyle = '#ff530021'
      ctx.stroke()
      ctx.lineWidth = 2.7 + 1.8 * sin(seed)
      ctx.strokeStyle = i % 4 ? '#ff6500c7' : '#ffdc83'
      ctx.stroke()
    }

    for (let i = 0; i < 130; i++) {
      const angle = i * 2.4 + t * .7
      const p = (i * .74186 + t * (.55 + .2 * sin(i))) % 1
      const x = cos(angle) * (storm ? 80 + p * 185 : 145 + p * 140)
      const y = storm ? 220 - 460 * p : sin(angle) * (145 + p * 140)
      ctx.globalAlpha = power * sin(p * PI)
      ctx.strokeStyle = i % 3 ? '#ff8a20' : '#fff4be'
      ctx.lineWidth = 1.2 + i % 3
      ctx.beginPath()
      ctx.moveTo(x, y)
      ctx.lineTo(x + 8 * cos(angle) - 6 * sin(angle), y + (storm ? -11 : 8 * sin(angle) + 6 * cos(angle)))
      ctx.stroke()
    }
    ctx.restore()
    spellFrame = requestAnimationFrame(draw)
  }

  cancelAnimationFrame(spellFrame)
  spellFrame = requestAnimationFrame(draw)
}
