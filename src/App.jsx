import { useEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowUpRight } from '@phosphor-icons/react'
import { profile, socials, experienceMeta, educationMeta, projectsMeta } from './data'
import { useLanguage } from './i18n/LanguageContext'
import LanguageSwitcher from './LanguageSwitcher'
import Icon from './Icon'
import Logo, { Avatar } from './Logo'
import './App.css'

const SECTIONS = ['about', 'services', 'experience', 'projects', 'contact']
const telegram = socials.find((s) => s.icon === 'telegram')
const currentJob = experienceMeta[0]

// Section currently under the reading line, for the nav highlight.
function useActiveSection() {
  const [active, setActive] = useState('')

  useEffect(() => {
    const update = () => {
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2
      const passed = SECTIONS.filter(
        (id) => document.getElementById(id).getBoundingClientRect().top <= window.innerHeight * 0.35,
      )
      setActive(atEnd ? SECTIONS.at(-1) : (passed.at(-1) ?? ''))
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  return active
}

function formatMonth(value, dates) {
  if (!value) return dates.present
  const [year, month] = value.split('-')
  return `${dates.months[month - 1]} ${year}`
}

function SocialRow() {
  return (
    <nav className="social-row" aria-label="Social links">
      {socials.map((s) => (
        <a key={s.label} href={s.href} target="_blank" rel="noreferrer" aria-label={s.label}>
          <Icon name={s.icon} size={20} />
        </a>
      ))}
    </nav>
  )
}

function Stack({ items }) {
  return (
    <ul className="stack">
      {items.map((s) => (
        <li key={s}>{s}</li>
      ))}
    </ul>
  )
}

function Project({ project, variant }) {
  const { t } = useLanguage()
  const [link] = project.links

  return (
    <article className={`project project-${variant}${link ? ' is-linked' : ''}`}>
      {project.image && (
        <div className="project-thumb">
          <img src={project.image} alt={project.name} width="900" height="562" loading="lazy" />
        </div>
      )}
      <div className="project-body">
        <h3>{project.name}</h3>
        <p>{t.projects[project.id].description}</p>
        <Stack items={project.stack} />
        {link && (
          <a className="project-link" href={link.href} target="_blank" rel="noreferrer">
            {new URL(link.href).hostname}
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        )}
      </div>
    </article>
  )
}

function App() {
  const { t } = useLanguage()
  const year = new Date().getFullYear()
  const active = useActiveSection()
  const navRef = useRef(null)

  // On narrow screens the nav scrolls sideways: keep the current item visible.
  useEffect(() => {
    const nav = navRef.current
    const link = nav.querySelector('[aria-current]')
    nav.scrollTo({ left: link ? link.offsetLeft - nav.offsetLeft - nav.clientWidth / 3 : 0 })
  }, [active])

  const [featured, ...rest] = projectsMeta
  const shots = rest.filter((p) => p.image)
  const plain = rest.filter((p) => !p.image)

  const navLabel = (id) => (id === 'contact' ? t.contact.nav : t.sections[id])

  return (
    <>
      <div className="topbar">
        <div className="wrap">
          <a className="topbar-home" href="#top" aria-label={profile.name}>
            <Avatar size={32} />
            <span>{profile.name}</span>
          </a>
          <nav className="topbar-nav" ref={navRef}>
            {SECTIONS.map((id) => (
              <a key={id} href={`#${id}`} aria-current={active === id ? 'true' : undefined}>
                {navLabel(id)}
              </a>
            ))}
          </nav>
          <LanguageSwitcher />
        </div>
      </div>

      <header className="hero" id="top">
        <div className="wrap hero-grid">
          <div className="hero-main">
            <p className="hero-location">{t.hero.location}</p>
            <h1>{profile.name}</h1>
            <p className="role">{t.hero.title}</p>
            <p className="tagline">{t.hero.tagline}</p>
            <div className="hero-actions">
              <a className="button" href={`mailto:${profile.email}`}>{t.services.cta}</a>
              <SocialRow />
            </div>
          </div>

          <div className="hero-paths">
            <a href="#experience">
              <span className="path-title">{t.experience[currentJob.id].role}{'\u00a0'}· {currentJob.company}</span>
              <span className="path-sub">{t.sections.experience}</span>
              <ArrowDown size={18} aria-hidden="true" />
            </a>
            <a href="#services">
              <span className="path-title">Tyess Group</span>
              <span className="path-sub">{t.hero.tyess}</span>
              <ArrowDown size={18} aria-hidden="true" />
            </a>
          </div>
        </div>
      </header>

      <main>
        <section id="about" className="block" aria-labelledby="about-title">
          <div className="wrap split">
            <h2 id="about-title">{t.sections.about}</h2>
            <div>
              <p className="lead">{t.about.bio1}</p>
              <p>{t.about.bio2}</p>
              <ul className="skills">
                {profile.skills.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section id="services" className="block plate" aria-labelledby="services-title">
          <div className="wrap">
            <div className="services-layout">
              <div className="services-pitch">
                <Logo size={44} />
                <h2 id="services-title">{t.services.heading}</h2>
                <p>{t.services.intro}</p>
                <a className="button" href={`mailto:${profile.email}`}>{t.services.cta}</a>
              </div>

              <ul className="services-list">
                {t.services.items.map((item) => (
                  <li key={item.title}>
                    <h3>{item.title}</h3>
                    <p>{item.desc}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="services-meta">
              <div>
                <h3>{t.services.forWhoLabel}</h3>
                <p>{t.services.forWho}</p>
              </div>
              <div>
                <h3>{t.services.engagementLabel}</h3>
                <p>{t.services.engagement}</p>
              </div>
            </div>
          </div>
        </section>

        <section id="experience" className="block" aria-labelledby="experience-title">
          <div className="wrap">
            <h2 id="experience-title">{t.sections.experience}</h2>
            <ol className="timeline">
              {experienceMeta.map((job) => {
                const jt = t.experience[job.id]
                return (
                  <li key={job.id} className={job.end ? undefined : 'is-current'}>
                    <p className="period">
                      {formatMonth(job.start, t.dates)} - {formatMonth(job.end, t.dates)}
                    </p>
                    <div className="job">
                      <h3>{jt.role}{'\u00a0'}· {job.company}</h3>
                      <p className="location">{jt.location}</p>
                      <ul className="points">
                        {jt.points.map((p, j) => (
                          <li key={j}>{p}</li>
                        ))}
                      </ul>
                      <Stack items={job.stack} />
                    </div>
                  </li>
                )
              })}
            </ol>

            <div className="education">
              <h3>{t.sections.education}</h3>
              <div>
                <p className="school">{educationMeta.school}</p>
                <p className="location">{t.education.degree} · {educationMeta.period}</p>
              </div>
            </div>
          </div>
        </section>

        <section id="projects" className="block" aria-labelledby="projects-title">
          <div className="wrap">
            <h2 id="projects-title">{t.sections.projects}</h2>
            <Project project={featured} variant="featured" />
            <div className="project-grid">
              {shots.map((p) => (
                <Project key={p.id} project={p} variant="shot" />
              ))}
            </div>
            {plain.map((p) => (
              <Project key={p.id} project={p} variant="plain" />
            ))}
          </div>
        </section>

        <section id="contact" className="block contact plate" aria-labelledby="contact-title">
          <div className="wrap">
            <h2 id="contact-title">{t.contact.heading}</h2>
            <p>{t.contact.text}</p>
            <div className="contact-actions">
              <a className="button" href={`mailto:${profile.email}`}>{t.contact.email}</a>
              <a className="button button-ghost" href={telegram.href} target="_blank" rel="noreferrer">
                {telegram.label}
              </a>
            </div>
            <p className="contact-address">{profile.email}</p>
          </div>
        </section>
      </main>

      <footer>
        <div className="wrap">
          <p>{t.footer.rights.replace('{year}', year)}</p>
          <SocialRow />
        </div>
      </footer>
    </>
  )
}

export default App
