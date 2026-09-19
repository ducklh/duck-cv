'use client'
import Image from 'next/image'
import { FaGithub, FaLinkedin, FaEnvelope, FaPhone, FaMapMarkerAlt, FaGlobe } from 'react-icons/fa'
import { useState, useEffect, useRef } from 'react'

// Language data
const translations = {
  vi: {
    hero: {
      greeting: "Xin chào, tôi là",
      title: "Software Developer | Technical Team Lead | System Optimization Specialist",
      learnMore: "Tìm hiểu thêm",
      contact: "Liên hệ"
    },
    about: {
      title: "Về tôi",
      story: "Câu chuyện của tôi",
      story1: "Tôi là một Kỹ sư Phát triển Phần mềm đam mê và Trưởng nhóm Kỹ thuật (Technical Team Lead), chuyên sâu về tối ưu hóa hệ thống, thiết kế kiến trúc backend nâng cao và triển khai các ứng dụng doanh nghiệp (Enterprise) hiệu suất cao. Với tư duy giải quyết vấn đề thực tế, tôi tập trung vào việc quản lý đội ngũ, chuẩn hóa quy trình và cung cấp giải pháp kỹ thuật có độ tin cậy vượt trội.",
      story2: "Tôi không ngừng nghiên cứu các phương pháp phát triển hiện đại, tích hợp AI tự động hóa và đảm bảo khả năng mở rộng (scalability) tối đa cho hệ thống. Sở hữu kinh nghiệm dày dặn với hệ sinh thái Java/Spring, hệ thống dữ liệu lớn và các kiến trúc Full-stack linh hoạt, tôi luôn hướng tới việc xây dựng các sản phẩm phần mềm bền vững và chuẩn mực.",
      education: "Giáo dục",
      educationText: "Kỹ sư Công nghệ Thông tin - Đại học Công nghệ Thông tin và Truyền thông Việt - Hàn (2019-2024)",
      experience: "Kinh nghiệm",
      experienceText: "4+ năm phát triển phần mềm và dẫn dắt đội ngũ kỹ thuật",
      location: "Vị trí",
      locationText: "Đà Nẵng, Việt Nam"
    },
    experience: {
      title: "Kinh nghiệm làm việc",
      javaBackend: {
        title: "Java Backend Developer",
        company: "ARCH Vietnam",
        period: "Tháng 4/2025 - Hiện tại",
        description: "Phát triển và bảo trì các hệ thống Enterprise cốt lõi cho các tập đoàn lớn toàn cầu. Làm việc chuyên sâu với đa dạng phiên bản Java (Java 5, 8, 17) trên nền tảng Spring Framework. Thiết kế kiến trúc dữ liệu tối ưu, cải tiến mã nguồn cũ (Legacy Code) và viết Unit Tests nghiêm ngặt nhằm đảm bảo hệ thống vận hành liên tục, ổn định và dễ dàng bảo trì nâng cấp."
      },
      fullStack: {
        title: "Full Stack Developer & Team Lead",
        company: "Techzen Company Limited",
        period: "Tháng 12/2023 - Tháng 3/2025",
        description: "Đảm nhiệm vai trò kép: kiến trúc sư Backend kiêm Trưởng nhóm kỹ thuật. Chịu trách nhiệm thiết kế hệ thống có khả năng chịu tải tốt, phân rã bài toán kỹ thuật và điều phối tiến độ đội ngũ phát triển. Trực tiếp tích hợp và triển khai các công nghệ tiên tiến nhất vào chuỗi dự án nội bộ lẫn các sản phẩm may đo riêng cho khách hàng doanh nghiệp."
      },
      backend: {
        title: "Backend Developer",
        company: "DIFI Soft",
        period: "Tháng 4/2022 - Tháng 11/2023",
        description: "Tham gia phát triển lõi hệ thống dự án Paave.io - nền tảng công nghệ tài chính, đầu tư tích hợp sàn giao dịch thực và giả lập. Xây dựng, tối ưu hóa hệ thống APIs bảo mật cao, xử lý đồng bộ luồng dữ liệu thời gian thực (Real-time data stream) và tích hợp các giải pháp xác thực bảo mật."
      },
      intern: {
        title: "Intern",
        company: "NCC ASIA",
        period: "Tháng 10 - Tháng 12/2021",
        description: "Thực tập và làm quen với quy trình phát triển dự án thực tế. Tham gia xây dựng hệ thống thương mại điện tử bằng NodeJS (Backend) và ReactJS (Frontend)."
      }
    },
    skills: {
      title: "Kỹ năng kỹ thuật",
      backend: "Backend",
      frontend: "Frontend & Mobile",
      databases: "Databases & DevOps",
      devops: "DevOps & Tools",
      additional: "Kỹ năng bổ sung",
      aiRealtime: "AI & Realtime",
      devopsCloud: "DevOps & Cloud",
      certifications: "Chứng chỉ"
    },
    projects: {
      title: "Dự án nổi bật",
      toppan: {
        title: "TOPPAN Enterprise System",
        description: "Hệ thống quản lý và vận hành quy mô lớn cho tập đoàn TOPPAN Nhật Bản, tập trung vào việc chuẩn hóa quy trình dữ liệu phức tạp và nâng cao tính bảo mật.",
        type: "International Enterprise Project"
      },
      kobelco: {
        title: "KOBELCO IBM Integration",
        description: "Dự án tích hợp hệ thống quy mô lớn phối hợp cùng KOBELCO và IBM, xây dựng các cổng kết nối dữ liệu an toàn, xử lý nghiệp vụ doanh nghiệp đa tầng.",
        type: "Enterprise Integration"
      },
      techzai: {
        title: "Techzai - Internal Systems",
        description: "Hệ thống quản trị doanh nghiệp nội bộ tích hợp toàn diện: chấm công thông minh, quản lý chi phí trực quan, đánh giá hiệu suất (KPIs) và cơ chế thưởng tự động.",
        type: "Internal ERP Project"
      },
      smartchat: {
        title: "Smartchat - AI Messaging",
        description: "Nền tảng giao tiếp thời gian thực thế hệ mới tích hợp Trí tuệ nhân tạo (AI), hỗ trợ dịch thuật tự động đa ngôn ngữ và xử lý ngôn ngữ tự nhiên sâu.",
        type: "AI Platform"
      },
      paave: {
        title: "Paave.io - Investment Platform",
        description: "Nền tảng công nghệ tài chính cao cấp tích hợp giao dịch chứng khoán thực tế và giả lập, xử lý luồng dữ liệu thị trường biến động theo thời gian thực.",
        type: "Fintech Platform"
      }
    },
    creative: {
      title: "Phòng thí nghiệm sáng tạo",
      subtitle: "Khi kỹ thuật gặp thẩm mỹ & trí tưởng tượng",
      description: "Ngoài các dự án doanh nghiệp, tôi dành thời gian xây dựng các dự án trực quan hóa tương tác — nơi thuật toán, vật lý, đồ họa 3D và thẩm mỹ hội tụ. Đó là cách tôi giải tỏa căng thẳng, đồng thời rèn luyện tư duy giải quyết vấn đề dưới góc độ sáng tạo.",
      openDemo: "Mở bản thử nghiệm",
      newTab: "(tab mới)",
      projects: {
        gravity: {
          title: "N-Body Gravitational Simulator",
          type: "Physics Visualization · Canvas 2D",
          description: "Mô phỏng hệ hấp dẫn N-thể với camera tự động theo dõi tâm, quỹ đạo vectơ, hiệu ứng âm thanh theo vật lý và 11 ngôn ngữ. Hệ sinh mặt trời mẫu, tự dọn dẹp thiên thể văng xa, và hỗ trợ kéo thả chụm/xòe trên mobile.",
          tags: ["Canvas API", "Physics Engine", "Web Audio", "Mobile Touch"]
        },
        koi: {
          title: "Zen Aquatic Ecosystem",
          type: "Procedural Animation · WebGL + Canvas",
          description: "Hồ cá Koi 40+ con với 6 giống khác nhau (Kohaku, Ogon, Sanke, Shiro Utsuri…), thuật toán Boids cho 2 đàn cá kim bay theo đàn, shader WebGL tạo hiệu ứng gợn sáng caustic dưới nước, và cánh hoa đào rơi tương tác gợn sóng.",
          tags: ["WebGL Shader", "Boids Algorithm", "Inverse Kinematics", "Flocking AI"]
        },
        whale: {
          title: "Blue Whale: 3D Geometric Blueprint",
          type: "Low-Poly Modeling · Three.js",
          description: "Mô hình 3D cá voi xanh được dựng bằng kỹ thuật bản vẽ kỹ thuật: lưới tam giác thấp, đỉnh vertex được chú giải S0/P1/D1/V1, kim tự tháp dựng hình S.ABCD và hệ trục tọa độ Wx-Wy-Wz phong cách nhà thiết kế. Hỗ trợ chế độ nét khung, đổ bóng và góc xoay tự do.",
          tags: ["Three.js", "Axonometric Projection", "Vertex Annotation", "Wireframe CAD"]
        },
        gundam: {
          title: "RX-78-2 Gundam: 3D Technical Drafting",
          type: "Parametric CAD · Three.js Blueprint",
          description: "Mô hình kỹ thuật Gundam RX-78-2 theo lối vẽ CAD: tách rời 12 cụm lắp ráp (head, torso, arms, legs, backpack), nổ lắp ráp (exploded view) bằng thanh trượt, 4 giao diện bản vẽ (blueprint cổ điển, chì graphite, cyber neon, trắng đảo), hệ điểm biến mất perspectivist và 4 góc chiếu nhanh.",
          tags: ["Parametric Modeling", "Exploded Assembly", "Vanishing Point", "4 Themed Palettes"]
        }
      }
    },
    contact: {
      title: "Liên hệ",
      subtitle: "Hãy liên hệ với tôi",
      description: "Tôi luôn sẵn sàng thảo luận về các cơ hội hợp tác, dự án Enterprise mới, hoặc đơn giản là trao đổi sâu hơn về kiến trúc công nghệ. Kết nối với tôi ngay!",
      name: "Họ tên",
      email: "Email",
      message: "Tin nhắn",
      namePlaceholder: "Nhập họ tên của bạn",
      emailPlaceholder: "your.email@example.com",
      messagePlaceholder: "Nhập tin nhắn của bạn...",
      sendButton: "Gửi tin nhắn"
    },
    footer: {
      copyright: "© 2026 Lê Hồng Đức. Next.js và Tailwind CSS"
    }
  },
  en: {
    hero: {
      greeting: "Hello, I'm",
      title: "Software Developer | Technical Team Lead | System Optimization Specialist",
      learnMore: "Learn More",
      contact: "Contact"
    },
    about: {
      title: "About Me",
      story: "My Story",
      story1: "I am a passionate Software Engineer and Technical Team Lead specializing in deep system optimization, high-end backend architectural design, and the deployment of scalable enterprise applications. With a practical, problem-solving mindset, I focus on mentoring engineering teams, standardizing workflows, and delivering highly resilient technical architectures.",
      story2: "I continuously explore modern engineering methodologies, integrate AI automation utilities, and ensure system-wide scalability. Backed by solid experience in the Java/Spring ecosystem, heavy database fine-tuning, and robust full-stack workflows, my goal is always to deliver sustainable, production-grade products.",
      education: "Education",
      educationText: "Bachelor of Information Technology - University of Information and Communication Technology Vietnam-Korea (2019-2024)",
      experience: "Experience",
      experienceText: "4+ years of professional software development and engineering team leadership",
      location: "Location",
      locationText: "Da Nang, Vietnam"
    },
    experience: {
      title: "Work Experience",
      javaBackend: {
        title: "Java Backend Developer",
        company: "ARCH Vietnam",
        period: "April 2025 - Present",
        description: "Developing and engineering core enterprise systems for prominent global corporations. Working deeply with multiple Java versions (Java 5, 8, 17) on the Spring Framework. Designing optimized database schemas, modernizing large-scale legacy codebases, and implementing rigid Unit Testing suites to guarantee high availability and effortless system maintainability."
      },
      fullStack: {
        title: "Full Stack Developer & Team Lead",
        company: "Techzen Company Limited",
        period: "December 2023 - March 2025",
        description: "Served in a dual capacity as both lead Backend Architect and Technical Team Leader. Accountable for high-load system design, breaking down technical complexities, and managing cross-functional delivery timelines. Directly integrated cutting-edge technologies into both internal solutions and bespoke software for enterprise clients."
      },
      backend: {
        title: "Backend Developer",
        company: "DIFI Soft",
        period: "April 2022 - November 2023",
        description: "Contributed to the core infrastructure of Paave.io—a high-performance fintech and investment platform integrating real and simulated asset trading. Built and optimized highly secured APIs, managed real-time data streaming pipelines, and resolved complex authorization workflows."
      },
      intern: {
        title: "Intern",
        company: "NCC ASIA",
        period: "October - December 2021",
        description: "Gained early industry experience in a professional software development cycle. Assisted in building an e-commerce platform using NodeJS for the backend and ReactJS for the frontend."
      }
    },
    skills: {
      title: "Technical Skills",
      backend: "Backend",
      frontend: "Frontend & Mobile",
      databases: "Databases & DevOps",
      devops: "DevOps & Tools",
      additional: "Additional Skills",
      aiRealtime: "AI & Realtime",
      devopsCloud: "DevOps & Cloud",
      certifications: "Certifications"
    },
    projects: {
      title: "Featured Projects",
      toppan: {
        title: "TOPPAN Enterprise System",
        description: "Large-scale management and operational infrastructure engineered for TOPPAN Japan, focusing on complex data pipeline standardization and rigorous security standards.",
        type: "International Enterprise Project"
      },
      kobelco: {
        title: "KOBELCO IBM Integration",
        description: "A major multi-party integration initiative in collaboration with KOBELCO and IBM, delivering highly secure data gateways and multi-tier business logic processing.",
        type: "Enterprise Integration"
      },
      techzai: {
        title: "Techzai - Internal Systems",
        description: "A comprehensive internal ERP system featuring smart automated timekeeping, visual expense monitoring, performance reviews (KPIs), and automated reward mechanisms.",
        type: "Internal ERP Project"
      },
      smartchat: {
        title: "Smartchat - AI Messaging",
        description: "A next-generation real-time messaging solution powered by AI, supporting multi-language automated translation and deep natural language processing.",
        type: "AI Platform"
      },
      paave: {
        title: "Paave.io - Investment Platform",
        description: "A premium fintech architecture blending real-market and simulated asset trading, designed to process high-frequency real-time market data streams.",
        type: "Fintech Platform"
      }
    },
    creative: {
      title: "Creative Lab",
      subtitle: "Where engineering meets aesthetics & imagination",
      description: "Beyond enterprise deliverables, I build interactive visualization studies — spaces where algorithms, physics, 3D graphics, and visual craft converge. A personal workshop to decompress while training problem-solving instincts through a more creative lens.",
      openDemo: "Open interactive demo",
      newTab: "(new tab)",
      projects: {
        gravity: {
          title: "N-Body Gravitational Simulator",
          type: "Physics Visualization · Canvas 2D",
          description: "A real-time N-body gravity sandbox with auto-tracking sun camera, orbital trail vectors, physics-driven audio, and a 11-language UI. Ships with a preset solar system, auto-culling for distant bodies, and pinch-zoom / drag-to-shoot controls on touch devices.",
          tags: ["Canvas API", "Physics Engine", "Web Audio", "Mobile Touch"]
        },
        koi: {
          title: "Zen Aquatic Ecosystem",
          type: "Procedural Animation · WebGL + Canvas",
          description: "A living koi pond with 40+ fish across 6 varieties (Kohaku, Ogon, Sanke, Shiro Utsuri…), Boids flocking AI for two independent minnow schools, WebGL fragment shaders for volumetric caustic lighting, and falling peach petals that spawn ripples on contact.",
          tags: ["WebGL Shader", "Boids Algorithm", "Inverse Kinematics", "Flocking AI"]
        },
        whale: {
          title: "Blue Whale: 3D Geometric Blueprint",
          type: "Low-Poly Modeling · Three.js",
          description: "A blue whale reconstructed as a technical drafting study: low-poly triangular mesh with S0/P1/D1/V1 vertex callouts, construction pyramid S.ABCD plus Wx-Wy-Wz coordinate triad in classical draftsperson style. Toggles for wireframe, shaded facets, labels, and orbit camera.",
          tags: ["Three.js", "Axonometric Projection", "Vertex Annotation", "Wireframe CAD"]
        },
        gundam: {
          title: "RX-78-2 Gundam: 3D Technical Drafting",
          type: "Parametric CAD · Three.js Blueprint",
          description: "RX-78-2 Gundam modeled as a parametric CAD blueprint: 12 independently addressable assemblies, live exploded-view slider, four blueprint aesthetics (Classic Navy, Graphite Pencil, Cyber Neon Holo, Inverted White), perspective vanishing-point pyramid, and quick-view angle presets.",
          tags: ["Parametric Modeling", "Exploded Assembly", "Vanishing Point", "4 Themed Palettes"]
        }
      }
    },
    contact: {
      title: "Contact",
      subtitle: "Get in Touch",
      description: "I'm always open to discussing strategic collaboration opportunities, new large-scale enterprise projects, or deep-diving into tech architectures. Let's connect!",
      name: "Full Name",
      email: "Email",
      message: "Message",
      namePlaceholder: "Enter your full name",
      emailPlaceholder: "your.email@example.com",
      messagePlaceholder: "Enter your message...",
      sendButton: "Send Message"
    },
    footer: {
      copyright: "© 2026 Le Hong Duc. Built with Next.js and Tailwind CSS"
    }
  }
};

function useScrollReveal() {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const root = ref.current
    if (!root) return

    const elements = root.querySelectorAll('.reveal')
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    )

    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return ref
}

function SkillTags({ skills }: { skills: string[] }) {
  return (
    <div className="flex flex-wrap gap-2">
      {skills.map((skill) => (
        <span key={skill} className="tag-chip">{skill}</span>
      ))}
    </div>
  )
}

export default function Home() {
  const [language, setLanguage] = useState('vi')
  const t = translations[language as keyof typeof translations]
  const mainRef = useScrollReveal()
  const [contactName, setContactName] = useState('')
  const [contactEmail, setContactEmail] = useState('')
  const [contactMessage, setContactMessage] = useState('')
  const [sending, setSending] = useState(false)
  const [sendStatus, setSendStatus] = useState<string | null>(null)

  const experienceItems = [
    {
      key: 'javaBackend',
      tags: ['Java', 'Spring Framework', 'Unit Testing', 'Enterprise Solutions'],
      offset: 'lg:col-start-2 lg:col-span-5',
    },
    {
      key: 'fullStack',
      tags: ['Team Leadership', 'System Design', 'Full Stack', 'Project Management'],
      offset: 'lg:col-start-1 lg:col-span-6',
    },
    {
      key: 'backend',
      tags: ['API Development', 'Real-time Data', 'Fintech', 'Trading Platform'],
      offset: 'lg:col-start-3 lg:col-span-5',
    },
    {
      key: 'intern',
      tags: ['NodeJS', 'ReactJS', 'E-commerce'],
      offset: 'lg:col-start-1 lg:col-span-4',
    },
  ] as const

  const projectItems = [
    {
      key: 'toppan',
      slug: 'TOPPAN',
      tags: ['Java', 'Spring Framework', 'Enterprise', 'Legacy Code'],
      layout: 'lg:col-span-7',
      gradient: 'from-accent/25 via-canvas-muted to-white/[0.03]',
      variant: 'hero' as const,
    },
    {
      key: 'kobelco',
      slug: 'KOBELCO',
      tags: ['Enterprise Integration', 'IBM', 'Java', 'Spring'],
      layout: 'lg:col-span-6 lg:col-start-1',
      gradient: 'from-white/[0.06] via-canvas-muted to-accent/15',
      variant: 'compact' as const,
    },
    {
      key: 'techzai',
      slug: 'Techzai',
      tags: ['Team Lead', 'Java', 'Spring Boot'],
      layout: 'lg:col-span-6 lg:col-start-7',
      gradient: 'from-accent/20 via-canvas-muted to-signal/10',
      variant: 'hero' as const,
    },
    {
      key: 'smartchat',
      slug: 'Smartchat',
      tags: ['Team Lead', 'AI', 'Real-time'],
      layout: 'lg:col-span-5 lg:col-start-1',
      gradient: 'from-signal/15 via-canvas-muted to-accent/10',
      variant: 'compact' as const,
    },
    {
      key: 'paave',
      slug: 'Paave.io',
      tags: ['Backend', 'Trading', 'Real-time'],
      layout: 'lg:col-span-7 lg:col-start-3',
      gradient: 'from-white/[0.04] via-canvas-muted to-accent/15',
      variant: 'split' as const,
    },
  ] as const

  const creativeItems = [
    {
      key: 'gravity',
      slug: 'GRAVITY',
      href: '/illustrator/space.html',
      tags: t.creative.projects.gravity.tags,
      layout: 'lg:col-span-7',
      gradient: 'from-yellow-500/15 via-canvas-muted to-sky-400/10',
      variant: 'hero' as const,
    },
    {
      key: 'whale',
      slug: 'WHALE',
      href: '/illustrator/whale.html',
      tags: t.creative.projects.whale.tags,
      layout: 'lg:col-span-5 lg:col-start-1',
      gradient: 'from-amber-50/10 via-canvas-muted to-stone-400/10',
      variant: 'compact' as const,
    },
    {
      key: 'koi',
      slug: 'KOI',
      href: '/illustrator/fish.html',
      tags: t.creative.projects.koi.tags,
      layout: 'lg:col-span-5 lg:col-start-8',
      gradient: 'from-teal-400/15 via-canvas-muted to-rose-300/10',
      variant: 'compact' as const,
    },
    {
      key: 'gundam',
      slug: 'GUNDAM',
      href: '/illustrator/gundam.html',
      tags: t.creative.projects.gundam.tags,
      layout: 'lg:col-span-7 lg:col-start-3',
      gradient: 'from-sky-400/20 via-canvas-muted to-cyan-500/10',
      variant: 'hero' as const,
    },
  ] as const

  return (
    <main ref={mainRef} className="relative min-h-screen bg-canvas text-ink overflow-x-hidden">
      <div className="ambient-glow" aria-hidden="true" />
      <div className="grain-overlay" aria-hidden="true" />

      {/* Language Switcher */}
      <div className="fixed top-6 right-6 md:top-8 md:right-10 z-[60]">
        <div className="glass-panel rounded-full px-2 py-2 flex items-center gap-1">
          <FaGlobe className="text-accent text-sm ml-2" />
          <button
            onClick={() => setLanguage('vi')}
            className={`px-4 py-1.5 rounded-full font-display text-xs font-semibold uppercase tracking-wider transition-all duration-300 ${language === 'vi'
              ? 'bg-accent/20 text-accent-light border border-accent/30'
              : 'text-ink-muted hover:text-ink'
              }`}
          >
            VI
          </button>
          <button
            onClick={() => setLanguage('en')}
            className={`px-4 py-1.5 rounded-full font-display text-xs font-semibold uppercase tracking-wider transition-all duration-300 ${language === 'en'
              ? 'bg-accent/20 text-accent-light border border-accent/30'
              : 'text-ink-muted hover:text-ink'
              }`}
          >
            EN
          </button>
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-end pb-20 md:pb-30 pt-32">
        <div className="mx-auto w-full max-w-[1400px] px-6 md:px-12 lg:px-20">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-end">
            <div className="lg:col-span-7 animate-fade-up">
              <p className="section-label mb-6">{t.hero.greeting}</p>
              <h1 className="font-display text-[clamp(2.75rem,7vw,6.5rem)] font-extrabold leading-[0.95] tracking-tight text-ink mb-8">
                Lê Hồng{' '}
                <span className="relative inline-block">
                  <span className="relative z-10 text-transparent bg-clip-text bg-gradient-to-r from-accent-light via-accent to-signal">
                    Đức
                  </span>
                  <span className="absolute -bottom-1 left-0 w-full h-px bg-gradient-to-r from-accent/60 to-transparent" />
                </span>
              </h1>
              <p className="max-w-xl text-sm md:text-base text-ink-muted leading-relaxed mb-12 font-light tracking-wide">
                {t.hero.title}
              </p>
              <div className="flex flex-wrap gap-4">
                <a href="#about" className="btn-primary">{t.hero.learnMore}</a>
                <a href="#contact" className="btn-ghost">{t.hero.contact}</a>
              </div>
            </div>

            <div className="lg:col-span-5 flex justify-start lg:justify-end animate-fade-in">
              <div className="relative group">
                <div className="absolute -inset-4 rounded-sm bg-gradient-to-br from-accent/10 via-transparent to-signal/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                <div className="relative w-56 h-72 md:w-64 md:h-80 lg:w-72 lg:h-96 overflow-hidden border border-white/[0.08]">
                  <Image
                    src="/avatar.jpg"
                    alt="Lê Hồng Đức"
                    width={288}
                    height={384}
                    className="w-full h-full object-cover grayscale-[20%] contrast-[1.05] transition-all duration-700 group-hover:grayscale-0 group-hover:scale-[1.03]"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-canvas/80 via-transparent to-transparent" />
                </div>
                <div className="absolute -bottom-3 -left-3 w-full h-full border border-accent/20 -z-10 transition-transform duration-500 group-hover:translate-x-1 group-hover:translate-y-1" />
              </div>
            </div>
          </div>

          <div className="mt-24 md:mt-32 flex items-center gap-6">
            <div className="h-px flex-1 bg-gradient-to-r from-transparent via-white/10 to-transparent" />
            <span className="font-display text-[10px] uppercase tracking-[0.3em] text-ink-faint">Scroll</span>
            <div className="h-px flex-1 bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 md:py-32 lg:py-40 border-t border-white/[0.04]">
        <div className="mx-auto w-full max-w-[1400px] px-6 md:px-12 lg:px-20">
          <div className="reveal mb-16 md:mb-24">
            <p className="section-label mb-4">01</p>
            <h2 className="section-title">{t.about.title}</h2>
          </div>

          <div className="grid lg:grid-cols-12 gap-16 lg:gap-20">
            <div className="lg:col-span-7 reveal reveal-delay-1">
              <div className="space-y-6">
                <p className="text-sm md:text-[15px] text-ink-muted leading-[1.9] font-light">
                  {t.about.story1}
                </p>
                <p className="text-sm md:text-[15px] text-ink-muted leading-[1.9] font-light">
                  {t.about.story2}
                </p>
              </div>
            </div>

            <div className="lg:col-span-4 lg:col-start-9 space-y-6 reveal reveal-delay-2">
              {[
                { label: t.about.education, text: t.about.educationText, num: 'A' },
                { label: t.about.experience, text: t.about.experienceText, num: 'B' },
                { label: t.about.location, text: t.about.locationText, num: 'C' },
              ].map((item) => (
                <div key={item.num} className="glass-panel-hover p-8 group">
                  <div className="flex items-start justify-between mb-5">
                    <span className="font-display text-[10px] uppercase tracking-[0.2em] text-accent/60 group-hover:text-accent transition-colors duration-300">
                      {item.num}
                    </span>
                    <div className="w-8 h-px bg-accent/30 mt-2 group-hover:w-12 transition-all duration-500" />
                  </div>
                  <h4 className="font-display text-lg font-semibold text-ink mb-3 tracking-tight">{item.label}</h4>
                  <p className="text-sm text-ink-muted leading-relaxed font-light">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section className="py-24 md:py-32 lg:py-40 bg-canvas-elevated/50 border-t border-white/[0.04]">
        <div className="mx-auto w-full max-w-[1400px] px-6 md:px-12 lg:px-20">
          <div className="reveal mb-16 md:mb-24 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div>
              <p className="section-label mb-4">02</p>
              <h2 className="section-title">{t.experience.title}</h2>
            </div>
            <p className="font-display text-xs uppercase tracking-[0.2em] text-ink-faint max-w-xs">
              {language === 'vi' ? '4 vị trí · 2019 — nay' : '4 roles · 2019 — present'}
            </p>
          </div>

          <div className="grid lg:grid-cols-8 gap-6 md:gap-8">
            {experienceItems.map((item, index) => {
              const exp = t.experience[item.key]
              return (
                <article
                  key={item.key}
                  className={`reveal reveal-delay-${Math.min(index + 1, 4)} glass-panel-hover p-8 md:p-10 lg:p-12 col-span-full ${item.offset}`}
                >
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-8">
                    <div>
                      <span className="font-display text-[10px] uppercase tracking-[0.25em] text-signal/70 mb-3 block">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <h3 className="font-display text-xl md:text-2xl font-bold text-ink tracking-tight">{exp.title}</h3>
                      <p className="font-display text-sm text-accent mt-1 tracking-wide">{exp.company}</p>
                    </div>
                    <time className="font-body text-xs text-ink-faint uppercase tracking-wider whitespace-nowrap md:pt-6">
                      {exp.period}
                    </time>
                  </div>
                  <p className="text-sm text-ink-muted leading-[1.85] font-light mb-8 max-w-2xl">
                    {exp.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <span key={tag} className="tag-chip-accent">{tag}</span>
                    ))}
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      {/* Skills Section — Bento Grid */}
      <section className="py-24 md:py-32 lg:py-40 border-t border-white/[0.04]">
        <div className="mx-auto w-full max-w-[1400px] px-6 md:px-12 lg:px-20">
          <div className="reveal mb-16 md:mb-24">
            <p className="section-label mb-4">03</p>
            <h2 className="section-title">{t.skills.title}</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-4 md:gap-5 auto-rows-auto">
            {/* Backend — large bento cell */}
            <div className="reveal reveal-delay-1 glass-panel-hover p-8 md:p-10 lg:col-span-5 lg:row-span-2">
              <div className="flex items-center justify-between mb-8">
                <h3 className="font-display text-xl md:text-2xl font-bold text-ink tracking-tight">{t.skills.backend}</h3>
                <span className="font-display text-4xl font-bold text-white/[0.04]">01</span>
              </div>
              <SkillTags skills={['Java (Spring Boot)', 'NestJS', 'Laravel', 'Python']} />
              <p className="mt-8 text-xs text-ink-faint leading-relaxed font-light uppercase tracking-wider">
                {language === 'vi' ? 'Hệ sinh thái server-side & kiến trúc' : 'Server-side ecosystem & architecture'}
              </p>
            </div>

            {/* Frontend */}
            <div className="reveal reveal-delay-2 glass-panel-hover p-8 md:p-10 lg:col-span-4">
              <div className="flex items-center justify-between mb-8">
                <h3 className="font-display text-lg md:text-xl font-bold text-ink tracking-tight">{t.skills.frontend}</h3>
                <span className="font-display text-3xl font-bold text-white/[0.04]">02</span>
              </div>
              <SkillTags skills={['ReactJS', 'Vue.js', 'Angular', 'Flutter']} />
            </div>

            {/* Databases */}
            <div className="reveal reveal-delay-3 glass-panel-hover p-8 md:p-10 lg:col-span-3">
              <div className="flex items-center justify-between mb-8">
                <h3 className="font-display text-lg font-bold text-ink tracking-tight">{t.skills.databases}</h3>
                <span className="font-display text-3xl font-bold text-white/[0.04]">03</span>
              </div>
              <SkillTags skills={['MySQL', 'MongoDB', 'Redis', 'Firebase']} />
            </div>

            {/* DevOps */}
            <div className="reveal reveal-delay-1 glass-panel-hover p-8 md:p-10 lg:col-span-7">
              <div className="flex items-center justify-between mb-8">
                <h3 className="font-display text-lg md:text-xl font-bold text-ink tracking-tight">{t.skills.devops}</h3>
                <span className="font-display text-3xl font-bold text-white/[0.04]">04</span>
              </div>
              <SkillTags skills={['Docker', 'Git', 'Jira', 'IntelliJ IDEA']} />
            </div>

            {/* Additional Skills — full width bento row */}
            <div className="reveal reveal-delay-2 glass-panel p-8 md:p-10 lg:col-span-12 mt-4 md:mt-8">
              <p className="section-label mb-6">{t.skills.additional}</p>
              <div className="grid md:grid-cols-2 gap-8 md:gap-12">
                <div>
                  <h4 className="font-display text-base font-semibold text-ink mb-5 tracking-tight">{t.skills.aiRealtime}</h4>
                  <SkillTags skills={['OpenAI', 'Web Speech API', 'Socket.IO', 'Kafka', 'LLM']} />
                </div>
                <div>
                  <h4 className="font-display text-base font-semibold text-ink mb-5 tracking-tight">{t.skills.devopsCloud}</h4>
                  <SkillTags skills={['Webhook', 'S3 Bucket', 'Liquibase', 'Bitbucket']} />
                </div>
              </div>
            </div>

            {/* Certifications */}
            <div className="reveal reveal-delay-3 lg:col-span-12 mt-4 md:mt-8">
              <p className="section-label mb-8">{t.skills.certifications}</p>
              <div className="grid md:grid-cols-2 gap-5">
                {[
                  { title: 'Professional Scrum Master I', year: '2024' },
                  { title: 'Professional Scrum Master II', year: '2024' },
                ].map((cert) => (
                  <div key={cert.title} className="glass-panel-hover p-8 md:p-10 flex items-center gap-8 group">
                    <div className="flex-shrink-0 w-16 h-16 border border-accent/30 flex items-center justify-center transition-all duration-500 group-hover:border-accent group-hover:bg-accent/5">
                      <span className="font-display text-sm font-bold text-accent tracking-wider">PSM</span>
                    </div>
                    <div>
                      <h4 className="font-display text-lg font-semibold text-ink tracking-tight mb-1">{cert.title}</h4>
                      <p className="text-xs text-ink-faint uppercase tracking-widest">{cert.year}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section — Asymmetric Editorial Grid */}
      <section className="py-24 md:py-32 lg:py-40 bg-canvas-elevated/50 border-t border-white/[0.04]">
        <div className="mx-auto w-full max-w-[1400px] px-6 md:px-12 lg:px-20">
          <div className="reveal mb-16 md:mb-24">
            <p className="section-label mb-4">04</p>
            <h2 className="section-title">{t.projects.title}</h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 md:gap-6">
            {projectItems.map((item, index) => {
              const project = t.projects[item.key]
              const revealDelay = `reveal-delay-${Math.min((index % 3) + 1, 3)}`

              if (item.variant === 'split') {
                return (
                  <article
                    key={item.key}
                    className={`reveal ${revealDelay} glass-panel-hover group overflow-hidden col-span-full ${item.layout}`}
                  >
                    <div className="grid md:grid-cols-2">
                      <div className="relative h-48 md:h-full min-h-[12rem] overflow-hidden">
                        <div className={`absolute inset-0 bg-gradient-to-bl ${item.gradient} transition-transform duration-700 group-hover:scale-105`} />
                        <div className="absolute inset-0 flex items-center justify-center">
                          <span className="font-display text-4xl md:text-5xl font-extrabold text-white/[0.07] tracking-tighter">{item.slug}</span>
                        </div>
                      </div>
                      <div className="p-8 md:p-10">
                        <span className="tag-chip-accent text-[10px] mb-4 inline-flex">{project.type}</span>
                        <h3 className="font-display text-xl font-bold text-ink mb-4 tracking-tight group-hover:text-accent-light transition-colors duration-300">
                          {project.title}
                        </h3>
                        <p className="text-sm text-ink-muted leading-[1.85] font-light mb-6">
                          {project.description}
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {item.tags.map((tag) => (
                            <span key={tag} className="tag-chip">{tag}</span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </article>
                )
              }

              if (item.variant === 'hero') {
                return (
                  <article
                    key={item.key}
                    className={`reveal ${revealDelay} glass-panel-hover group overflow-hidden col-span-full ${item.layout}`}
                  >
                    <div className="relative h-56 md:h-72 overflow-hidden">
                      <div className={`absolute inset-0 bg-gradient-to-br ${item.gradient} transition-transform duration-700 group-hover:scale-105`} />
                      <div className="absolute inset-0 flex items-end p-8 md:p-10">
                        <span className="font-display text-5xl md:text-6xl font-extrabold text-white/[0.07] tracking-tighter">{item.slug}</span>
                      </div>
                      <div className="absolute top-6 right-6 tag-chip-accent text-[10px]">{project.type}</div>
                    </div>
                    <div className="p-8 md:p-10">
                      <h3 className="font-display text-xl md:text-2xl font-bold text-ink mb-4 tracking-tight group-hover:text-accent-light transition-colors duration-300">
                        {project.title}
                      </h3>
                      <p className="text-sm text-ink-muted leading-[1.85] font-light mb-6 max-w-lg">
                        {project.description}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {item.tags.map((tag) => (
                          <span key={tag} className="tag-chip">{tag}</span>
                        ))}
                      </div>
                    </div>
                  </article>
                )
              }

              return (
                <article
                  key={item.key}
                  className={`reveal ${revealDelay} glass-panel-hover group overflow-hidden col-span-full ${item.layout}`}
                >
                  <div className="relative h-40 md:h-48 overflow-hidden">
                    <div className={`absolute inset-0 bg-gradient-to-tr ${item.gradient} transition-transform duration-700 group-hover:scale-105`} />
                    <div className="absolute inset-0 flex items-end p-8">
                      <span className="font-display text-4xl font-extrabold text-white/[0.07] tracking-tighter">{item.slug}</span>
                    </div>
                  </div>
                  <div className="p-8 md:p-10">
                    <span className="tag-chip-accent text-[10px] mb-4 inline-flex">{project.type}</span>
                    <h3 className="font-display text-xl font-bold text-ink mb-4 tracking-tight group-hover:text-signal transition-colors duration-300">
                      {project.title}
                    </h3>
                    <p className="text-sm text-ink-muted leading-[1.85] font-light mb-6">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {item.tags.map((tag) => (
                        <span key={tag} className="tag-chip">{tag}</span>
                      ))}
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      {/* Creative Lab Section */}
      <section className="py-24 md:py-32 lg:py-40 border-t border-white/[0.04]">
        <div className="mx-auto w-full max-w-[1400px] px-6 md:px-12 lg:px-20">
          <div className="reveal mb-16 md:mb-24 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div>
              <p className="section-label mb-4">05</p>
              <h2 className="section-title">{t.creative.title}</h2>
            </div>
            <p className="font-display text-xs uppercase tracking-[0.2em] text-ink-faint max-w-xs">
              {language === 'vi' ? '4 dự án · Canvas & Three.js' : '4 studies · Canvas & Three.js'}
            </p>
          </div>

          <div className="reveal reveal-delay-1 mb-16 max-w-3xl">
            <h3 className="font-display text-2xl md:text-3xl font-bold text-ink tracking-tight mb-5">
              {t.creative.subtitle}
            </h3>
            <p className="text-sm md:text-[15px] text-ink-muted leading-[1.9] font-light">
              {t.creative.description}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 md:gap-6">
            {/* ==== Gravity (Hero 7 col) ==== */}
            <a
              href="/illustrator/space.html"
              target="_blank"
              rel="noopener noreferrer"
              className="reveal glass-panel-hover group overflow-hidden col-span-full lg:col-span-7 block"
            >
              <div className="relative h-60 md:h-72 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-yellow-500/15 via-canvas-muted to-sky-400/10 transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 flex items-end p-8 md:p-10">
                  <span className="font-display text-6xl md:text-7xl font-extrabold text-white/[0.07] tracking-tighter">GRAVITY</span>
                </div>
                <div className="absolute top-6 right-6 flex items-center gap-2">
                  <span className="tag-chip-accent text-[10px]">{t.creative.projects.gravity.type}</span>
                  <span className="font-display text-[10px] uppercase tracking-widest text-ink-faint border border-white/[0.06] px-2 py-1 rounded">
                    ↗ {language === 'vi' ? 'Tab mới' : 'New tab'}
                  </span>
                </div>
              </div>
              <div className="p-8 md:p-10">
                <h3 className="font-display text-xl md:text-2xl font-bold text-ink mb-4 tracking-tight group-hover:text-accent-light transition-colors duration-300">
                  {t.creative.projects.gravity.title}
                </h3>
                <p className="text-sm text-ink-muted leading-[1.85] font-light mb-6 max-w-lg">
                  {t.creative.projects.gravity.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {t.creative.projects.gravity.tags.map((tag) => (
                    <span key={tag} className="tag-chip">{tag}</span>
                  ))}
                </div>
                <div className="flex items-center gap-2 text-accent group-hover:gap-3 transition-all duration-300">
                  <span className="font-display text-xs font-semibold uppercase tracking-widest">
                    {t.creative.openDemo} <span className="text-ink-faint font-normal normal-case">{t.creative.newTab}</span>
                  </span>
                  <span>→</span>
                </div>
              </div>
            </a>

            {/* ==== Whale (Compact 5 col, start 1) ==== */}
            <a
              href="/illustrator/whale.html"
              target="_blank"
              rel="noopener noreferrer"
              className="reveal reveal-delay-1 glass-panel-hover group overflow-hidden col-span-full lg:col-span-5 lg:col-start-1 block"
            >
              <div className="relative h-48 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-tr from-amber-50/10 via-canvas-muted to-stone-400/10 transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 flex items-end p-8">
                  <span className="font-display text-5xl font-extrabold text-white/[0.07] tracking-tighter">WHALE</span>
                </div>
              </div>
              <div className="p-8 md:p-10">
                <span className="tag-chip-accent text-[10px] mb-4 inline-flex">{t.creative.projects.whale.type}</span>
                <h3 className="font-display text-xl font-bold text-ink mb-4 tracking-tight group-hover:text-signal transition-colors duration-300">
                  {t.creative.projects.whale.title}
                </h3>
                <p className="text-sm text-ink-muted leading-[1.85] font-light mb-6">
                  {t.creative.projects.whale.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {t.creative.projects.whale.tags.map((tag) => (
                    <span key={tag} className="tag-chip">{tag}</span>
                  ))}
                </div>
                <div className="flex items-center gap-2 text-signal/80 group-hover:gap-3 transition-all duration-300">
                  <span className="font-display text-xs font-semibold uppercase tracking-widest">
                    {t.creative.openDemo}
                  </span>
                  <span>→</span>
                </div>
              </div>
            </a>

            {/* ==== Koi (Compact 5 col, start 8) ==== */}
            <a
              href="/illustrator/fish.html"
              target="_blank"
              rel="noopener noreferrer"
              className="reveal reveal-delay-2 glass-panel-hover group overflow-hidden col-span-full lg:col-span-5 lg:col-start-8 block"
            >
              <div className="relative h-48 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-tr from-teal-400/15 via-canvas-muted to-rose-300/10 transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 flex items-end p-8">
                  <span className="font-display text-5xl font-extrabold text-white/[0.07] tracking-tighter">KOI</span>
                </div>
              </div>
              <div className="p-8 md:p-10">
                <span className="tag-chip-accent text-[10px] mb-4 inline-flex">{t.creative.projects.koi.type}</span>
                <h3 className="font-display text-xl font-bold text-ink mb-4 tracking-tight group-hover:text-signal transition-colors duration-300">
                  {t.creative.projects.koi.title}
                </h3>
                <p className="text-sm text-ink-muted leading-[1.85] font-light mb-6">
                  {t.creative.projects.koi.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {t.creative.projects.koi.tags.map((tag) => (
                    <span key={tag} className="tag-chip">{tag}</span>
                  ))}
                </div>
                <div className="flex items-center gap-2 text-signal/80 group-hover:gap-3 transition-all duration-300">
                  <span className="font-display text-xs font-semibold uppercase tracking-widest">
                    {t.creative.openDemo}
                  </span>
                  <span>→</span>
                </div>
              </div>
            </a>

            {/* ==== Gundam (Hero 7 col, start 3) ==== */}
            <a
              href="/illustrator/gundam.html"
              target="_blank"
              rel="noopener noreferrer"
              className="reveal reveal-delay-3 glass-panel-hover group overflow-hidden col-span-full lg:col-span-7 lg:col-start-3 block"
            >
              <div className="relative h-60 md:h-72 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-sky-400/20 via-canvas-muted to-cyan-500/10 transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 flex items-end p-8 md:p-10">
                  <span className="font-display text-6xl md:text-7xl font-extrabold text-white/[0.07] tracking-tighter">GUNDAM</span>
                </div>
                <div className="absolute top-6 right-6 flex items-center gap-2">
                  <span className="tag-chip-accent text-[10px]">{t.creative.projects.gundam.type}</span>
                  <span className="font-display text-[10px] uppercase tracking-widest text-ink-faint border border-white/[0.06] px-2 py-1 rounded">
                    ↗ {language === 'vi' ? 'Tab mới' : 'New tab'}
                  </span>
                </div>
              </div>
              <div className="p-8 md:p-10">
                <h3 className="font-display text-xl md:text-2xl font-bold text-ink mb-4 tracking-tight group-hover:text-accent-light transition-colors duration-300">
                  {t.creative.projects.gundam.title}
                </h3>
                <p className="text-sm text-ink-muted leading-[1.85] font-light mb-6 max-w-lg">
                  {t.creative.projects.gundam.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {t.creative.projects.gundam.tags.map((tag) => (
                    <span key={tag} className="tag-chip">{tag}</span>
                  ))}
                </div>
                <div className="flex items-center gap-2 text-accent group-hover:gap-3 transition-all duration-300">
                  <span className="font-display text-xs font-semibold uppercase tracking-widest">
                    {t.creative.openDemo} <span className="text-ink-faint font-normal normal-case">{t.creative.newTab}</span>
                  </span>
                  <span>→</span>
                </div>
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 md:py-32 lg:py-40 bg-canvas-elevated/50 border-t border-white/[0.04]">
        <div className="mx-auto w-full max-w-[1400px] px-6 md:px-12 lg:px-20">
          <div className="reveal mb-16 md:mb-24">
            <p className="section-label mb-4">06</p>
            <h2 className="section-title">{t.contact.title}</h2>
          </div>

          <div className="grid lg:grid-cols-12 gap-16 lg:gap-20">
            <div className="lg:col-span-5 reveal reveal-delay-1">
              <h3 className="font-display text-2xl md:text-3xl font-bold text-ink mb-6 tracking-tight">
                {t.contact.subtitle}
              </h3>
              <p className="text-sm text-ink-muted leading-[1.9] font-light mb-12 max-w-md">
                {t.contact.description}
              </p>
              <div className="space-y-5">
                {[
                  { icon: FaPhone, text: '+84 865 957 009' },
                  { icon: FaEnvelope, text: 'lehongduc225@gmail.com' },
                  { icon: FaLinkedin, text: 'linkedin.com/in/duclehong' },
                  { icon: FaMapMarkerAlt, text: t.about.locationText },
                ].map(({ icon: Icon, text }) => (
                  <div key={text} className="flex items-center gap-5 group cursor-default">
                    <div className="w-10 h-10 border border-white/[0.06] flex items-center justify-center transition-all duration-300 group-hover:border-accent/30 group-hover:bg-accent/5">
                      <Icon className="text-accent/70 text-sm group-hover:text-accent transition-colors duration-300" />
                    </div>
                    <span className="text-sm text-ink-muted group-hover:text-ink transition-colors duration-300 font-light tracking-wide">
                      {text}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6 lg:col-start-7 reveal reveal-delay-2">
              <div className="glass-panel p-8 md:p-12">
                <form
                  className="space-y-8"
                  onSubmit={async (e) => {
                    e.preventDefault()
                    setSending(true)
                    setSendStatus(null)
                    try {
                      const res = await fetch('/api/contact', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({
                          name: contactName,
                          email: contactEmail,
                          message: contactMessage,
                          language,
                          timestamp: new Date().toISOString(),
                        }),
                      })

                      if (res.ok) {
                        setSendStatus('SENT')
                        setContactName('')
                        setContactEmail('')
                        setContactMessage('')
                      } else {
                        setSendStatus('ERROR')
                      }
                    } catch (err) {
                      setSendStatus('ERROR')
                    } finally {
                      setSending(false)
                    }
                  }}
                >
                  <div>
                    <label htmlFor="contact-name" className="block section-label mb-3">{t.contact.name}</label>
                    <input
                      id="contact-name"
                      type="text"
                      placeholder={t.contact.namePlaceholder}
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      className="w-full px-5 py-4 border border-white/[0.06] bg-white/[0.02] text-sm text-ink font-light tracking-wide placeholder:text-ink-faint focus:outline-none focus:border-accent/30 transition-colors duration-300"
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="block section-label mb-3">{t.contact.email}</label>
                    <input
                      id="contact-email"
                      type="email"
                      placeholder={t.contact.emailPlaceholder}
                      value={contactEmail}
                      onChange={(e) => setContactEmail(e.target.value)}
                      className="w-full px-5 py-4 border border-white/[0.06] bg-white/[0.02] text-sm text-ink font-light tracking-wide placeholder:text-ink-faint focus:outline-none focus:border-accent/30 transition-colors duration-300"
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-message" className="block section-label mb-3">{t.contact.message}</label>
                    <textarea
                      id="contact-message"
                      placeholder={t.contact.messagePlaceholder}
                      rows={4}
                      value={contactMessage}
                      onChange={(e) => setContactMessage(e.target.value)}
                      className="w-full px-5 py-4 border border-white/[0.06] bg-white/[0.02] text-sm text-ink-muted font-light leading-relaxed placeholder:text-ink-faint resize-none focus:outline-none focus:border-accent/30 transition-colors duration-300"
                      required
                    />
                  </div>
                  <div>
                    <button type="submit" className="btn-primary w-full" disabled={sending}>
                      {sending ? 'Sending...' : t.contact.sendButton}
                    </button>
                  </div>

                  {sendStatus === 'SENT' && (
                    <p className="text-sm text-green-400">Message sent. Thank you!</p>
                  )}
                  {sendStatus === 'ERROR' && (
                    <p className="text-sm text-rose-400">Failed to send. Try again later.</p>
                  )}
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 md:py-16 border-t border-white/[0.04]">
        <div className="mx-auto w-full max-w-[1400px] px-6 md:px-12 lg:px-20 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-ink-faint tracking-wide font-light">
            {t.footer.copyright}
          </p>
          <div className="flex items-center gap-6">
            <a href="https://github.com" className="text-ink-faint hover:text-accent transition-colors duration-300" aria-label="GitHub">
              <FaGithub className="text-lg" />
            </a>
            <a href="https://linkedin.com/in/duclehong" className="text-ink-faint hover:text-accent transition-colors duration-300" aria-label="LinkedIn">
              <FaLinkedin className="text-lg" />
            </a>
            <a href="mailto:lehongduc225@gmail.com" className="text-ink-faint hover:text-accent transition-colors duration-300" aria-label="Email">
              <FaEnvelope className="text-lg" />
            </a>
          </div>
        </div>
      </footer>
    </main>
  )
}
