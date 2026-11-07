import { useEffect, useRef, useState } from 'react'
import {
  ArrowDownRight,
  ArrowUpRight,
  Award,
  Briefcase,
  Check,
  ChevronRight,
  Code2,
  Compass,
  Copy,
  Cpu,
  ExternalLink,
  Flame,
  Layers,
  Mail,
  MapPin,
  Menu,
  Radio,
  Rocket,
  Search,
  Shield,
  Sparkles,
  Terminal,
  Volume2,
  VolumeX,
  Workflow,
  X,
  Zap,
} from 'lucide-react'
import {
  categories,
  certificates,
  curiosity,
  journeyMilestones,
  personalInfo,
  projects,
  skillMatrix,
  stats,
  themes,
} from './data/portfolio'

function GitHubIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
    </svg>
  )
}

function LinkedInIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
      <rect x="2" y="9" width="4" height="12"></rect>
      <circle cx="4" cy="4" r="2"></circle>
    </svg>
  )
}

const navSections = [
  { id: 'hero', label: 'Overview' },
  { id: 'manifesto', label: 'Manifesto' },
  { id: 'projects', label: 'Works' },
  { id: 'laboratory', label: 'Laboratory' },
  { id: 'synthesizer', label: 'Vectors' },
  { id: 'chronicle', label: 'Chronicle' },
  { id: 'credentials', label: 'Credentials' },
  { id: 'transmission', label: 'Contact' },
]

export default function App() {
  const [currentTheme, setCurrentTheme] = useState('cyber')
  const [soundEnabled, setSoundEnabled] = useState(false)
  const [activeSection, setActiveSection] = useState('hero')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [scrollProgress, setScrollProgress] = useState(0)
  const [timeString, setTimeString] = useState('')

  // Selected project for the Cinematic Stage
  const [activeProjectId, setActiveProjectId] = useState(projects[0].id)
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCuriosityKey, setSelectedCuriosityKey] = useState('Artificial Intelligence')

  // Copy feedback states
  const [emailCopied, setEmailCopied] = useState(false)
  const [cloneCopied, setCloneCopied] = useState(false)

  // Fullscreen terminal state
  const [terminalOpen, setTerminalOpen] = useState(false)
  const [terminalHistory, setTerminalHistory] = useState([
    { cmd: 'whoami', output: `${personalInfo.name} — ${personalInfo.title} (${personalInfo.institution}).` },
  ])
  const [terminalInput, setTerminalInput] = useState('')

  // Canvas refs
  const particleCanvasRef = useRef(null)
  const oscilloscopeCanvasRef = useRef(null)

  // Audio tone synthesizer using Web Audio API
  const playSoundTone = (freq = 600, duration = 0.05, type = 'sine') => {
    if (!soundEnabled) return
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext
      if (!AudioContext) return
      const ctx = new AudioContext()
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.type = type
      osc.frequency.setValueAtTime(freq, ctx.currentTime)
      gain.gain.setValueAtTime(0.03, ctx.currentTime)
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration)
      osc.connect(gain)
      gain.connect(ctx.destination)
      osc.start()
      osc.stop(ctx.currentTime + duration)
    } catch (e) {
      // AudioContext policy
    }
  }

  // Theme application
  useEffect(() => {
    const t = themes[currentTheme] || themes.cyber
    const root = document.documentElement
    root.style.setProperty('--theme-primary', t.primary)
    root.style.setProperty('--theme-secondary', t.secondary)
    root.style.setProperty('--theme-accent', t.accent)
    root.style.setProperty('--theme-glow', t.glow)
    root.style.setProperty('--theme-bg', t.bg)
  }, [currentTheme])

  const cycleTheme = () => {
    const keys = Object.keys(themes)
    const nextIdx = (keys.indexOf(currentTheme) + 1) % keys.length
    setCurrentTheme(keys[nextIdx])
    playSoundTone(800, 0.08)
  }

  // IST Live Clock
  useEffect(() => {
    const updateTime = () => {
      const now = new Date()
      setTimeString(
        now.toLocaleTimeString('en-US', {
          timeZone: 'Asia/Kolkata',
          hour12: true,
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
        })
      )
    }
    updateTime()
    const timer = setInterval(updateTime, 1000)
    return () => clearInterval(timer)
  }, [])

  // Studio-Grade Precision Magnetic Cursor (Desktop Only)
  useEffect(() => {
    // Only activate custom cursor on non-touch pointer devices
    if (window.matchMedia('(pointer: coarse)').matches) return

    const dot = document.getElementById('customCursorDot')
    const ring = document.getElementById('customCursorRing')
    if (!dot || !ring) return

    let mouseX = -100
    let mouseY = -100
    let ringX = -100
    let ringY = -100
    let dotScale = 1
    let ringScale = 1
    let isHovered = false
    let isPressed = false
    let isInput = false
    let hasMoved = false
    let animId

    document.body.classList.add('cursor-enhanced')

    const onMouseMove = (e) => {
      mouseX = e.clientX
      mouseY = e.clientY

      if (!hasMoved) {
        hasMoved = true
        ringX = mouseX
        ringY = mouseY
        dot.style.opacity = '1'
        ring.style.opacity = '1'
      }
    }

    const onMouseDown = () => {
      isPressed = true
      playSoundTone(800, 0.03)
    }

    const onMouseUp = () => {
      isPressed = false
    }

    const onMouseLeave = () => {
      dot.style.opacity = '0'
      ring.style.opacity = '0'
    }

    const onMouseEnter = () => {
      if (hasMoved) {
        dot.style.opacity = '1'
        ring.style.opacity = '1'
      }
    }

    const handlePointerOver = (e) => {
      const inputTarget = e.target.closest('input, textarea')
      if (inputTarget) {
        isInput = true
        isHovered = false
        ring.classList.add('cursor-text')
        ring.classList.remove('cursor-hover')
        return
      } else {
        isInput = false
        ring.classList.remove('cursor-text')
      }

      const target = e.target.closest('a, button, [role="button"], [role="tab"], .manifesto-trigger-word, .catalog-project-row')
      if (target) {
        isHovered = true
        ring.classList.add('cursor-hover')
      } else {
        isHovered = false
        ring.classList.remove('cursor-hover')
      }
    }

    const render = () => {
      // Fluid lerp damping
      ringX += (mouseX - ringX) * 0.16
      ringY += (mouseY - ringY) * 0.16

      // Dynamic scales
      const baseDotScale = isPressed ? 0.6 : isHovered ? 1.25 : 1
      const baseRingScale = isPressed ? 0.8 : isHovered ? 1.6 : isInput ? 1.1 : 1

      dotScale += (baseDotScale - dotScale) * 0.25
      ringScale += (baseRingScale - ringScale) * 0.2

      dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) scale(${dotScale.toFixed(3)})`
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) scale(${ringScale.toFixed(3)})`

      animId = requestAnimationFrame(render)
    }

    window.addEventListener('mousemove', onMouseMove, { passive: true })
    window.addEventListener('mousedown', onMouseDown)
    window.addEventListener('mouseup', onMouseUp)
    document.addEventListener('mouseleave', onMouseLeave)
    document.addEventListener('mouseenter', onMouseEnter)
    document.addEventListener('mouseover', handlePointerOver)

    animId = requestAnimationFrame(render)

    return () => {
      document.body.classList.remove('cursor-enhanced')
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('mousedown', onMouseDown)
      window.removeEventListener('mouseup', onMouseUp)
      document.removeEventListener('mouseleave', onMouseLeave)
      document.removeEventListener('mouseenter', onMouseEnter)
      document.removeEventListener('mouseover', handlePointerOver)
      cancelAnimationFrame(animId)
    }
  }, [])

  // Magnetic Button Physics
  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return

    const elements = document.querySelectorAll(
      '.magnetic-primary-btn, .magnetic-ghost-btn, .social-pill-icon, .masthead-brand-mark, .cli-launcher-btn, .theme-switch-pill, .sound-toggle-pill'
    )

    const cleanups = []

    elements.forEach((el) => {
      const onMove = (e) => {
        const rect = el.getBoundingClientRect()
        const centerX = rect.left + rect.width / 2
        const centerY = rect.top + rect.height / 2
        const deltaX = (e.clientX - centerX) * 0.28
        const deltaY = (e.clientY - centerY) * 0.28
        el.style.transform = `translate3d(${deltaX.toFixed(1)}px, ${deltaY.toFixed(1)}px, 0)`
      }

      const onLeave = () => {
        el.style.transform = 'translate3d(0, 0, 0)'
      }

      el.addEventListener('mousemove', onMove)
      el.addEventListener('mouseleave', onLeave)

      cleanups.push(() => {
        el.removeEventListener('mousemove', onMove)
        el.removeEventListener('mouseleave', onLeave)
      })
    })

    return () => {
      cleanups.forEach((fn) => fn())
    }
  }, [currentTheme])

  // Scroll Progress & Active Section Observer
  useEffect(() => {
    const onScroll = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight
      if (total > 0) {
        setScrollProgress((window.scrollY / total) * 100)
      }

      const elements = navSections.map((s) => document.getElementById(s.id))
      const pos = window.scrollY + 250

      for (let i = elements.length - 1; i >= 0; i--) {
        const el = elements[i]
        if (el && el.offsetTop <= pos) {
          setActiveSection(navSections[i].id)
          break
        }
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Keyboard shortcut for terminal (Ctrl+K / Cmd+K / Esc)
  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setTerminalOpen((prev) => !prev)
        playSoundTone(700, 0.08)
      } else if (e.key === 'Escape') {
        setTerminalOpen(false)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  // Generative Particle Constellation Canvas
  useEffect(() => {
    const canvas = particleCanvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let animId
    let width = (canvas.width = window.innerWidth)
    let height = (canvas.height = window.innerHeight)

    const onResize = () => {
      width = canvas.width = window.innerWidth
      height = canvas.height = window.innerHeight
    }
    window.addEventListener('resize', onResize)

    let mouse = { x: -1000, y: -1000 }
    const onMouseMove = (e) => {
      mouse.x = e.clientX
      mouse.y = e.clientY
    }
    window.addEventListener('mousemove', onMouseMove, { passive: true })

    const count = Math.min(Math.floor(width / 22), 65)
    const particles = []
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.45,
        vy: (Math.random() - 0.5) * 0.45,
        radius: Math.random() * 1.5 + 0.8,
      })
    }

    const render = () => {
      ctx.clearRect(0, 0, width, height)
      const themeColor = themes[currentTheme]?.primary || '#00F5D4'

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i]
        p.x += p.vx
        p.y += p.vy

        if (p.x < 0) p.x = width
        if (p.x > width) p.x = 0
        if (p.y < 0) p.y = height
        if (p.y > height) p.y = 0

        // Mouse gravity pull
        const dx = mouse.x - p.x
        const dy = mouse.y - p.y
        const dist = Math.sqrt(dx * dx + dy * dy)
        if (dist < 140) {
          const force = (140 - dist) / 140
          p.x += dx * force * 0.025
          p.y += dy * force * 0.025
        }

        // Draw particle dot
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2)
        ctx.fillStyle = themeColor
        ctx.globalAlpha = 0.55
        ctx.fill()

        // Draw connections
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j]
          const dist2 = Math.hypot(p.x - p2.x, p.y - p2.y)
          if (dist2 < 110) {
            ctx.beginPath()
            ctx.moveTo(p.x, p.y)
            ctx.lineTo(p2.x, p2.y)
            ctx.strokeStyle = themeColor
            ctx.globalAlpha = (1 - dist2 / 110) * 0.18
            ctx.stroke()
          }
        }
      }
      ctx.globalAlpha = 1.0
      animId = requestAnimationFrame(render)
    }

    animId = requestAnimationFrame(render)

    return () => {
      window.removeEventListener('resize', onResize)
      window.removeEventListener('mousemove', onMouseMove)
      cancelAnimationFrame(animId)
    }
  }, [currentTheme])

  // Oscilloscope Waveform Canvas for Curiosity Section
  useEffect(() => {
    const canvas = oscilloscopeCanvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let animId
    let step = 0

    const render = () => {
      const w = (canvas.width = canvas.offsetWidth || 300)
      const h = (canvas.height = canvas.offsetHeight || 90)
      ctx.clearRect(0, 0, w, h)

      const activeColor = curiosity[selectedCuriosityKey]?.accent || '#00F5D4'
      ctx.beginPath()
      ctx.strokeStyle = activeColor
      ctx.lineWidth = 2
      ctx.shadowColor = activeColor
      ctx.shadowBlur = 10

      step += 0.05
      const mid = h / 2

      for (let x = 0; x < w; x++) {
        const freqMultiplier =
          selectedCuriosityKey === 'Artificial Intelligence' ? 0.025 :
          selectedCuriosityKey === 'Software Development' ? 0.04 :
          selectedCuriosityKey === 'Automation' ? 0.055 :
          selectedCuriosityKey === 'Data Science' ? 0.018 : 0.035

        const y = mid + Math.sin(x * freqMultiplier + step) * 22 * Math.cos(x * 0.01 + step * 0.5)
        if (x === 0) ctx.moveTo(x, y)
        else ctx.lineTo(x, y)
      }

      ctx.stroke()
      ctx.shadowBlur = 0
      animId = requestAnimationFrame(render)
    }

    animId = requestAnimationFrame(render)
    return () => cancelAnimationFrame(animId)
  }, [selectedCuriosityKey])

  // Copy email
  const copyEmail = () => {
    if (navigator?.clipboard?.writeText) {
      navigator.clipboard.writeText(personalInfo.email)
      setEmailCopied(true)
      playSoundTone(900, 0.08)
      setTimeout(() => setEmailCopied(false), 2400)
    }
  }

  // Copy git clone
  const copyCloneSnippet = (cmd) => {
    if (navigator?.clipboard?.writeText) {
      navigator.clipboard.writeText(cmd)
      setCloneCopied(true)
      playSoundTone(1000, 0.08)
      setTimeout(() => setCloneCopied(false), 2400)
    }
  }

  // Terminal commands interpreter
  const executeTerminalCmd = (raw) => {
    const cmd = raw.trim().toLowerCase()
    let output = ''

    switch (cmd) {
      case 'help':
        output = 'Commands available: whoami, skills, projects, certs, theme, contact, time, clear'
        break
      case 'whoami':
        output = `${personalInfo.name} — ${personalInfo.title} (${personalInfo.institution}). Coordinates: ${personalInfo.coordinates}`
        break
      case 'skills':
        output = 'Core: Python, React.js, JavaScript, C++, SQL, Express.js | AI: Google ADK, Ollama, ReAct Loops, NumPy, Pandas | Tools: Docker, Git, n8n'
        break
      case 'projects':
        output = '15 Shipped Artifacts: HELIX, LegalLens, Nanna Connect, EduDrishti, Smart Stadium, Curato, AgriSathi, LeetCode Sync...'
        break
      case 'certs':
        output = '10 Accredited Credentials: TATA Cyber Security, Kaggle × Google AI Agents, ISRO Hackathon, Google Devs, OpenAI...'
        break
      case 'theme':
        cycleTheme()
        output = `Theme switched to: ${currentTheme.toUpperCase()}`
        break
      case 'contact':
        output = `Direct: ${personalInfo.email} | GitHub: ${personalInfo.github} | Location: ${personalInfo.location}`
        break
      case 'time':
        output = `IST Current Clock: ${timeString}`
        break
      case 'clear':
        setTerminalHistory([])
        return
      default:
        output = `Command not found: "${raw}". Type "help" to view supported commands.`
    }

    setTerminalHistory((prev) => [...prev, { cmd: raw, output }])
    playSoundTone(750, 0.04)
  }

  // Filtered projects list
  const filteredProjects = projects.filter((p) => {
    const matchCat = selectedCategory === 'all' || p.category === selectedCategory
    const q = searchQuery.trim().toLowerCase()
    const matchQuery =
      !q ||
      p.title.toLowerCase().includes(q) ||
      p.label.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.tags.some((t) => t.toLowerCase().includes(q))
    return matchCat && matchQuery
  })

  // Automatically synchronize active project stage when filtered list changes
  useEffect(() => {
    if (filteredProjects.length > 0) {
      const exists = filteredProjects.some((p) => p.id === activeProjectId)
      if (!exists) {
        setActiveProjectId(filteredProjects[0].id)
      }
    }
  }, [selectedCategory, searchQuery])

  // Selected project object for the stage
  const activeProject = projects.find((p) => p.id === activeProjectId) || projects[0]
  const activeCuriosity = curiosity[selectedCuriosityKey]

  return (
    <div className="portfolio-app-root">
      {/* Custom Precision Cursor */}
      <div id="customCursorDot" className="custom-cursor-dot" />
      <div id="customCursorRing" className="custom-cursor-ring" />

      {/* Scroll Progress Meter */}
      <div
        className="scroll-meter-track"
        style={{ width: `${scrollProgress}%` }}
        role="progressbar"
        aria-valuenow={Math.round(scrollProgress)}
        aria-valuemin="0"
        aria-valuemax="100"
      />

      {/* Generative Canvas & Light Scenery */}
      <div className="ambient-canvas-wrapper" aria-hidden="true">
        <canvas ref={particleCanvasRef} id="particleCanvas" />
        <div className="film-grain-overlay" />
        <div className="cyber-grid-mesh" />
        <div className="ambient-light-glow glow-top-left" />
        <div className="ambient-light-glow glow-bottom-right" />
      </div>

      {/* Top Editorial Masthead & Floating Telemetry Dock */}
      <header className="top-telemetry-masthead">
        <div className="telemetry-glass-dock">
          <a
            href="#hero"
            className="masthead-brand-mark"
            onClick={() => playSoundTone(520, 0.05)}
            aria-label="Taninki Govinda Sai Kiran Home"
          >
            <span className="brand-monogram-txt">{personalInfo.monogram}</span>
            <span className="brand-accent-dot" />
          </a>

          <nav className="dock-nav-links" aria-label="Main navigation">
            {navSections.map((sec) => (
              <a
                key={sec.id}
                href={`#${sec.id}`}
                className={`dock-nav-item ${activeSection === sec.id ? 'active' : ''}`}
                onClick={() => playSoundTone(620, 0.04)}
              >
                {sec.label}
              </a>
            ))}
          </nav>

          <div className="dock-controls-cluster">
            {/* Theme switcher */}
            <button
              className="theme-switch-pill"
              onClick={cycleTheme}
              title="Cycle Visual Palette"
            >
              <span style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--theme-primary)' }} />
              <span>{themes[currentTheme].name.split(' ')[0]}</span>
            </button>

            {/* Audio Toggle */}
            <button
              className={`sound-toggle-pill ${soundEnabled ? 'sound-on' : ''}`}
              onClick={() => {
                setSoundEnabled(!soundEnabled)
                if (!soundEnabled) playSoundTone(660, 0.08)
              }}
              title={soundEnabled ? 'Mute Sound FX' : 'Enable Web Audio FX'}
              aria-label="Toggle Sound Effects"
            >
              {soundEnabled ? <Volume2 size={13} /> : <VolumeX size={13} />}
              <span>{soundEnabled ? 'ON' : 'OFF'}</span>
            </button>

            {/* CLI Launcher */}
            <button
              className="cli-launcher-btn"
              onClick={() => {
                setTerminalOpen(true)
                playSoundTone(800, 0.06)
              }}
              aria-label="Launch Interactive Terminal"
            >
              <Terminal size={13} />
              <span>CLI</span>
              <kbd>⌘K</kbd>
            </button>

            <button
              className="masthead-mobile-btn"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle Mobile Menu"
            >
              {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown */}
        <div className={`mobile-dock-menu ${mobileMenuOpen ? 'open' : ''}`}>
          {navSections.map((sec) => (
            <a
              key={sec.id}
              href={`#${sec.id}`}
              className={`mobile-dock-link ${activeSection === sec.id ? 'active' : ''}`}
              onClick={() => {
                setMobileMenuOpen(false)
                playSoundTone(580, 0.05)
              }}
            >
              <span>{sec.label}</span>
              <ArrowUpRight size={15} />
            </a>
          ))}
          <button
            className="mobile-dock-link"
            onClick={() => {
              setMobileMenuOpen(false)
              setTerminalOpen(true)
            }}
          >
            <span>Launch Developer Terminal (CLI)</span>
            <Terminal size={15} />
          </button>
        </div>
      </header>

      <main>
        {/* ===================================================================
            HERO STAGE // ASYMMETRIC EDITORIAL POWERHOUSE
            =================================================================== */}
        <section id="hero" className="editorial-container hero-stage">
          {/* Ticker Band */}
          <div className="hero-ticker-band">
            <div className="ticker-item-block">
              <span className="label-pulse-dot" />
              <span>STATUS: <strong>{personalInfo.status}</strong></span>
            </div>
            <div className="ticker-item-block">
              <MapPin size={13} color="var(--theme-primary)" />
              <span>LOCATION: <strong>{personalInfo.location}</strong></span>
            </div>
            <div className="ticker-item-block">
              <Radio size={13} color="var(--theme-primary)" />
              <span>IST CLOCK: <strong>{timeString || 'CALCULATING...'}</strong></span>
            </div>
            <div className="ticker-item-block">
              <Zap size={13} color="var(--theme-primary)" />
              <span>ENGINE: <strong>REACT 19 + VITE + CANVASES</strong></span>
            </div>
          </div>

          <div className="hero-editorial-grid">
            {/* Left Headline Block */}
            <div className="hero-headline-block">
              <div className="hero-super-title">
                <span className="label-pulse-dot" />
                <span>// DIGITAL CRAFT &amp; AUTONOMOUS SYSTEMS</span>
              </div>

              <h1 className="hero-giant-heading">
                Building useful things,
                <span className="italic-highlight">one curious idea</span>
                at a time.
              </h1>

              <p className="hero-narrative-summary">
                I&rsquo;m <strong>{personalInfo.name}</strong> &mdash; a Computer Science undergraduate at{' '}
                <strong>{personalInfo.institution}</strong>, crafting responsive web platforms, autonomous AI agent loops, and tactile digital products with zero generic boilerplate.
              </p>

              <div className="hero-action-assemblage">
                <a
                  href="#projects"
                  className="magnetic-primary-btn"
                  onClick={() => playSoundTone(700, 0.08)}
                >
                  <span>Explore 15 Shipped Works</span>
                  <ArrowDownRight size={17} strokeWidth={2.4} />
                </a>

                <button
                  className="magnetic-ghost-btn"
                  onClick={copyEmail}
                >
                  {emailCopied ? (
                    <>
                      <Check size={16} color="var(--theme-primary)" />
                      <span style={{ color: 'var(--theme-primary)' }}>Copied to Clipboard!</span>
                    </>
                  ) : (
                    <>
                      <Copy size={16} />
                      <span>Direct Contact</span>
                    </>
                  )}
                </button>

                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noreferrer"
                  className="social-pill-icon"
                  aria-label="GitHub Profile"
                  title="GitHub Profile"
                  onClick={() => playSoundTone(650, 0.05)}
                >
                  <GitHubIcon size={19} />
                </a>

                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="social-pill-icon"
                  aria-label="LinkedIn Profile"
                  title="LinkedIn Profile"
                  onClick={() => playSoundTone(650, 0.05)}
                >
                  <LinkedInIcon size={19} />
                </a>
              </div>
            </div>

            {/* Right Column: Physical Artifacts Stack */}
            <div className="hero-artifacts-stack">
              <article className="hero-capsule-item">
                <div className="capsule-header">
                  <span className="capsule-badge">// ARTIFACT 01</span>
                  <div className="capsule-icon-box">
                    <Sparkles size={18} />
                  </div>
                </div>
                <h3>Autonomous AI Architect</h3>
                <p>
                  Engineering reasoning loops, tool-calling pipelines, and local LLM inferencing with the <strong>Google Agent Development Kit</strong> and <strong>Ollama</strong>.
                </p>
                <div className="capsule-footer-telemetry">
                  <Check size={12} color="var(--theme-primary)" />
                  <span>Prompt Chains &middot; Vector Math &middot; NLP</span>
                </div>
              </article>

              <article className="hero-capsule-item">
                <div className="capsule-header">
                  <span className="capsule-badge">// ARTIFACT 02</span>
                  <div className="capsule-icon-box">
                    <Layers size={18} />
                  </div>
                </div>
                <h3>Full-Stack Craftsman</h3>
                <p>
                  Architecting resilient web platforms with React, Vite, and Node.js. Obsessed with mechanical speed, sub-100ms render budgets, and tactile feedback.
                </p>
                <div className="capsule-footer-telemetry">
                  <Check size={12} color="var(--theme-primary)" />
                  <span>React.js &middot; Python &middot; SQL &middot; Express</span>
                </div>
              </article>

              <article className="hero-capsule-item">
                <div className="capsule-header">
                  <span className="capsule-badge">// ARTIFACT 03</span>
                  <div className="capsule-icon-box">
                    <Rocket size={18} />
                  </div>
                </div>
                <h3>15 Production Works</h3>
                <p>
                  From academic planners deployed on Vercel to semiconductor physics simulators and national hackathon recognitions with <strong>ISRO</strong>.
                </p>
                <div className="capsule-footer-telemetry">
                  <Check size={12} color="var(--theme-primary)" />
                  <span>ISRO Hackathon &middot; TATA Cyber Analyst</span>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* ===================================================================
            METRICS REEL // ASYMMETRIC STAT STRIP
            =================================================================== */}
        <section className="metrics-asymmetric-strip" aria-label="Key telemetry">
          <div className="metrics-quad-grid">
            {stats.map((s) => (
              <div key={s.label} className="metric-datum-cell">
                <div className="metric-big-num">
                  <span className="accent">{s.prefix}</span>{s.value}
                </div>
                <div className="metric-title">{s.label}</div>
                <div className="metric-descriptor">{s.detail}</div>
              </div>
            ))}
          </div>
        </section>

        {/* ===================================================================
            SECTION 1 // THE ENGINEERING MANIFESTO
            =================================================================== */}
        <section id="manifesto" className="editorial-container manifesto-section">
          <div className="manifesto-watermark-bg" aria-hidden="true">
            INTENTION &middot; CRAFT
          </div>

          <div className="manifesto-layout-grid">
            <div className="manifesto-sticky-col">
              <div className="section-label-chip">
                <span className="label-pulse-dot" />
                <span>01 // THE MANIFESTO</span>
              </div>
              <h2 className="section-headline-editorial">
                Rejecting the generic web with <em>deliberate craft</em>.
              </h2>
              <p className="section-deck-copy">
                Software should feel like an engineered physical instrument &mdash; responsive, tactile, and sculptured with clear human intent.
              </p>
            </div>

            <div className="manifesto-prose-col">
              <p className="manifesto-oversized-statement">
                &ldquo;Every interface I build is an argument against disposable digital boilerplate. I focus on{' '}
                <span className="manifesto-trigger-word" onClick={() => playSoundTone(720, 0.05)}>
                  Autonomous Agents
                </span>
                ,{' '}
                <span className="manifesto-trigger-word" onClick={() => playSoundTone(820, 0.05)}>
                  Tactile Interfaces
                </span>
                , and{' '}
                <span className="manifesto-trigger-word" onClick={() => playSoundTone(920, 0.05)}>
                  Zero-Toil Automations
                </span>{' '}
                that bridge the gap between abstract computer science and human ergonomics.&rdquo;
              </p>

              <div className="manifesto-deep-dive-card">
                <p>
                  As an engineering student at <strong>Aurora Deemed to be University &times; NIAT</strong>, I balance foundational computer science &mdash; memory management in C++, relational normalization in SQL, and algorithmic complexity &mdash; with production software shipping.
                </p>
                <p>
                  During my first-year engineering internship at <strong>Aryam Resorts</strong>, I delivered commercial web infrastructure on Google Cloud Run. Later, competing in national hackathons with <strong>ISRO</strong> and intensive agent workshops with <strong>Google &amp; Kaggle</strong>, I refined my discipline for building under tight constraints.
                </p>

                <div className="manifesto-pillars-grid">
                  <div className="pillar-item">
                    <h4>// RIGOR</h4>
                    <p>Clean code architecture, deterministic data flow, and verifiable tests over superficial shortcuts.</p>
                  </div>
                  <div className="pillar-item">
                    <h4>// INTUITION</h4>
                    <p>Interfaces designed so clearly that users achieve their goals with zero cognitive friction.</p>
                  </div>
                  <div className="pillar-item">
                    <h4>// EVOLUTION</h4>
                    <p>Continuously experimenting with local LLMs, multi-agent coordination, and browser automations.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ===================================================================
            SECTION 2 // THE PROJECT MATRIX & CINEMATIC STAGE
            =================================================================== */}
        <section id="projects" className="editorial-container projects-matrix-section">
          <div className="section-label-chip">
            <span className="label-pulse-dot" />
            <span>02 // PRODUCTION MATRIX</span>
          </div>

          <h2 className="section-headline-editorial">
            Selected works engineered <em>for real utility</em>.
          </h2>
          <p className="section-deck-copy">
            Explore 15 distinct software products spanning autonomous legal AI, university planning suites, browser extensions, and semiconductor physics simulators. Select any row to inspect its architectural telemetry.
          </p>

          {/* Matrix Controls */}
          <div className="matrix-controls-bar">
            <div className="matrix-category-reel" role="tablist" aria-label="Filter works by domain">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  role="tab"
                  aria-selected={selectedCategory === cat.id}
                  className={`category-tab-btn ${selectedCategory === cat.id ? 'active' : ''}`}
                  onClick={() => {
                    setSelectedCategory(cat.id)
                    playSoundTone(680, 0.04)
                  }}
                >
                  <span>{cat.label}</span>
                  <span className="category-tally">{cat.count}</span>
                </button>
              ))}
            </div>

            <div className="matrix-search-box">
              <Search size={15} color="var(--theme-primary)" />
              <input
                type="text"
                placeholder="Search by tech or keyword..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="Search projects"
              />
              {searchQuery && (
                <button onClick={() => setSearchQuery('')} aria-label="Clear search">
                  <X size={14} />
                </button>
              )}
            </div>
          </div>

          {/* Cinematic Dual Stage Layout */}
          <div className="cinematic-stage-layout">
            {/* Left: Project Catalog Reel */}
            <div className="project-catalog-reel" role="list">
              {filteredProjects.map((p, idx) => {
                const isSelected = p.id === activeProjectId
                return (
                  <button
                    key={p.id}
                    className={`catalog-project-row ${isSelected ? 'active-project' : ''}`}
                    onClick={() => {
                      setActiveProjectId(p.id)
                      playSoundTone(740, 0.04)
                    }}
                    role="listitem"
                  >
                    <div className="catalog-item-main">
                      <span className="catalog-item-index">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <div className="catalog-item-text">
                        <h4>{p.title}</h4>
                        <p>{p.label}</p>
                      </div>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                      <span className="catalog-item-badge">{p.year}</span>
                      <ChevronRight size={16} />
                    </div>
                  </button>
                )
              })}

              {filteredProjects.length === 0 && (
                <div style={{ padding: '3rem 1rem', textAlign: 'center', color: 'var(--text-muted)' }}>
                  No projects match your query &ldquo;{searchQuery}&rdquo;.
                </div>
              )}
            </div>

            {/* Right: The Cinematic Project Stage Display */}
            <div
              className="stage-showcase-display"
              style={{ '--stage-accent': activeProject.accent }}
            >
              <div className="stage-top-meta">
                <span className="stage-category-stamp">
                  {activeProject.year} // {activeProject.category.toUpperCase()} // {activeProject.label}
                </span>
                <span className="stage-highlight-pill">
                  <Sparkles size={12} color={activeProject.accent} />
                  <span>{activeProject.highlight}</span>
                </span>
              </div>

              <h3 className="stage-project-title">{activeProject.title}</h3>
              <p className="stage-project-desc">{activeProject.description}</p>

              <div className="stage-specs-grid">
                <div className="spec-block-item">
                  <h5>// PROBLEM TACKLED</h5>
                  <p>{activeProject.problem}</p>
                </div>
                <div className="spec-block-item">
                  <h5>// ARCHITECTURE</h5>
                  <p>{activeProject.architecture}</p>
                </div>
                <div className="spec-block-item" style={{ gridColumn: '1 / -1' }}>
                  <h5>// MEASURABLE IMPACT / DEPLOYMENT</h5>
                  <p>{activeProject.metrics}</p>
                </div>
              </div>

              <div className="stage-tags-cluster">
                {activeProject.tags.map((t) => (
                  <span key={t} className="stage-tag-badge">
                    {t}
                  </span>
                ))}
              </div>

              <div className="stage-actions-cockpit">
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                  {activeProject.demo && (
                    <a
                      href={activeProject.demo}
                      target="_blank"
                      rel="noreferrer"
                      className="stage-primary-launch"
                      onClick={() => playSoundTone(900, 0.08)}
                    >
                      <span>Launch Live Product</span>
                      <ArrowUpRight size={15} />
                    </a>
                  )}

                  {activeProject.repo && (
                    <a
                      href={activeProject.repo}
                      target="_blank"
                      rel="noreferrer"
                      className="stage-repo-link"
                      onClick={() => playSoundTone(750, 0.05)}
                      aria-label="Inspect GitHub Repository"
                    >
                      <GitHubIcon size={16} />
                      <span>View Codebase</span>
                    </a>
                  )}
                </div>

                {activeProject.cloneCmd && (
                  <button
                    className="stage-clone-btn"
                    onClick={() => copyCloneSnippet(activeProject.cloneCmd)}
                    title="Copy Git Clone Command"
                  >
                    <Code2 size={13} />
                    <span>{cloneCopied ? 'Copied Clone Command! ✓' : 'Copy git clone'}</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* ===================================================================
            SECTION 3 // SKILLS LABORATORY & BLUEPRINT RADAR
            =================================================================== */}
        <section id="laboratory" className="editorial-container skills-laboratory-section">
          <div className="section-label-chip">
            <span className="label-pulse-dot" />
            <span>03 // THE LABORATORY</span>
          </div>

          <h2 className="section-headline-editorial">
            Technical competencies &amp; <em>active skills</em>.
          </h2>
          <p className="section-deck-copy">
            A comprehensive inventory of engineering tools, frameworks, and agentic workflows calibrated through production projects and competitive hackathons.
          </p>

          <div className="skills-triptych-grid">
            {skillMatrix.map((sector) => (
              <div key={sector.id} className="lab-sector-card">
                <div>
                  <div className="lab-card-top">
                    <div className="lab-sector-tag">{sector.category}</div>
                    <h3>{sector.label}</h3>
                    <p>{sector.tagline}</p>
                  </div>

                  <div className="lab-skills-stream">
                    {sector.skills.map((s) => (
                      <div
                        key={s.name}
                        className="lab-skill-item"
                        onMouseEnter={() => playSoundTone(950, 0.02)}
                      >
                        <div className="lab-skill-info">
                          <span className="lab-skill-name">{s.name}</span>
                          <span className="lab-skill-role">{s.role}</span>
                        </div>
                        <span className="lab-skill-tag">{s.tag}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ===================================================================
            SECTION 4 // CURIOSITY SYNTHESIZER & OSCILLOSCOPE
            =================================================================== */}
        <section id="synthesizer" className="editorial-container curiosity-synth-section">
          <div className="section-label-chip">
            <span className="label-pulse-dot" />
            <span>04 // VECTOR SYNTHESIZER</span>
          </div>

          <h2 className="section-headline-editorial">
            Intellectual vectors &amp; <em>curiosity channels</em>.
          </h2>
          <p className="section-deck-copy">
            Tuning into the five research channels that guide my software experiments. Click any vector channel to modulate the active waveform frequency.
          </p>

          <div className="synth-console-deck">
            {/* Left: Vector Channel Selector */}
            <div className="synth-channel-buttons">
              {Object.keys(curiosity).map((topic) => {
                const item = curiosity[topic]
                const isActive = selectedCuriosityKey === topic
                return (
                  <button
                    key={topic}
                    className={`synth-frequency-btn ${isActive ? 'active-channel' : ''}`}
                    style={{ '--synth-accent': item.accent }}
                    onClick={() => {
                      setSelectedCuriosityKey(topic)
                      playSoundTone(600 + Object.keys(curiosity).indexOf(topic) * 120, 0.06)
                    }}
                  >
                    <div className="synth-channel-left">
                      <span className="synth-channel-node" />
                      <span>{topic}</span>
                    </div>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                      {item.frequency.split(' ')[0]}
                    </span>
                  </button>
                )
              })}
            </div>

            {/* Right: Oscilloscope Output Screen */}
            <div
              className="synth-output-screen"
              style={{ '--synth-accent': activeCuriosity.accent }}
            >
              <div>
                <div className="screen-top-bar">
                  <span className="screen-freq-label">// CHANNEL: {activeCuriosity.frequency}</span>
                  <Radio size={14} color={activeCuriosity.accent} />
                </div>

                {/* Live Oscilloscope Waveform Canvas */}
                <canvas ref={oscilloscopeCanvasRef} id="oscilloscopeCanvas" />

                <h3 className="screen-body-heading">{selectedCuriosityKey}</h3>
                <div className="screen-body-tagline">// {activeCuriosity.tagline}</div>
                <p className="screen-body-philosophy">{activeCuriosity.philosophy}</p>
              </div>

              <div className="screen-artifacts-strip">
                <div className="screen-artifacts-label">Direct Code Artifacts &amp; Implementations:</div>
                <div className="screen-pills-row">
                  {activeCuriosity.artifacts.map((a) => (
                    <span key={a} className="screen-artifact-pill">
                      {a}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ===================================================================
            SECTION 5 // PROVENANCE & CHRONICLE TRACK
            =================================================================== */}
        <section id="chronicle" className="editorial-container chronicle-section">
          <div className="chronicle-asymmetric-layout">
            <div className="chronicle-meta-sticky">
              <div className="section-label-chip">
                <span className="label-pulse-dot" />
                <span>05 // THE CHRONICLE</span>
              </div>
              <h2 className="section-headline-editorial">
                Trajectory &amp; <em>provenance</em>.
              </h2>
              <p className="section-deck-copy">
                The milestones, industrial deployments, and competitive hackathons shaping my engineering velocity.
              </p>

              <div className="chronicle-quote-card">
                <p>
                  &ldquo;Building software in public requires the courage to ship early, the discipline to measure honestly, and the endurance to keep learning when abstractions fail.&rdquo;
                </p>
                <div style={{ marginTop: '1.25rem', fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--theme-primary)' }}>
                  &mdash; TANINKI GOVINDA SAI KIRAN
                </div>
              </div>
            </div>

            <div className="chronicle-stream">
              {journeyMilestones.map((m) => (
                <div
                  key={m.phase}
                  className="chronicle-phase-block"
                  style={{ '--phase-accent': m.accent }}
                >
                  <span className="chronicle-node-dot" />
                  <div className="chronicle-header-row">
                    <span className="chronicle-period-tag">{m.period}</span>
                    <span className="chronicle-phase-num">{m.phase}</span>
                  </div>

                  <h3>{m.title}</h3>
                  <div className="chronicle-org-label">{m.organization}</div>
                  <p className="chronicle-narrative-p">{m.narrative}</p>

                  <div className="chronicle-deliverables-strip">
                    {m.deliverables.map((d) => (
                      <span key={d} className="deliverable-chip">
                        &bull; {d}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ===================================================================
            SECTION 6 // HOLOGRAPHIC CREDENTIALS VAULT
            =================================================================== */}
        <section id="credentials" className="editorial-container credentials-vault-section">
          <div className="section-label-chip">
            <span className="label-pulse-dot" />
            <span>06 // CREDENTIALS VAULT</span>
          </div>

          <h2 className="section-headline-editorial">
            Verified honors &amp; <em>accreditations</em>.
          </h2>
          <p className="section-deck-copy">
            Every credential below represents authenticated assessments and competitive milestones validated by Google, Kaggle, ISRO, and TATA.
          </p>

          <div className="holographic-cards-grid">
            {certificates.map((c) => (
              <a
                key={c.title}
                href={c.link}
                target="_blank"
                rel="noreferrer"
                className="holographic-credential-card"
                style={{ '--cert-accent': c.accent }}
                onClick={() => playSoundTone(850, 0.05)}
              >
                <div>
                  <div className="holo-card-top">
                    <div className="holo-seal-badge">
                      <Award size={20} />
                    </div>
                    <span className="holo-category-pill">{c.category}</span>
                  </div>

                  <h3>{c.title}</h3>
                  <div className="holo-issuer-text">{c.issuer}</div>
                  <div className="holo-authority-stamp">// {c.authority}</div>
                </div>

                <div className="holo-verify-action">
                  <span>Verify Credential [{c.year}]</span>
                  <ArrowUpRight size={15} />
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* ===================================================================
            SECTION 7 // CINEMATIC OUTRO & DIRECT TRANSMISSION
            =================================================================== */}
        <section id="transmission" className="editorial-container outro-transmission-section">
          <div className="transmission-cockpit-hull">
            <div className="transmission-super-title">
              <span className="label-pulse-dot" />
              <span>// DIRECT TRANSMISSION GATEWAY</span>
            </div>

            <h2 className="transmission-giant-title">
              Have an idea worth <em>building together?</em>
            </h2>

            <p className="transmission-deck-p">
              Whether you are looking for an ambitious engineering intern for Summer 2026, need an AI system prototyped, or want to explore high-craft web interfaces &mdash; my channel is open.
            </p>

            <div className="email-touchpoint-box">
              <button
                className="email-interactive-pill"
                onClick={copyEmail}
                aria-label="Copy Email Address"
              >
                <Mail size={20} color="var(--theme-primary)" />
                <span>{personalInfo.email}</span>
                {emailCopied ? (
                  <span className="copy-feedback-badge">
                    <Check size={12} /> Copied!
                  </span>
                ) : (
                  <span className="copy-feedback-badge">
                    <Copy size={12} /> Click to Copy
                  </span>
                )}
              </button>
            </div>

            <div className="transmission-social-row">
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noreferrer"
                className="social-cockpit-link"
                onClick={() => playSoundTone(700, 0.05)}
              >
                <LinkedInIcon size={18} />
                <span>Connect on LinkedIn</span>
                <ArrowUpRight size={14} />
              </a>

              <a
                href={personalInfo.github}
                target="_blank"
                rel="noreferrer"
                className="social-cockpit-link"
                onClick={() => playSoundTone(700, 0.05)}
              >
                <GitHubIcon size={18} />
                <span>Explore GitHub Code</span>
                <ArrowUpRight size={14} />
              </a>

              <a
                href={`mailto:${personalInfo.email}`}
                className="social-cockpit-link"
                onClick={() => playSoundTone(700, 0.05)}
              >
                <Mail size={18} />
                <span>Launch Mail App</span>
                <ArrowUpRight size={14} />
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* ===================================================================
          MASTER COLOPHON // FOOTER
          =================================================================== */}
      <footer className="master-colophon">
        <div className="colophon-monogram">
          <strong>{personalInfo.monogram}</strong> &mdash; &copy; {new Date().getFullYear()} {personalInfo.name} &middot; {personalInfo.institution}
        </div>

        <div style={{ color: 'var(--text-muted)' }}>
          Art-Directed with React, Canvases, Web Audio &amp; Editorial Typography
        </div>

        <a
          href="#hero"
          className="colophon-back-top"
          onClick={() => playSoundTone(500, 0.06)}
          aria-label="Back to top"
        >
          <span>Top [↑]</span>
          <ArrowUpRight size={12} style={{ transform: 'rotate(-45deg)' }} />
        </a>
      </footer>

      {/* ===================================================================
          FULLSCREEN DEVELOPER TERMINAL MODAL (CLI)
          =================================================================== */}
      {terminalOpen && (
        <div
          className="terminal-fullscreen-backdrop"
          onClick={(e) => {
            if (e.target === e.currentTarget) setTerminalOpen(false)
          }}
          role="dialog"
          aria-modal="true"
          aria-label="Interactive Developer Terminal"
        >
          <div className="terminal-retro-box">
            <div className="terminal-titlebar">
              <div className="window-dots-cluster">
                <span
                  className="window-dot close"
                  onClick={() => setTerminalOpen(false)}
                  title="Close Terminal"
                />
                <span className="window-dot min" />
                <span className="window-dot max" />
              </div>
              <span className="terminal-title-text">
                gsk@developer-station: /portfolio/terminal [v3.0]
              </span>
              <button
                onClick={() => setTerminalOpen(false)}
                style={{ color: '#94a3b8' }}
                aria-label="Close"
              >
                <X size={15} />
              </button>
            </div>

            <div className="terminal-output-scroll">
              <div style={{ color: 'var(--theme-primary)', marginBottom: '1rem' }}>
                * GSK INTERACTIVE DEVELOPER CONSOLE *<br />
                Type &ldquo;help&rdquo; to list commands or click quick shortcuts below.
              </div>

              {terminalHistory.map((item, idx) => (
                <div key={idx} className="terminal-command-log">
                  <div style={{ color: 'var(--theme-primary)' }}>
                    guest@gsk-station:~$ <span style={{ color: '#FFFFFF' }}>{item.cmd}</span>
                  </div>
                  <div style={{ color: 'var(--text-secondary)', paddingLeft: '1rem', marginTop: '0.2rem' }}>
                    {item.output}
                  </div>
                </div>
              ))}

              <form
                onSubmit={(e) => {
                  e.preventDefault()
                  if (!terminalInput.trim()) return
                  executeTerminalCmd(terminalInput)
                  setTerminalInput('')
                }}
                className="terminal-cli-form"
              >
                <span style={{ color: 'var(--theme-primary)' }}>guest@gsk-station:~$</span>
                <input
                  type="text"
                  autoFocus
                  className="terminal-cli-input"
                  value={terminalInput}
                  onChange={(e) => setTerminalInput(e.target.value)}
                  placeholder="type command (whoami, skills, projects, certs, theme, contact)..."
                />
              </form>

              <div className="terminal-shortcuts-ribbon">
                {['help', 'whoami', 'skills', 'projects', 'certs', 'theme', 'contact', 'time', 'clear'].map(
                  (cmd) => (
                    <button
                      key={cmd}
                      className="terminal-shortcut-pill"
                      onClick={() => executeTerminalCmd(cmd)}
                    >
                      ${cmd}
                    </button>
                  )
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
