"use client";

import { useEffect, useRef, useState, type FormEvent, type MouseEvent, type ReactNode } from "react";
import Image from "next/image";
import { motion, useInView, useReducedMotion, useScroll } from "motion/react";
import { ArrowDown, ArrowUp, BriefcaseBusiness, ChartCandlestick, CircuitBoard, CodeXml, Database, Download, ExternalLink, Github, Globe2, Linkedin, Mail, Menu, Plus, Send, Sparkles, Terminal, X } from "lucide-react";
import { about, experience, intro, profile, projects, sections, skills, type Language } from "./content";

const skillIcons = [CodeXml, CircuitBoard, ChartCandlestick];
const atmospheres = {
  home: ["#83e9db", "#c89bff", "#ffcb81"],
  about: ["#70d9ff", "#8ee5ba", "#f7ba81"],
  skills: ["#86f5b5", "#ffbb88", "#9cadff"],
  projects: ["#ffc384", "#68e1fc", "#f191a7"],
  experience: ["#99b6ff", "#ffcda3", "#88e8ca"],
  contact: ["#ffacd0", "#86f0ce", "#caa7ff"],
} as const;
type Section = keyof typeof atmospheres;
const particleSizes = [4, 7, 3, 5, 8, 3, 6, 4, 5];

const socials = [{href:profile.github, name:"GitHub", Icon:Github}, {href:profile.linkedin, name:"LinkedIn", Icon:Linkedin}, {href:profile.email && `mailto:${profile.email}`, name:"Email", Icon:Mail}];

function Reveal({ children, className = "", index = 0 }: {children: ReactNode; className?: string; index?: number}) {
  const reduced = useReducedMotion();
  return <motion.div className={className} initial={false} whileInView={reduced ? undefined : {y:[12,0]}} viewport={{once:true, amount:.16}} transition={{duration:.48, delay:(index % 4) * .06}}>{children}</motion.div>;
}

function ShowcaseItem({ children, className = "", index, still }: {children: ReactNode; className?: string; index: number; still: boolean}) {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useInView(ref, {once:true, amount:.16});
  const [ready,setReady] = useState(false);
  useEffect(() => { setReady(true); }, []);
  const state = still || !ready ? undefined : visible ? "visible" : "waiting";
  return <div ref={ref} className={`showcase-item ${className}`} data-reveal={state} style={{"--reveal-delay": `${index * 68}ms`} as React.CSSProperties}>{children}</div>;
}

function AboutOrbit() {
  const colors = atmospheres.about;
  return <div className="about-scene" aria-hidden="true">
    <div className="about-planet" style={{"--planet":colors[0],"--halo":colors[1],"--satellite":colors[2]} as React.CSSProperties}>
      <span className="orbit-loop"/><span className="orbit-loop orbit-loop-cross"/><span className="orbit-core"/><span className="orbit-spark">✦</span>
      <div className="orbit-swarm">
        {particleSizes.map((size,index) => <span className="orbit-track" key={index} style={{
          "--track-size": `${60 + (index % 4) * 21}%`,
          "--track-angle": `${index * 39 + 26}deg`,
          "--track-duration": `${12 + (index % 4) * 3}s`,
          "--track-phase": `${index * -4.7}s`,
          "--particle-size": `${size}px`,
          "--particle-color": colors[index % 3],
          "--track-incline": `${.44 + ((index + 1) % 4) * .14}`,
        } as React.CSSProperties}><span/></span>)}
      </div>
    </div>
  </div>;
}

function SectionParticles({ section, active }: {section: Section; active: boolean}) {
  const offset = sections.findIndex(([id]) => id === section);
  const colors = atmospheres[section];
  return <div className="section-particles" data-active={active} aria-hidden="true">
    {Array.from({length:15}, (_,index) => <span key={index} style={{
      "--star-x": `${3 + ((index * 37 + offset * 19) % 94)}%`,
      "--star-y": `${6 + ((index * 29 + offset * 13) % 87)}%`,
      "--star-size": `${2 + (index % 4) * .75}px`,
      "--star-tone": colors[index % 3],
      "--star-duration": `${13 + (index % 5) * 2.2}s`,
      "--star-delay": `${(index + offset) * -1.7}s`,
      "--star-drift": `${index % 2 ? -13 : 11}px`,
    } as React.CSSProperties}/>)}
  </div>;
}

function pointer(event: MouseEvent<HTMLElement>) {
  if (!window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return;
  const box = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty("--mouse-x", (event.clientX - box.left) + "px");
  event.currentTarget.style.setProperty("--mouse-y", (event.clientY - box.top) + "px");
  event.currentTarget.style.setProperty("--dx", `${((event.clientX - box.left) / box.width - .5) * 2}`);
  event.currentTarget.style.setProperty("--dy", `${((event.clientY - box.top) / box.height - .5) * 2}`);
}

function resetPointer(event: MouseEvent<HTMLElement>) {
  event.currentTarget.style.removeProperty("--dx");
  event.currentTarget.style.removeProperty("--dy");
}

function Tags({ items }: {items:string[]}) {
  return <ul className="tags">{items.map(item => <li key={item}><bdi>{item}</bdi></li>)}</ul>;
}

function Heading({ label, children }: {label?: string; children:ReactNode}) {
  return <div className="section-head">{label && <div className="eyebrow"><span />{label}</div>}<h2>{children}</h2></div>;
}

export default function Portfolio() {
  const [language,setLanguage] = useState<Language>("en");
  const [menu,setMenu] = useState(false);
  const [active,setActive] = useState<Section>("home");
  const [selected,setSelected] = useState<number | null>(null);
  const [formState,setFormState] = useState<"idle"|"unavailable"|"draft"|"invalid">("idle");
  const [artReady,setArtReady] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const reduced = useReducedMotion();
  const {scrollYProgress} = useScroll();
  const fa = language === "fa";
  const l = (en: string, persian: string) => fa ? persian : en;
  const [planet, halo, satellite] = atmospheres[active];
  const atmosphere = {"--planet": planet, "--halo": halo, "--satellite": satellite} as React.CSSProperties;
  const project = selected === null ? null : projects[selected];

  useEffect(() => {
    let saved: string | null = null;
    try { saved = localStorage.getItem("setayesh-language"); } catch { /* Storage can be disabled. */ }
    if (saved === "fa") {
      setLanguage("fa");
    }
    const onScroll = () => {
      const current = [...sections].reverse().find(([id]) => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) < 184);
      const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 3;
      setActive(atEnd ? "contact" : (current?.[0] ?? "home"));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, {passive:true});
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = fa ? "rtl" : "ltr";
    document.title = fa ? "ستایش | پورتفولیوی علوم کامپیوتر" : "Setayesh | Computer Science Portfolio";
  }, [fa,language]);

  useEffect(() => {
    if (selected === null || !dialog.current) return;
    const element = dialog.current;
    element.showModal();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      element.close();
      document.body.style.overflow = previousOverflow;
      opener.current?.focus();
    };
  },[selected]);

  function switchLanguage() {
    const next = fa ? "en" : "fa";
    try { localStorage.setItem("setayesh-language",next); } catch { /* Language still changes in this visit. */ }
    setLanguage(next);
  }

  function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const values = new FormData(event.currentTarget);
    const get = (field: string) => String(values.get(field) ?? "").trim();
    if (["name","subject","message"].some(field => get(field).length < 2)) {
      setFormState("invalid");
      return;
    }
    if (!profile.email) {
      setFormState("unavailable");
      return;
    }
    const body = `${get("name")} <${get("email")}>\n\n${get("message")}`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(get("subject"))}&body=${encodeURIComponent(body)}`;
    setFormState("draft");
  }

  return <>
    <a className="skip" href="#main">{l("Skip to content","رفتن به محتوا")}</a>
    <motion.div aria-hidden className="scroll-progress" style={{scaleX:scrollYProgress}}/>
    <header className="header"><div className="shell nav-frame">
      <a className="brand" href="#home" aria-label={l("Portfolio, home","پورتفولیو، خانه")}><span className="brand-icon"><Terminal size={19}/></span>{l("Portfolio","پورتفولیو")}<span className="dot">.</span></a>
      <nav id="navigation" className={menu ? "nav open" : "nav"} aria-label={l("Main navigation","ناوبری اصلی")} onKeyDown={event => { if (event.key === "Escape") setMenu(false); }}>
        {sections.map(([id,label]) => <a key={id} href={`#${id}`} aria-current={active === id ? "location" : undefined} onClick={() => setMenu(false)}>{label[language]}</a>)}
      </nav>
      <div className="nav-actions">
        <button className="lang" onClick={switchLanguage} lang={fa ? "en" : "fa"} aria-label={l("Switch to Persian","تغییر زبان به انگلیسی")}><Globe2 size={16}/>{fa ? "EN" : "فارسی"}</button>
        <button className="menu icon-button" aria-expanded={menu} aria-controls="navigation" aria-label={menu ? l("Close menu","بستن منو") : l("Open menu","باز کردن منو")} onClick={() => setMenu(!menu)}>{menu ? <X/> : <Menu/>}</button>
      </div>
    </div></header>
    <div className="page-atmosphere" aria-hidden="true" style={atmosphere}><i/><i/></div>
    <main id="main">
      <section id="home" className="hero shell">
        <SectionParticles section="home" active={active === "home"}/>
        <div className="hero-copy">
          <h1>{l("Hi, I’m","سلام، من")} <strong>{l("Setayesh","ستایشم")}</strong><em>.</em></h1>
          <p className="hero-intro">{intro[language]}</p>
          <div className="actions">
            <a className="button primary magnetic" onMouseMove={pointer} onMouseLeave={resetPointer} href="#projects"><Sparkles size={17}/>{l("Explore My Work","دیدن پروژه‌ها")}</a>
            <a className="button" href={profile.cv ?? (fa ? "/setayesh-cv-fa.html" : "/setayesh-cv-en.html")} download><Download size={17}/>{l("Download CV","دانلود رزومه")}</a>
            <a className="hero-contact" href="#contact"><Mail size={17}/>{l("Contact Me","تماس با من")}</a>
          </div>

        </div>
        <div className="hero-art" onMouseMove={pointer} onMouseLeave={resetPointer}>
          <div className={artReady ? "hero-image ready" : "hero-image"}><div className="hero-portrait"><Image onLoad={() => setArtReady(true)} src="/media/hero-programmer.png" alt={l("Cartoon programmer wearing a Setayesh badge","آواتار کارتونی برنامه‌نویس با کارت نام ستایش")} width={1024} height={1024} preload sizes="(max-width: 760px) 90vw, 52vw"/><span className="hero-badge" aria-hidden="true">SETAYESH</span></div></div>
          <div className="float float-code" aria-hidden><CodeXml /></div><div className="float float-data" aria-hidden><Database /></div><div className="float float-ai" aria-hidden><Sparkles /></div><span className="star s1" aria-hidden>✦</span><span className="star s2" aria-hidden>✧</span><span className="art-cursor" aria-hidden/>
        </div>
        <a className="hero-down icon-button" href="#about" aria-label={l("About me","درباره من")}><ArrowDown size={16}/></a>
      </section>

      <div className="divider shell" aria-hidden><Sparkles size={15}/></div>

      <section id="about" className="shell section">
        <SectionParticles section="about" active={active === "about"}/>
        <Heading label={l("THE PERSON BEHIND THE CODE","آشنایی با من")}>{l("About Me","درباره من")}</Heading>
        <div className="about-grid">
          <AboutOrbit/>
          <Reveal className="about-copy">
            {about[language].map(line => <p key={line}>{line}</p>)}
          </Reveal>
        </div>
      </section>

      <section id="skills" className="shell section">
        <SectionParticles section="skills" active={active === "skills"}/>
        <Heading label={l("MY TOOLKIT","ابزارها و توانایی‌ها")}>{l("Skills","مهارت‌ها")}</Heading>
        <div className="skills-grid">
          {skills.map((group, i) => {
            const Icon = skillIcons[i];
            const tone = ["sky", "mint", "gold"][i];
            return <ShowcaseItem key={group.title.en} index={i} still={!!reduced}>
              <article className={`panel skill skill-${tone}`} onMouseMove={reduced ? undefined : pointer} onMouseLeave={resetPointer}>
                <div className="glyph"><Icon size={24}/></div>
                <div className="skill-description">
                  <span className="skill-label">{group.label[language]}</span>
                  <h3>{group.title[language]}</h3>
                </div>
                <ul className="skill-list">{group.items[language].map(item => <li key={item}><bdi>{item}</bdi></li>)}</ul>
              </article>
            </ShowcaseItem>;
          })}
        </div>
      </section>

      <section id="projects" className="shell section">
        <SectionParticles section="projects" active={active === "projects"}/>
        <Heading label={l("SELECTED WORK","نمونه‌کارها")}>{l("Projects","پروژه‌ها")}</Heading>
        <div className="projects-grid">{projects.map((item,i) => <ShowcaseItem className="project-wrap" key={item.title.en} index={i} still={!!reduced}>
          <article className="project panel" onMouseMove={reduced ? undefined : pointer} onMouseLeave={resetPointer}>
            <div className="cover"><Image src={`/media/project-${i+1}.webp`} alt="" width={720} height={400} sizes="(max-width: 600px) 90vw, (max-width: 960px) 45vw, 30vw"/><span className="cover-mark">{l("Illustrative photo","عکس مفهومی")}</span></div>
            <div className="project-body"><div className="project-meta"><span>{item.category[language]}</span><span>{item.status[language]}</span></div>
              <h3>{item.title[language]}</h3><p>{item.description[language]}</p><Tags items={item.tags[language]}/>
              <div className="project-actions"><button onClick={event => {opener.current = event.currentTarget; setSelected(i);}}><Plus size={17}/>{l("View Details","دیدن جزئیات")}</button>{item.github && <a href={item.github}><Github size={17}/>GitHub</a>}</div>
            </div>
          </article>
        </ShowcaseItem>)}</div>
      </section>

      <section id="experience" className="shell section">
        <SectionParticles section="experience" active={active === "experience"}/>
        <Heading label={l("PRACTICAL WORK","فعالیت‌های عملی")}>{l("Professional Experience","تجربه‌های حرفه‌ای")}</Heading>
        <div className="records">{experience.map((item,i) => <Reveal className="hover-card-wrap" key={item.title.en} index={i}><article className="panel record hover-card" onMouseMove={pointer} onMouseLeave={resetPointer}><div className="glyph">{i === 0 ? <BriefcaseBusiness size={23}/> : <ChartCandlestick size={23}/>}</div><div><span className="record-label">{item.label[language]}</span><h3>{item.title[language]}</h3>{item.institution && <p>{item.institution[language]}</p>}{item.dates && <p>{item.dates[language]}</p>}<p>{item.description?.[language]}</p>{item.outcomes && <p>{item.outcomes[language]}</p>}</div></article></Reveal>)}</div>
      </section>

      <section id="contact" className="shell section contact">
        <SectionParticles section="contact" active={active === "contact"}/>
        <Reveal className="contact-copy"><Heading>{l("Contact","تماس با من")}</Heading>
          <p>{l("I'm always open to new opportunities, meaningful collaborations, and exciting challenges. Whether you have a project in mind, a job opportunity, or simply want to exchange ideas, I'd love to connect!","از آشنایی با فرصت‌های شغلی جدید، همکاری در پروژه‌های خلاقانه و ارتباط با افراد فعال در حوزه فناوری استقبال می‌کنم. اگر ایده‌ای برای همکاری دارید یا به دنبال فردی علاقه‌مند، مسئولیت‌پذیر و مشتاق یادگیری هستید، خوشحال می‌شوم با شما در ارتباط باشم.")}</p>
          <div className="socials">{socials.map(({href,name,Icon}) => {const label = name === "Email" ? l("Email","ایمیل") : name; return href ? <a key={name} href={href} className="button"><Icon size={17}/>{label}</a> : <span className="button pending" key={name} title={l("Contact link not provided","نشانی تماس وارد نشده")}><Icon size={17}/>{label}</span>;})}</div>
        </Reveal>
        <form className="panel form" onSubmit={send} onInput={() => formState !== "idle" && setFormState("idle")}>
          <div className="form-row"><label>{l("Full Name","نام و نام خانوادگی")}<input name="name" autoComplete="name" required minLength={2} maxLength={100}/></label>
          <label>{l("Email Address","نشانی ایمیل")}<input name="email" type="email" autoComplete="email" dir="ltr" required maxLength={254}/></label></div>
          <label>{l("Subject","موضوع")}<input name="subject" required minLength={2} maxLength={160}/></label>
          <label>{l("Message","پیام")}<textarea name="message" rows={5} required minLength={2} maxLength={5000}/></label>
          <button className="button primary magnetic" onMouseMove={pointer} onMouseLeave={resetPointer}><Send size={17}/>{l("Let’s Connect","در ارتباط باشیم")}</button>
          <p className="form-status" role="status">{formState === "invalid" ? l("Enter at least two characters in the name, subject and message fields.","برای نام، موضوع و پیام دست‌کم دو حرف وارد کنید.") : formState === "draft" ? l("Continue in your email app to send the draft.","برای ارسال پیش‌نویس به برنامه ایمیل بروید.") : !profile.email ? l("Contact email hasn’t been configured. The form cannot send messages yet.","ایمیل تماس هنوز تنظیم نشده و ارسال پیام فعلاً در دسترس نیست.") : ""}</p>
        </form>
      </section>
    </main>
    <footer><SectionParticles section="contact" active={active === "contact"}/><div className="shell footer"><a className="brand" href="#home"><span className="brand-icon"><Terminal size={19}/></span>{l("Portfolio","پورتفولیو")}<span className="dot">.</span></a><p>{l("Setayesh · Computer Science Portfolio","ستایش · پورتفولیوی علوم کامپیوتر")} · <a className="image-credits" href="/image-credits.html">{l("Image credits","منابع تصاویر")}</a></p><a className="icon-button" href="#home" aria-label={l("Back to top","بازگشت به بالا")}><ArrowUp size={19}/></a></div></footer>
    <dialog ref={dialog} onCancel={event => {event.preventDefault(); setSelected(null);}} onClick={event => {if (event.target === event.currentTarget) {const r = event.currentTarget.getBoundingClientRect(); if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) setSelected(null);}}} aria-labelledby="project-title">
      {project && <><button className="icon-button close-dialog" autoFocus aria-label={l("Close details","بستن جزئیات")} onClick={() => setSelected(null)}><X/></button><span className="record-label">{project.category[language]} · {project.status[language]}</span>
      <h2 id="project-title">{project.title[language]}</h2><p>{project.description[language]}</p>
      <h3>{l("Problem","مسئله")}</h3><p>{project.problem[language]}</p><h3>{l("Approach","راه‌حل")}</h3><p>{project.approach[language]}</p>
      {project.outcome && <><h3>{l("Outcome","دستاورد")}</h3><p>{project.outcome[language]}</p></>}
      <h3>{l("Technologies","فناوری‌ها")}</h3><Tags items={project.tags[language]}/>
      {project.github && <a className="button" href={project.github}><ExternalLink size={17}/>GitHub</a>}</>}
    </dialog>
  </>;
}