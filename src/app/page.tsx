'use client'

import Image from 'next/image'
import {
  FaArrowDown,
  FaArrowRight,
  FaEnvelope,
  FaGithub,
  FaLinkedin,
  FaMapMarkerAlt,
  FaPhone,
} from 'react-icons/fa'
import { useEffect, useRef, useState } from 'react'

const translations = {
  vi: {
    nav: { about: 'Giới thiệu', experience: 'Kinh nghiệm', expertise: 'Chuyên môn', projects: 'Dự án', lab: 'Creative Lab', contact: 'Liên hệ' },
    hero: {
      greeting: 'Kỹ sư phát triển phần mềm',
      title: 'Engineer by Profession.',
      accent: 'Builder by Passion.',
      designation: 'Software Engineer | System Designer | Technical Lead',
      description: 'Thiết kế, xây dựng và tối ưu hệ thống phần mềm — kết hợp nền tảng kỹ thuật, kiến trúc mở rộng, hạ tầng hiện đại và công nghệ mới để giải quyết vấn đề thực tế.',
      explore: 'Khám phá',
      github: 'GitHub',
      linkedin: 'LinkedIn',
    },
    about: {
      label: 'Câu chuyện nghề nghiệp',
      title: 'Kỹ thuật hướng tới hệ thống bền vững.',
      paragraph1: 'Tôi là Kỹ sư Phần mềm và Technical Team Lead, tập trung phát triển backend, kiến trúc hệ thống và vận hành phần mềm trong môi trường doanh nghiệp.',
      paragraph2: 'Kinh nghiệm của tôi bao gồm Java/Spring, thiết kế API, tối ưu dữ liệu, CI/CD và tích hợp công nghệ mới. Tôi quan tâm đến cách hệ thống được thiết kế, duy trì và vận hành — không chỉ cách nó được triển khai.',
      education: 'Giáo dục',
      educationText: 'Kỹ sư Công nghệ Thông tin, Đại học Công nghệ Thông tin và Truyền thông Việt - Hàn',
      experience: 'Kinh nghiệm',
      experienceText: 'Phát triển phần mềm và dẫn dắt đội ngũ kỹ thuật',
      location: 'Địa điểm',
      locationText: 'Đà Nẵng, Việt Nam',
    },
    philosophy: {
      title: 'Tư duy kỹ thuật',
      intro: 'Bốn nguyên tắc định hướng cách tôi thiết kế, triển khai và cải tiến phần mềm.',
      items: [
        ['01', 'Kiến trúc trước', 'Thiết kế để dễ bảo trì, mở rộng và hiểu rõ về lâu dài.'],
        ['02', 'Tự động hóa', 'Loại bỏ công việc lặp lại bằng quy trình và công cụ kỹ thuật.'],
        ['03', 'Độ tin cậy', 'Ưu tiên tính ổn định, bảo mật, hiệu năng và vận hành.'],
        ['04', 'Học liên tục', 'Liên tục thử nghiệm công nghệ và hoàn thiện năng lực kỹ thuật.'],
      ],
    },
    experience: {
      label: 'Hành trình',
      title: 'Kinh nghiệm làm việc',
      roles: [
        {
          title: 'Java Backend Developer',
          company: 'ARCH Vietnam',
          period: '04.2025 — Hiện tại',
          current: true,
          description: 'Phát triển và bảo trì hệ thống enterprise cốt lõi cho các tập đoàn toàn cầu. Làm việc với Java và Spring, cải tiến legacy code, tối ưu dữ liệu và nâng cao độ tin cậy của sản phẩm.',
          tags: ['Java', 'Spring', 'Legacy Modernization', 'Unit Testing'],
        },
        {
          title: 'Full Stack Developer & Team Lead',
          company: 'Techzen Company Limited',
          period: '12.2023 — 03.2025',
          description: 'Kiêm nhiệm backend architecture và kỹ thuật nhóm. Thiết kế hệ thống, phân rã yêu cầu kỹ thuật, phối hợp tiến độ và hỗ trợ triển khai các giải pháp cho sản phẩm nội bộ và khách hàng doanh nghiệp.',
          tags: ['Team Leadership', 'System Design', 'Full Stack', 'Delivery'],
        },
        {
          title: 'Backend Developer',
          company: 'DIFI Soft',
          period: '04.2022 — 11.2023',
          description: 'Tham gia phát triển nền tảng tài chính Paave.io với API bảo mật, luồng dữ liệu thời gian thực và các quy trình xác thực phức tạp.',
          tags: ['Backend', 'REST APIs', 'Real-time Data', 'Fintech'],
        },
        {
          title: 'Intern',
          company: 'NCC ASIA',
          period: '10.2021 — 12.2021',
          description: 'Làm quen quy trình phát triển phần mềm thực tế và tham gia xây dựng nền tảng thương mại điện tử bằng Node.js và React.',
          tags: ['Node.js', 'React', 'E-commerce'],
        },
      ],
    },
    expertise: {
      label: 'Chuyên môn',
      title: 'Technical expertise',
      groups: [
        ['Backend Engineering', ['Java', 'Spring', 'Spring Boot', 'Node.js', 'NestJS', 'Python', 'Laravel']],
        ['Frontend Engineering', ['JavaScript', 'TypeScript', 'React', 'Next.js', 'Vue', 'Angular', 'Flutter']],
        ['Database & Data', ['MySQL', 'PostgreSQL', 'MongoDB', 'Redis', 'Firebase', 'Liquibase']],
        ['Infrastructure & DevOps', ['Docker', 'Docker Compose', 'Linux', 'AWS EC2', 'S3', 'GitHub Actions', 'Bitbucket', 'CI/CD', 'Cloudflare Tunnel']],
        ['AI & Integration', ['LLMs', 'OpenAI API', 'MCP', 'Webhooks', 'Socket.IO', 'Kafka', 'AI integrations']],
        ['Blockchain & Web3', ['TRON', 'USDT', 'HD Wallet Architecture', 'Blockchain Integration']],
      ],
    },
    projects: {
      label: 'Dự án đã tham gia',
      title: 'Hệ thống thực tế',
      description: 'Các hệ thống doanh nghiệp, nền tảng tài chính và dịch vụ kỹ thuật đã từng tham gia phát triển.',
      items: [
        {
          title: 'Enterprise Global Systems',
          type: 'Hệ thống Enterprise quốc tế',
          description: 'Hệ thống quản lý, vận hành và tích hợp dữ liệu quy mô lớn cho các tập đoàn toàn cầu, tập trung xử lý luồng dữ liệu phức tạp, chuẩn hóa quy trình doanh nghiệp và các cổng kết nối dữ liệu.',
          tags: ['Java', 'Spring', 'Enterprise', 'Legacy Code', 'Database Optimization'],
        },
        {
          title: 'Techzai — Internal Systems',
          type: 'ERP & Internal Platform',
          description: 'Hệ thống quản trị doanh nghiệp nội bộ tích hợp chấm công, quản lý chi phí, đánh giá hiệu suất, KPI và cơ chế thưởng tự động.',
          tags: ['Java', 'Spring Boot', 'Full Stack', 'Team Leadership', 'ERP'],
        },
        {
          title: 'Smartchat — AI Messaging',
          type: 'AI Communication Platform',
          description: 'Nền tảng nhắn tin thời gian thực thế hệ mới, hỗ trợ dịch thuật đa ngôn ngữ và xử lý ngôn ngữ tự nhiên.',
          tags: ['AI', 'LLM', 'Real-time', 'Socket.IO', 'Team Leadership'],
        },
        {
          title: 'Paave.io — Investment Platform',
          type: 'Fintech & Trading',
          description: 'Nền tảng tài chính tích hợp giao dịch thực và mô phỏng, xử lý luồng dữ liệu thị trường theo thời gian thực.',
          tags: ['Backend', 'REST API', 'Real-time Data', 'Fintech', 'Trading'],
        },
      ],
    },
    lab: {
      label: 'Thí nghiệm',
      title: 'Creative Lab',
      description: 'Không gian thử nghiệm về đồ họa, vật lý và tính toán tương tác.',
      open: 'Mở bản thử',
      items: [
        {
          title: 'GRAVITY',
          subtitle: 'N-Body Gravitational Simulator',
          description: 'Mô phỏng hấp dẫn nhiều thiên thể bằng Canvas và âm thanh theo trạng thái vật lý.',
          tags: ['Canvas API', 'Physics', 'Web Audio'],
          href: '/illustrator/space.html',
        },
        {
          title: 'WHALE',
          subtitle: 'Blue Whale Technical Study',
          description: 'Cấu trúc cá voi low-poly dưới góc nhìn dựng hình kỹ thuật và axonometric.',
          tags: ['Three.js', 'Low-poly', 'Technical Drawing'],
          href: '/illustrator/whale.html',
        },
        {
          title: 'KOI',
          subtitle: 'Zen Aquatic Ecosystem',
          description: 'Mô phỏng cá Koi, đàn Boids, shader nước và hiệu ứng gợn sóng.',
          tags: ['WebGL', 'Boids', 'Procedural Animation'],
          href: '/illustrator/fish.html',
        },
        {
          title: 'GUNDAM',
          subtitle: 'RX-78-2 Technical Drafting',
          description: 'Mô hình Gundam dạng bản vẽ kỹ thuật với assembly và exploded view.',
          tags: ['Three.js', 'CAD Study', 'Parametric Modeling'],
          href: '/illustrator/gundam.html',
        },
      ],
    },
    certifications: 'Chứng chỉ',
    contact: {
      label: 'Liên hệ',
      title: 'Hãy trao đổi.',
      description: 'Mở rộng các cơ hội hợp tác kỹ thuật, kiến trúc hệ thống và trao đổi chuyên môn.',
      name: 'Họ tên',
      email: 'Email',
      message: 'Tin nhắn',
      send: 'Gửi tin nhắn',
      sending: 'Đang gửi...',
      sent: 'Đã gửi tin nhắn. Cảm ơn bạn.',
      error: 'Không thể gửi tin nhắn. Vui lòng thử lại.',
    },
  },
  en: {
    nav: { about: 'About', experience: 'Experience', expertise: 'Expertise', projects: 'Projects', lab: 'Creative Lab', contact: 'Contact' },
    hero: {
      greeting: 'Software Engineer',
      title: 'Engineer by Profession.',
      accent: 'Builder by Passion.',
      designation: 'Software Engineer | System Designer | Technical Lead',
      description: 'I design, build and optimize software systems, combining engineering fundamentals, scalable architecture, modern infrastructure, and emerging technologies to solve complex problems.',
      explore: 'Explore',
      github: 'GitHub',
      linkedin: 'LinkedIn',
    },
    about: {
      label: 'Professional story',
      title: 'Engineering focused on resilient systems.',
      paragraph1: 'I am a Software Engineer and Technical Team Lead focused on backend development, system architecture, and the delivery of dependable software in enterprise environments.',
      paragraph2: 'My experience includes Java/Spring, API design, data optimization, CI/CD, and emerging technology integration. I care about how systems are designed, maintained, and operated—not only how they are initially implemented.',
      education: 'Education',
      educationText: 'Engineer in Information Technology, University of Information and Communication Technology Vietnam-Korea',
      experience: 'Experience',
      experienceText: 'Software development and engineering team leadership',
      location: 'Location',
      locationText: 'Da Nang, Vietnam',
    },
    philosophy: {
      title: 'Engineering philosophy',
      intro: 'Four principles guide how I design, deliver, and improve software.',
      items: [
        ['01', 'Architecture First', 'Design for maintainability, scale, and long-term clarity.'],
        ['02', 'Automation', 'Remove repetitive work through engineering tools and reliable processes.'],
        ['03', 'Reliability', 'Prioritize stability, security, performance, and operational quality.'],
        ['04', 'Continuous Learning', 'Explore emerging technologies and steadily improve engineering capability.'],
      ],
    },
    experience: {
      label: 'Career timeline',
      title: 'Professional experience',
      roles: [
        {
          title: 'Java Backend Developer',
          company: 'ARCH Vietnam',
          period: '04.2025 — Present',
          current: true,
          description: 'Developing and maintaining core enterprise systems for global corporations. Working with Java and Spring, improving legacy code, optimizing data, and increasing overall system reliability.',
          tags: ['Java', 'Spring', 'Legacy Modernization', 'Unit Testing'],
        },
        {
          title: 'Full Stack Developer & Team Lead',
          company: 'Techzen Company Limited',
          period: '12.2023 — 03.2025',
          description: 'Combined backend architecture and technical leadership responsibilities. Designed systems, decomposed technical requirements, coordinated delivery, and supported enterprise and internal solutions.',
          tags: ['Team Leadership', 'System Design', 'Full Stack', 'Delivery'],
        },
        {
          title: 'Backend Developer',
          company: 'DIFI Soft',
          period: '04.2022 — 11.2023',
          description: 'Contributed to the Paave.io fintech platform with secure APIs, real-time data flows, and complex authorization workflows.',
          tags: ['Backend', 'REST APIs', 'Real-time Data', 'Fintech'],
        },
        {
          title: 'Intern',
          company: 'NCC ASIA',
          period: '10.2021 — 12.2021',
          description: 'Gained practical experience in professional software delivery and contributed to an e-commerce platform using Node.js and React.',
          tags: ['Node.js', 'React', 'E-commerce'],
        },
      ],
    },
    expertise: {
      label: 'Expertise',
      title: 'Technical expertise',
      groups: [
        ['Backend Engineering', ['Java', 'Spring', 'Spring Boot', 'Node.js', 'NestJS', 'Python', 'Laravel']],
        ['Frontend Engineering', ['JavaScript', 'TypeScript', 'React', 'Next.js', 'Vue', 'Angular', 'Flutter']],
        ['Database & Data', ['MySQL', 'PostgreSQL', 'MongoDB', 'Redis', 'Firebase', 'Liquibase']],
        ['Infrastructure & DevOps', ['Docker', 'Docker Compose', 'Linux', 'AWS EC2', 'S3', 'GitHub Actions', 'Bitbucket', 'CI/CD', 'Cloudflare Tunnel']],
        ['AI & Integration', ['LLMs', 'OpenAI API', 'MCP', 'Webhooks', 'Socket.IO', 'Kafka', 'AI integrations']],
        ['Blockchain & Web3', ['TRON', 'USDT', 'HD Wallet Architecture', 'Blockchain Integration']],
      ],
    },
    projects: {
      label: 'Professional projects',
      title: 'Production systems',
      description: 'Enterprise systems, financial platforms, and engineering services the owner has contributed to.',
      items: [
        {
          title: 'Enterprise Global Systems',
          type: 'International Enterprise System',
          description: 'Large-scale management, operation, and data integration platforms for global corporations, with complex data flows, standardized business processes, and secure system gateways.',
          tags: ['Java', 'Spring', 'Enterprise', 'Legacy Code', 'Database Optimization'],
        },
        {
          title: 'Techzai — Internal Systems',
          type: 'ERP & Internal Platform',
          description: 'An internal enterprise platform integrating attendance, expense management, performance reviews, KPI tracking, and automated reward workflows.',
          tags: ['Java', 'Spring Boot', 'Full Stack', 'Team Leadership', 'ERP'],
        },
        {
          title: 'Smartchat — AI Messaging',
          type: 'AI Communication Platform',
          description: 'A real-time messaging platform supporting multilingual translation and natural language processing.',
          tags: ['AI', 'LLM', 'Real-time', 'Socket.IO', 'Team Leadership'],
        },
        {
          title: 'Paave.io — Investment Platform',
          type: 'Fintech & Trading',
          description: 'A financial platform for real and simulated trading with real-time market data processing.',
          tags: ['Backend', 'REST API', 'Real-time Data', 'Fintech', 'Trading'],
        },
      ],
    },
    lab: {
      label: 'Experiments',
      title: 'Creative Lab',
      description: 'A working space for experiments in graphics, physics, and interactive computation.',
      open: 'Open demo',
      items: [
        {
          title: 'GRAVITY',
          subtitle: 'N-Body Gravitational Simulator',
          description: 'A multi-body gravity simulation rendered with Canvas and physics-driven audio.',
          tags: ['Canvas API', 'Physics', 'Web Audio'],
          href: '/illustrator/space.html',
        },
        {
          title: 'WHALE',
          subtitle: 'Blue Whale Technical Study',
          description: 'A low-poly whale reconstructed as an axonometric technical drawing.',
          tags: ['Three.js', 'Low-poly', 'Technical Drawing'],
          href: '/illustrator/whale.html',
        },
        {
          title: 'KOI',
          subtitle: 'Zen Aquatic Ecosystem',
          description: 'Koi behavior, Boids flocking, procedural water shaders, and ripple effects.',
          tags: ['WebGL', 'Boids', 'Procedural Animation'],
          href: '/illustrator/fish.html',
        },
        {
          title: 'GUNDAM',
          subtitle: 'RX-78-2 Technical Drafting',
          description: 'A Gundam modeled as a technical CAD study with assembly and exploded views.',
          tags: ['Three.js', 'CAD Study', 'Parametric Modeling'],
          href: '/illustrator/gundam.html',
        },
      ],
    },
    certifications: 'Certifications',
    contact: {
      label: 'Contact',
      title: 'Let’s talk.',
      description: 'Open to technical collaboration, system architecture discussions, and meaningful engineering work.',
      name: 'Full name',
      email: 'Email',
      message: 'Message',
      send: 'Send message',
      sending: 'Sending...',
      sent: 'Message sent. Thank you.',
      error: 'Unable to send. Please try again.',
    },
  },
} as const

function useReveal() {
  const ref = useRef<HTMLElement>(null)
  useEffect(() => {
    const root = ref.current
    if (!root) return
    const elements = root.querySelectorAll('.reveal')
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible')
          observer.unobserve(entry.target)
        }
      }),
      { threshold: 0.12, rootMargin: '0px 0px -40px' },
    )
    elements.forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [ref])
  return ref
}

function useWinterSnow() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return

    const context = canvas.getContext('2d')
    if (!context) return

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduceMotion) return

    let width = 0
    let height = 0
    let animationFrame = 0
    let lastPointerTime = 0
    let sparks: Array<{
      x: number
      y: number
      vx: number
      vy: number
      radius: number
      life: number
      decay: number
    }> = []
    let flakes: Array<{
      x: number
      y: number
      radius: number
      speed: number
      drift: number
      phase: number
      opacity: number
    }> = []

    const resize = () => {
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 2)
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = Math.floor(width * pixelRatio)
      canvas.height = Math.floor(height * pixelRatio)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0)

      const targetCount = Math.min(150, Math.max(55, Math.floor((width * height) / 13000)))
      flakes = Array.from({ length: targetCount }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: 0.6 + Math.random() * 2.2,
        speed: 0.25 + Math.random() * 0.85,
        drift: 0.15 + Math.random() * 0.55,
        phase: Math.random() * Math.PI * 2,
        opacity: 0.25 + Math.random() * 0.55,
      }))
    }

    const addCursorSnow = (x: number, y: number) => {
      const now = performance.now()
      if (now - lastPointerTime < 48) return
      lastPointerTime = now

      for (let i = 0; i < 2; i++) {
        const angle = Math.random() * Math.PI * 2
        const speed = 0.15 + Math.random() * 0.35
        sparks.push({
          x: x + (Math.random() - 0.5) * 12,
          y: y + (Math.random() - 0.5) * 12,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 0.15,
          radius: 0.7 + Math.random() * 1.4,
          life: 1,
          decay: 0.018 + Math.random() * 0.018,
        })
      }
    }

    const addSnowBurst = (x: number, y: number) => {
      const count = window.innerWidth < 768 ? 14 : 24
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.25
        const speed = 1.2 + Math.random() * 2.8
        sparks.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 0.7,
          radius: 0.9 + Math.random() * 2.2,
          life: 1,
          decay: 0.012 + Math.random() * 0.012,
        })
      }
    }

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return
      addCursorSnow(event.clientX, event.clientY)
    }

    const handlePointerDown = (event: PointerEvent) => {
      addSnowBurst(event.clientX, event.clientY)
    }

    let previousTime = performance.now()
    const draw = (time: number) => {
      const elapsed = Math.min((time - previousTime) / 16.67, 2)
      previousTime = time
      context.clearRect(0, 0, width, height)

      for (const flake of flakes) {
        flake.y += flake.speed * elapsed
        flake.x += Math.sin(time * 0.0007 + flake.phase) * flake.drift * elapsed

        if (flake.y > height + 4) {
          flake.y = -4
          flake.x = Math.random() * width
        }
        if (flake.x > width + 4) flake.x = -4
        if (flake.x < -4) flake.x = width + 4

        context.beginPath()
        context.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2)
        context.fillStyle = `rgba(235, 247, 248, ${flake.opacity})`
        context.fill()
      }

      for (let i = sparks.length - 1; i >= 0; i--) {
        const spark = sparks[i]
        spark.x += spark.vx * elapsed
        spark.y += spark.vy * elapsed
        spark.vy += 0.018 * elapsed
        spark.life -= spark.decay * elapsed

        if (spark.life <= 0) {
          sparks.splice(i, 1)
          continue
        }

        context.beginPath()
        context.arc(spark.x, spark.y, spark.radius, 0, Math.PI * 2)
        context.fillStyle = `rgba(225, 242, 244, ${spark.life * 0.9})`
        context.fill()

        context.beginPath()
        context.arc(spark.x, spark.y, spark.radius * 3.2, 0, Math.PI * 2)
        context.fillStyle = `rgba(196, 162, 101, ${spark.life * 0.08})`
        context.fill()
      }

      animationFrame = window.requestAnimationFrame(draw)
    }

    resize()
    window.addEventListener('resize', resize)
    window.addEventListener('pointermove', handlePointerMove, { passive: true })
    window.addEventListener('pointerdown', handlePointerDown, { passive: true })
    animationFrame = window.requestAnimationFrame(draw)

    return () => {
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', handlePointerMove)
      window.removeEventListener('pointerdown', handlePointerDown)
      window.cancelAnimationFrame(animationFrame)
    }
  }, [])

  return ref
}

export default function Home() {
  const [language, setLanguage] = useState<'vi' | 'en'>('vi')
  const [contactStatus, setContactStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const [menuOpen, setMenuOpen] = useState(false)
  const mainRef = useReveal()
  const winterSnowRef = useWinterSnow()
  const t = translations[language]

  const submitContact = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setContactStatus('sending')
    const form = new FormData(event.currentTarget)
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.get('name'),
          email: form.get('email'),
          message: form.get('message'),
          language,
          timestamp: new Date().toISOString(),
        }),
      })
      if (!response.ok) throw new Error('Contact submission failed')
      event.currentTarget.reset()
      setContactStatus('sent')
    } catch {
      setContactStatus('error')
    }
  }

  const closeMenu = () => setMenuOpen(false)

  return (
    <main ref={mainRef} className="relative min-h-screen overflow-x-hidden bg-canvas text-ink">
      <div className="ambient-glow" aria-hidden="true" />
      <div className="grain-overlay" aria-hidden="true" />
      <canvas ref={winterSnowRef} className="winter-snow" aria-hidden="true" />

      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/[0.06] bg-canvas/85 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-[1400px] items-center justify-between px-5 md:h-20 md:px-10 lg:px-16">
          <a href="#top" className="font-display text-sm font-bold uppercase tracking-[0.22em] text-ink" aria-label="Lê Hồng Đức — home">
            LHD<span className="ml-1 text-accent">.</span>
          </a>

          <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary navigation">
            {[
              ['#about', t.nav.about],
              ['#experience', t.nav.experience],
              ['#expertise', t.nav.expertise],
              ['#projects', t.nav.projects],
              ['#contact', t.nav.contact],
            ].map(([href, label]) => (
              <a key={href} href={href} className="text-xs font-medium text-ink-muted transition-colors hover:text-ink">
                {label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <div className="flex items-center rounded-full border border-white/[0.08] p-1" aria-label="Language">
              {(['vi', 'en'] as const).map((locale) => (
                <button
                  key={locale}
                  type="button"
                  onClick={() => setLanguage(locale)}
                  className={`rounded-full px-2.5 py-1.5 text-[10px] font-bold uppercase tracking-widest transition ${
                    language === locale ? 'bg-accent/15 text-accent-light' : 'text-ink-faint hover:text-ink'
                  }`}
                  aria-pressed={language === locale}
                >
                  {locale}
                </button>
              ))}
            </div>
            <button
              type="button"
              className="flex h-9 w-9 items-center justify-center border border-white/[0.08] text-xs lg:hidden"
              onClick={() => setMenuOpen((open) => !open)}
              aria-expanded={menuOpen}
              aria-label="Toggle navigation"
            >
              {menuOpen ? '×' : '≡'}
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav className="border-t border-white/[0.06] bg-canvas px-5 py-5 lg:hidden" aria-label="Mobile navigation">
            <div className="grid gap-4">
              {[
                ['#about', t.nav.about],
                ['#experience', t.nav.experience],
                ['#expertise', t.nav.expertise],
                ['#projects', t.nav.projects],
                ['#contact', t.nav.contact],
              ].map(([href, label]) => (
                <a key={href} href={href} onClick={closeMenu} className="font-display text-sm font-semibold text-ink-muted">
                  {label}
                </a>
              ))}
            </div>
          </nav>
        )}
      </header>

      <section id="top" className="relative flex min-h-[760px] items-end pb-16 pt-32 md:min-h-screen md:pb-20">
        <div className="mx-auto w-full max-w-[1400px] px-5 md:px-10 lg:px-16">
          <div className="grid items-end gap-12 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <p className="section-label mb-7">{t.hero.greeting}</p>
              <h1 className="font-display text-[clamp(3.25rem,8vw,7.5rem)] font-extrabold leading-[0.86] tracking-[-0.055em]">
                <span className="block">{t.hero.title}</span>
                <span className="mt-3 block text-accent-light">{t.hero.accent}</span>
              </h1>
              <p className="mt-8 max-w-2xl text-sm font-medium uppercase leading-relaxed tracking-[0.16em] text-signal md:text-base">
                {t.hero.designation}
              </p>
              <p className="mt-6 max-w-2xl text-base leading-8 text-ink-muted md:text-lg">
                {t.hero.description}
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <a href="#about" className="btn-primary">
                  {t.hero.explore} <FaArrowDown className="ml-3 text-xs" />
                </a>
                <a href="https://github.com/ducklh" target="_blank" rel="noopener noreferrer" className="btn-ghost">
                  <FaGithub className="mr-3" /> {t.hero.github}
                </a>
                <a href="https://linkedin.com/in/duclehong" target="_blank" rel="noopener noreferrer" className="btn-ghost">
                  <FaLinkedin className="mr-3" /> {t.hero.linkedin}
                </a>
              </div>
            </div>

            <div className="lg:col-span-4">
              <div className="relative ml-auto w-full max-w-[320px]">
                <div className="relative mb-1 w-full overflow-hidden bg-transparent" style={{ height: '320px' }}>
                  <iframe
                    src="/illustrator/christmas-ascii.html"
                    title="Cảnh cây thông Giáng Sinh ASCII"
                    className="h-full w-full border-0"
                    loading="eager"
                  />
                </div>
                <div className="aspect-[4/5] overflow-hidden border border-white/[0.09] bg-canvas-elevated">
                  <Image
                    src="/avatar.jpg"
                    alt="Lê Hồng Đức"
                    width={640}
                    height={800}
                    className="h-full w-full object-cover grayscale-[15%]"
                    priority
                  />
                </div>
                <div className="absolute -bottom-3 -left-3 h-full w-full border border-accent/20 -z-10" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="border-t border-white/[0.06] py-24 md:py-32">
        <div className="mx-auto max-w-[1400px] px-5 md:px-10 lg:px-16">
          <div className="reveal grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-3">
              <p className="section-label">{t.about.label}</p>
              <p className="mt-4 text-xs text-ink-faint">01 / 07</p>
            </div>
            <div className="lg:col-span-9">
              <h2 className="section-title max-w-4xl">{t.about.title}</h2>
              <div className="mt-10 grid gap-8 md:grid-cols-2">
                <p className="text-base leading-8 text-ink-muted">{t.about.paragraph1}</p>
                <p className="text-base leading-8 text-ink-muted">{t.about.paragraph2}</p>
              </div>
            </div>
          </div>

          <div className="reveal mt-16 grid border-l border-t border-white/[0.06] md:grid-cols-3">
            {[
              [t.about.education, t.about.educationText],
              [t.about.experience, t.about.experienceText],
              [t.about.location, t.about.locationText],
            ].map(([label, value]) => (
              <div key={label} className="border-b border-r border-white/[0.06] p-7 md:p-9">
                <p className="section-label mb-5 text-[10px]">{label}</p>
                <p className="max-w-sm text-sm leading-7 text-ink-muted">{value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-white/[0.06] bg-canvas-elevated/50 py-24 md:py-32">
        <div className="mx-auto max-w-[1400px] px-5 md:px-10 lg:px-16">
          <div className="reveal mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="section-label mb-4">Principles</p>
              <h2 className="section-title">{t.philosophy.title}</h2>
            </div>
            <p className="max-w-md text-sm leading-7 text-ink-muted">{t.philosophy.intro}</p>
          </div>
          <div className="reveal grid border-l border-t border-white/[0.06] md:grid-cols-2 lg:grid-cols-4">
            {t.philosophy.items.map(([number, title, description]) => (
              <article key={number} className="min-h-[230px] border-b border-r border-white/[0.06] p-7 md:p-8">
                <p className="font-display text-xs font-bold text-accent">{number}</p>
                <h3 className="mt-12 font-display text-xl font-bold">{title}</h3>
                <p className="mt-4 text-sm leading-7 text-ink-muted">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="experience" className="border-t border-white/[0.06] py-24 md:py-32">
        <div className="mx-auto max-w-[1400px] px-5 md:px-10 lg:px-16">
          <div className="reveal mb-14">
            <p className="section-label mb-4">{t.experience.label}</p>
            <h2 className="section-title">{t.experience.title}</h2>
          </div>
          <div className="border-t border-white/[0.08]">
            {t.experience.roles.map((role, index) => (
              <article key={role.company} className="reveal grid gap-6 border-b border-white/[0.08] py-9 md:grid-cols-12 md:py-12">
                <div className="md:col-span-2">
                  <p className="font-display text-xs font-bold text-ink-faint">{String(index + 1).padStart(2, '0')}</p>
                  {'current' in role && role.current && (
                    <p className="mt-3 inline-block text-[10px] font-bold uppercase tracking-widest text-signal">
                      {language === 'vi' ? 'Hiện tại' : 'Current'}
                    </p>
                  )}
                </div>
                <div className="md:col-span-4">
                  <h3 className="font-display text-xl font-bold md:text-2xl">{role.title}</h3>
                  <p className="mt-2 text-sm font-medium text-accent">{role.company}</p>
                  <time className="mt-4 block text-xs uppercase tracking-[0.14em] text-ink-faint">{role.period}</time>
                </div>
                <div className="md:col-span-6">
                  <p className="max-w-2xl text-sm leading-7 text-ink-muted">{role.description}</p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {role.tags.map((tag) => (
                      <span key={tag} className="border border-white/[0.08] px-3 py-1.5 text-xs text-ink-muted">{tag}</span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="expertise" className="border-t border-white/[0.06] bg-canvas-elevated/50 py-24 md:py-32">
        <div className="mx-auto max-w-[1400px] px-5 md:px-10 lg:px-16">
          <div className="reveal mb-14">
            <p className="section-label mb-4">{t.expertise.label}</p>
            <h2 className="section-title">{t.expertise.title}</h2>
          </div>
          <div className="reveal grid border-l border-t border-white/[0.06] md:grid-cols-2 lg:grid-cols-3">
            {t.expertise.groups.map(([title, skills], index) => (
              <article key={title} className="border-b border-r border-white/[0.06] p-7 md:p-9">
                <div className="mb-10 flex items-center justify-between">
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-accent">{String(index + 1).padStart(2, '0')}</p>
                  <div className="h-px w-10 bg-white/[0.12]" />
                </div>
                <h3 className="font-display text-lg font-bold">{title}</h3>
                <div className="mt-5 flex flex-wrap gap-x-4 gap-y-2">
                  {skills.map((skill) => (
                    <span key={skill} className="text-sm text-ink-muted">{skill}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>

          <div className="reveal mt-10">
            <p className="section-label mb-5">{t.certifications}</p>
            <div className="grid gap-px overflow-hidden border border-white/[0.06] bg-white/[0.06] md:grid-cols-2">
              {['Professional Scrum Master I', 'Professional Scrum Master II'].map((certificate) => (
                <div key={certificate} className="flex items-center justify-between bg-canvas p-6 md:p-8">
                  <p className="font-display text-sm font-bold md:text-base">{certificate}</p>
                  <span className="text-xs text-ink-faint">2024</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="projects" className="border-t border-white/[0.06] py-24 md:py-32">
        <div className="mx-auto max-w-[1400px] px-5 md:px-10 lg:px-16">
          <div className="reveal mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="section-label mb-4">{t.projects.label}</p>
              <h2 className="section-title">{t.projects.title}</h2>
            </div>
            <p className="max-w-md text-sm leading-7 text-ink-muted">{t.projects.description}</p>
          </div>

          <div className="grid gap-px overflow-hidden border border-white/[0.06] bg-white/[0.06] md:grid-cols-2">
            {t.projects.items.map((project, index) => (
              <article key={project.title} className="reveal flex min-h-[310px] flex-col justify-between bg-canvas p-7 md:p-9">
                <div className="flex items-start justify-between">
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-accent">{project.type}</p>
                  <p className="font-display text-xs font-bold text-ink-faint">{String(index + 1).padStart(2, '0')}</p>
                </div>
                <div>
                  <h3 className="font-display text-xl font-bold md:text-2xl">{project.title}</h3>
                  <p className="mt-4 max-w-xl text-sm leading-7 text-ink-muted">{project.description}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span key={tag} className="border border-white/[0.08] px-2.5 py-1 text-[11px] text-ink-faint">{tag}</span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>


      <section id="contact" className="border-t border-white/[0.06] bg-canvas-elevated/50 py-24 md:py-32">
        <div className="mx-auto max-w-[1400px] px-5 md:px-10 lg:px-16">
          <div className="reveal grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="section-label mb-4">{t.contact.label}</p>
              <h2 className="section-title">{t.contact.title}</h2>
              <p className="mt-7 max-w-md text-base leading-8 text-ink-muted">{t.contact.description}</p>
              <div className="mt-10 space-y-4">
                <a href="mailto:duclh.tech@gmail.com" className="flex items-center gap-4 text-sm text-ink-muted hover:text-ink">
                  <FaEnvelope className="text-accent" /> duclh.tech@gmail.com
                </a>
                <a href="tel:+84865957009" className="flex items-center gap-4 text-sm text-ink-muted hover:text-ink">
                  <FaPhone className="text-accent" /> +84 865 957 009
                </a>
                <p className="flex items-center gap-4 text-sm text-ink-muted">
                  <FaMapMarkerAlt className="text-accent" /> {t.about.locationText}
                </p>
              </div>
            </div>

            <div className="lg:col-span-7">
              <form className="border border-white/[0.08] p-6 md:p-9" onSubmit={submitContact}>
                <div className="grid gap-6 md:grid-cols-2">
                  <label className="section-label">
                    {t.contact.name}
                    <input name="name" required className="mt-3 w-full border border-white/[0.08] bg-white/[0.02] px-4 py-3.5 text-sm font-normal normal-case tracking-normal text-ink outline-none transition focus:border-accent/50" />
                  </label>
                  <label className="section-label">
                    {t.contact.email}
                    <input name="email" type="email" required className="mt-3 w-full border border-white/[0.08] bg-white/[0.02] px-4 py-3.5 text-sm font-normal normal-case tracking-normal text-ink outline-none transition focus:border-accent/50" />
                  </label>
                </div>
                <label className="section-label mt-6 block">
                  {t.contact.message}
                  <textarea name="message" required rows={5} className="mt-3 w-full resize-none border border-white/[0.08] bg-white/[0.02] px-4 py-3.5 text-sm font-normal normal-case leading-7 tracking-normal text-ink outline-none transition focus:border-accent/50" />
                </label>
                <button type="submit" className="btn-primary mt-6 w-full" disabled={contactStatus === 'sending'}>
                  {contactStatus === 'sending' ? t.contact.sending : t.contact.send}
                </button>
                {contactStatus === 'sent' && <p className="mt-4 text-sm text-signal">{t.contact.sent}</p>}
                {contactStatus === 'error' && <p className="mt-4 text-sm text-rose-400">{t.contact.error}</p>}
              </form>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/[0.06] py-10">
        <div className="mx-auto flex max-w-[1400px] flex-col items-center justify-between gap-5 px-5 md:flex-row md:px-10 lg:px-16">
          <p className="text-xs text-ink-faint">© 2026 Lê Hồng Đức</p>
          <div className="flex items-center gap-5">
            <a href="https://github.com/ducklh" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="text-ink-faint transition hover:text-accent">
              <FaGithub />
            </a>
            <a href="https://linkedin.com/in/duclehong" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="text-ink-faint transition hover:text-accent">
              <FaLinkedin />
            </a>
            <a href="mailto:duclh.tech@gmail.com" aria-label="Email" className="text-ink-faint transition hover:text-accent">
              <FaEnvelope />
            </a>
          </div>
        </div>
      </footer>
    </main>
  )
}
