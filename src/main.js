import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// ============================================
// PRELOADER — Sirnik style: counter + slice reveal
// ============================================
function runPreloader() {
  return new Promise((resolve) => {
    const slices = document.querySelectorAll('.preloader-slice')
    const logo = document.getElementById('preLogo')
    const word = document.getElementById('preWord')

    // 0ms — Logo snaps in
    gsap.to(logo, {
      opacity: 1,
      scale: 1,
      duration: 0.6,
      delay: 0.2,
      ease: 'back.out(1.7)',
    })

    // 500ms — Word fades in
    gsap.to(word, {
      opacity: 1,
      y: 0,
      duration: 0.5,
      delay: 0.6,
      ease: 'power3.out',
    })

    // 1800ms — Everything fades, slices reveal
    setTimeout(() => {
      gsap.to([logo, word], { opacity: 0, duration: 0.25 })

      gsap.to(slices, {
        yPercent: -120,
        duration: 0.8,
        stagger: 0.06,
        ease: 'power4.inOut',
        onComplete: () => {
          document.getElementById('preloader').style.display = 'none'
          resolve()
        },
      })
    }, 1800)
  })
}

// ============================================
// LENIS SMOOTH SCROLL
// ============================================
const lenis = new Lenis({
  duration: 1.2,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  smoothWheel: true,
})

lenis.on('scroll', ScrollTrigger.update)
gsap.ticker.add((time) => lenis.raf(time * 1000))
gsap.ticker.lagSmoothing(0)

// Anchor scroll
document.querySelectorAll('a[href^="#"]').forEach((a) => {
  a.addEventListener('click', (e) => {
    e.preventDefault()
    const t = document.querySelector(a.getAttribute('href'))
    if (t) lenis.scrollTo(t, { offset: -80 })
  })
})

// ============================================
// CURSOR
// ============================================
const cursorDot = document.getElementById('cursorDot')

if (window.matchMedia('(pointer: fine)').matches) {
  let mx = 0, my = 0, cx = 0, cy = 0

  document.addEventListener('mousemove', (e) => {
    mx = e.clientX
    my = e.clientY
  })

  function moveCursor() {
    cx += (mx - cx) * 0.18
    cy += (my - cy) * 0.18
    cursorDot.style.transform = `translate(${cx - 5}px, ${cy - 5}px)`
    requestAnimationFrame(moveCursor)
  }
  moveCursor()

  // Hover grow
  const hoverEls = document.querySelectorAll('a, button, .phil-item, .works-name, .svc-card-link, .team-stat, .form-submit, .contact-btn')
  hoverEls.forEach((el) => {
    el.addEventListener('mouseenter', () => cursorDot.classList.add('hovering'))
    el.addEventListener('mouseleave', () => cursorDot.classList.remove('hovering'))
  })
} else {
  cursorDot.style.display = 'none'
}

// ============================================
// SPLIT LINES — wraps each text line in overflow:hidden spans
// ============================================
function splitLines(el) {
  const text = el.textContent.trim()
  const words = text.split(/\s+/)

  // Temporarily set content to measure line breaks
  el.innerHTML = words.map((w) => `<span class="word-measure">${w}</span>`).join(' ')

  const lineGroups = []
  let currentLine = []
  let currentTop = null

  el.querySelectorAll('.word-measure').forEach((span) => {
    const top = span.getBoundingClientRect().top
    if (currentTop === null) currentTop = top
    if (Math.abs(top - currentTop) > 2) {
      lineGroups.push(currentLine.join(' '))
      currentLine = []
      currentTop = top
    }
    currentLine.push(span.textContent)
  })
  if (currentLine.length) lineGroups.push(currentLine.join(' '))

  // Rebuild with line wrappers
  el.innerHTML = lineGroups
    .map((line) => `<span class="line"><span class="line-inner">${line}</span></span>`)
    .join('')
}

// Apply to all split-line elements
document.querySelectorAll('[data-split-lines]').forEach(splitLines)

// ============================================
// WORD-BY-WORD REVEAL (About section — Sirnik style)
// ============================================
document.querySelectorAll('[data-word-reveal]').forEach((el) => {
  const text = el.textContent.trim()
  const words = text.split(/\s+/)
  el.innerHTML = words.map((w) => `<span class="word">${w}</span>`).join(' ')
})

// ============================================
// SCRAMBLE EFFECT
// ============================================
const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'

function scrambleText(el, finalText, duration = 800) {
  const len = finalText.length
  let start = null

  function step(ts) {
    if (!start) start = ts
    const progress = Math.min((ts - start) / duration, 1)
    let result = ''
    for (let i = 0; i < len; i++) {
      if (finalText[i] === ' ') { result += ' '; continue }
      result += i < len * progress ? finalText[i] : CHARS[Math.floor(Math.random() * CHARS.length)]
    }
    el.textContent = result
    if (progress < 1) requestAnimationFrame(step)
  }
  requestAnimationFrame(step)
}

// ============================================
// WORKS — Project showcase with hover switching
// ============================================
const projectData = [
  {
    overview: 'AI-powered analysis of open-ended survey responses. We built the classification engine, dashboard, and reporting layer — achieving 91% accuracy across diverse datasets.',
    tags: 'Machine Learning\nData Analytics',
    industry: 'Artificial Intelligence\nSaaS',
    client: 'Survey Insights Engine',
    year: '2024',
  },
  {
    overview: 'Real-time AI analysis of sales conversations, extracting key insights and coaching opportunities. Processing 200+ calls per week with automated scoring and feedback loops.',
    tags: 'Voice AI\nNLP',
    industry: 'Sales Technology\nSaaS',
    client: 'Sales Call Analyzer',
    year: '2024',
  },
  {
    overview: 'Scalable examination platform with AI-generated question banks and adaptive difficulty. Serving educational institutions with 1000+ questions generated monthly.',
    tags: 'Web Platform\nAI Generation',
    industry: 'Education\nEdTech',
    client: 'MCQ Platform',
    year: '2025',
  },
  {
    overview: 'Automated brand asset creation pipeline — logos, social media kits, and marketing materials at scale. Over 3000 assets generated for clients across industries.',
    tags: 'Generative AI\nDesign Automation',
    industry: 'Marketing\nDesign',
    client: 'Brand Asset Generator',
    year: '2025',
  },
]

function setupWorks() {
  const names = document.querySelectorAll('[data-project-index]')
  const images = document.querySelectorAll('[data-project-img]')
  const overviewEl = document.getElementById('worksOverview')
  const tagsEl = document.getElementById('worksTags')
  const industryEl = document.getElementById('worksIndustry')
  const clientEl = document.getElementById('worksClient')
  const yearEl = document.getElementById('worksYearDisplay')

  function activateProject(index) {
    const data = projectData[index]
    if (!data) return

    // Update active name
    names.forEach((n) => n.classList.remove('active'))
    names[index].classList.add('active')

    // Update image
    images.forEach((img) => img.classList.remove('active'))
    images[index].classList.add('active')

    // Update info
    overviewEl.textContent = data.overview
    tagsEl.innerHTML = data.tags.replace(/\n/g, '<br/>')
    industryEl.innerHTML = data.industry.replace(/\n/g, '<br/>')
    clientEl.textContent = data.client
    yearEl.textContent = data.year
  }

  // Hover/click still works
  names.forEach((name) => {
    name.addEventListener('mouseenter', () => {
      activateProject(parseInt(name.dataset.projectIndex))
    })
    name.addEventListener('click', () => {
      activateProject(parseInt(name.dataset.projectIndex))
    })
  })

  // Pin the section and switch projects on scroll
  const numProjects = projectData.length

  ScrollTrigger.create({
    trigger: '.works',
    start: 'top top',
    end: `+=${numProjects * 100}%`,
    pin: '.works-pin-wrap',
    pinSpacing: true,
    onUpdate: (self) => {
      const index = Math.min(
        Math.floor(self.progress * numProjects),
        numProjects - 1
      )
      activateProject(index)
    },
  })
}

// ============================================
// INIT — After preloader
// ============================================
async function init() {
  // Stop scroll during preload
  lenis.stop()
  await runPreloader()
  lenis.start()

  // ===== HERO ENTRANCE — Sirnik staggered reveal =====
  const heroTl = gsap.timeline({ delay: 0.1 })

  // Nav items stagger
  heroTl.fromTo('.nav-logo, .nav-item, .nav-contact-btn',
    { opacity: 0, y: -10 },
    { opacity: 1, y: 0, duration: 0.7, stagger: 0.06, ease: 'power3.out' }
  )

  // Info row — left and right
  heroTl.to('.hero-info-left', {
    opacity: 1,
    duration: 0.8,
    ease: 'power3.out',
  }, '-=0.3')

  heroTl.to('.hero-info-right', {
    opacity: 1,
    duration: 0.8,
    ease: 'power3.out',
  }, '-=0.6')

  // Giant title lines — slide up
  heroTl.to('.hero-giant-title .line-inner', {
    y: 0,
    duration: 0.95,
    stagger: 0.08,
    ease: 'expo.out',
  }, '-=0.5')

  // Bottom row elements
  heroTl.to('.hero-bottom-image, .hero-bottom-center, .hero-bottom-right', {
    opacity: 1,
    duration: 0.7,
    stagger: 0.1,
    ease: 'power3.out',
  }, '-=0.4')

  // Live clock
  function updateClock() {
    const timeEl = document.getElementById('heroTime')
    if (timeEl) {
      const now = new Date().toLocaleTimeString('en-US', {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        hour12: true,
      })
      timeEl.textContent = `(${now})`
    }
  }
  updateClock()
  setInterval(updateClock, 60000)

  // ===== WORD-BY-WORD REVEAL (About) =====
  document.querySelectorAll('[data-word-reveal]').forEach((el) => {
    const words = el.querySelectorAll('.word')
    gsap.to(words, {
      x: 0,
      stagger: 0.02,
      ease: 'expo.out',
      duration: 0.8,
      scrollTrigger: {
        trigger: el,
        start: 'top 80%',
        end: 'bottom 40%',
        scrub: 1,
      },
    })
  })

  // ===== GENERIC REVEALS =====
  gsap.utils.toArray('[data-reveal]').forEach((el) => {
    gsap.to(el, {
      opacity: 1,
      y: 0,
      duration: 1,
      ease: 'expo.out',
      scrollTrigger: { trigger: el, start: 'top 85%' },
    })
  })

  // ===== SPLIT LINE REVEALS (section titles, contact title) =====
  document.querySelectorAll('.section-title .line-inner').forEach((inner) => {
    gsap.to(inner, {
      y: 0,
      duration: 0.95,
      ease: 'expo.out',
      scrollTrigger: {
        trigger: inner.closest('.line'),
        start: 'top 88%',
      },
    })
  })

  // ===== PHILOSOPHY ACCORDION =====
  const philItems = document.querySelectorAll('[data-phil]')

  // Staggered reveal
  gsap.to(philItems, {
    opacity: 1,
    y: 0,
    duration: 0.8,
    stagger: 0.12,
    ease: 'expo.out',
    scrollTrigger: {
      trigger: '.philosophy-accordion',
      start: 'top 80%',
    },
  })

  // Click to expand
  philItems.forEach((item) => {
    item.addEventListener('click', () => {
      philItems.forEach((i) => i.classList.remove('active'))
      item.classList.add('active')
    })
  })

  // Auto-cycle every 3.5s
  let philIndex = 0
  setInterval(() => {
    philIndex = (philIndex + 1) % philItems.length
    philItems.forEach((i) => i.classList.remove('active'))
    philItems[philIndex].classList.add('active')
  }, 3500)

  // ===== STACKING SERVICE CARDS — Sirnik style =====
  const svcCards = gsap.utils.toArray('[data-svc-card]')
  const totalCards = svcCards.length

  // Stack: last card at bottom, first on top
  svcCards.forEach((card, i) => {
    gsap.set(card, { zIndex: totalCards - i })
  })

  // Pin the container
  ScrollTrigger.create({
    trigger: '.services-stack',
    start: 'top top',
    end: `+=${totalCards * 100}%`,
    pin: '.services-stack-inner',
    pinSpacing: true,
  })

  // Position each card below the previous — offset by full viewport height
  // so the dark container background is visible as the gap
  svcCards.forEach((card, i) => {
    if (i > 0) {
      gsap.set(card, { y: '100%' })
    }
  })

  // Each card (except last) slides up + scales down + tilts
  svcCards.forEach((card, i) => {
    if (i === totalCards - 1) return

    const direction = i % 2 === 0 ? 1 : -1
    const nextCard = svcCards[i + 1]

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: '.services-stack',
        start: () => `top+=${i * (100 / totalCards)}% top`,
        end: () => `top+=${(i + 1) * (100 / totalCards)}% top`,
        scrub: 1,
      },
    })

    // Current card slides up, shrinks, tilts
    tl.to(card, {
      y: -(window.innerHeight * 0.85),
      scale: 0.65,
      rotateZ: 3 * direction,
      duration: 1,
      ease: 'none',
    }, 0)

    // Next card slides up from below into view
    tl.to(nextCard, {
      y: '0%',
      duration: 1,
      ease: 'none',
    }, 0)
  })

  // ===== WORKS — must be set up AFTER services pin =====
  // Refresh so works pin calculates position after services pin spacing
  ScrollTrigger.refresh()
  setupWorks()

  // ===== PRACTICES — Rotating wheel + scroll switching =====
  const practiceItems = document.querySelectorAll('.practice-item')
  const wheelIndicator = document.querySelector('.wheel-indicator')
  const totalPractices = practiceItems.length

  // Set first practice as active
  practiceItems[0].classList.add('active')

  // Pin section and drive wheel + practice switching
  ScrollTrigger.create({
    trigger: '.practices-section',
    start: 'top top',
    end: `+=${totalPractices * 100}%`,
    pin: '#practicesPin',
    pinSpacing: true,
    onUpdate: (self) => {
      // Rotate wheel — full 360° over the scroll
      const rotation = self.progress * 360
      if (wheelIndicator) {
        wheelIndicator.style.transform = `rotate(${rotation}deg)`
        wheelIndicator.style.transformOrigin = '150px 150px'
      }

      // Switch practice when indicator reaches each 72° mark
      // Offset by half a segment (36°) so it switches as the hand arrives, not after
      const degPerItem = 360 / totalPractices // 72°
      const currentDeg = (rotation + degPerItem * 0.5) % 360
      const index = Math.min(
        Math.floor(currentDeg / degPerItem),
        totalPractices - 1
      )

      practiceItems.forEach((item, i) => {
        if (i === index) {
          item.classList.add('active')
        } else {
          item.classList.remove('active')
        }
      })
    },
  })

  // ===== TEAM — split line reveals =====
  document.querySelectorAll('.team-big-title .line-inner').forEach((inner) => {
    gsap.to(inner, {
      y: 0,
      duration: 1,
      ease: 'expo.out',
      scrollTrigger: {
        trigger: inner.closest('.line'),
        start: 'top 88%',
      },
    })
  })

  // Team stats — staggered
  gsap.to('.team-stat', {
    opacity: 1,
    y: 0,
    duration: 0.8,
    stagger: 0.15,
    ease: 'expo.out',
    scrollTrigger: {
      trigger: '.team-stats-row',
      start: 'top 80%',
    },
  })

  // ===== CONTACT — Darknode expanding sweep =====
  // Pin the section, sweep cream layer from left to right revealing form
  const contactTl = gsap.timeline({
    scrollTrigger: {
      trigger: '.contact-section',
      start: 'top top',
      end: '+=200%',
      pin: '#contactPin',
      pinSpacing: true,
      scrub: 1,
    },
  })

  // Hold the headline visible (0% → 30%)
  contactTl.to({}, { duration: 0.3 })

  // Sweep: clip-path reveals cream layer from left to right (30% → 90%)
  contactTl.to('#contactExpand', {
    clipPath: 'inset(0 0% 0 0)',
    duration: 0.6,
    ease: 'none',
  })

  // Hold form visible (90% → 100%)
  contactTl.to({}, { duration: 0.1 })

  // Nav goes dark when cream layer is mostly visible
  ScrollTrigger.create({
    trigger: '.contact-section',
    start: 'top 40%',
    end: 'bottom top',
    onEnter: () => document.getElementById('nav').classList.add('nav-dark'),
    onLeave: () => document.getElementById('nav').classList.remove('nav-dark'),
    onEnterBack: () => document.getElementById('nav').classList.add('nav-dark'),
    onLeaveBack: () => document.getElementById('nav').classList.remove('nav-dark'),
  })

  // ===== FOOTER BRAND — split line reveal =====
  document.querySelectorAll('.footer-brand-text .line-inner').forEach((inner) => {
    gsap.to(inner, {
      y: 0,
      duration: 1.2,
      ease: 'expo.out',
      scrollTrigger: {
        trigger: inner.closest('.line'),
        start: 'top 90%',
      },
    })
  })

  // ===== HERO PARALLAX on scroll =====
  gsap.to('.hero-giant-title', {
    y: -80,
    opacity: 0,
    ease: 'none',
    scrollTrigger: {
      trigger: '.hero',
      start: 'top top',
      end: '60% top',
      scrub: 1,
    },
  })

  gsap.to('.hero-info-row, .hero-bottom-row', {
    y: -30,
    opacity: 0,
    ease: 'none',
    scrollTrigger: {
      trigger: '.hero',
      start: 'top top',
      end: '40% top',
      scrub: 1,
    },
  })

  // ===== NAV COLOR SHIFT for cream service cards =====
  ScrollTrigger.create({
    trigger: '.services-stack',
    start: 'top top',
    end: `+=${totalCards * 100}%`,
    onEnter: () => document.getElementById('nav').classList.add('nav-dark'),
    onLeave: () => document.getElementById('nav').classList.remove('nav-dark'),
    onEnterBack: () => document.getElementById('nav').classList.add('nav-dark'),
    onLeaveBack: () => document.getElementById('nav').classList.remove('nav-dark'),
  })

  // ===== CARD MOUSE GLOW =====
  document.querySelectorAll('.phil-item').forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect()
      const x = e.clientX - rect.left
      const y = e.clientY - rect.top
      card.style.background = `radial-gradient(500px circle at ${x}px ${y}px, rgba(139,92,246,0.06), transparent)`
    })
    card.addEventListener('mouseleave', () => { card.style.background = '' })
  })
}

// GO
init()
