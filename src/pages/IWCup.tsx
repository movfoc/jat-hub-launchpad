import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight, FlaskConical, Users, Earth, ShieldCheck, Flag, Trophy, MapPin, Lightbulb } from 'lucide-react';
import { Button } from '@/components/ui/button';
import IWCupTimeline from '@/components/IWCupTimeline';
import { competitionRules } from '@/data/iwcup';
import cambridge from '@/assets/iwcup/cambridge.jpg.asset.json';
import jathub from '@/assets/iwcup/jathub.png.asset.json';
import globalyla from '@/assets/iwcup/globalyla.png.asset.json';
import hkisra from '@/assets/iwcup/hkisra.png.asset.json';
import codelifeai from '@/assets/iwcup/codelifeai.svg.asset.json';
import hkysa from '@/assets/iwcup/hkysa.svg.asset.json';
import eiseikai from '@/assets/iwcup/eiseikai.png.asset.json';
import regenerative from '@/assets/iwcup/regenerative.png.asset.json';
import '@/styles/iwcup.css';

const organisers = [
  { name: 'Hong Kong Innovative STEAM Research Association (HKISRA)', region: 'Hong Kong', logo: hkisra.url, url: 'https://hkisra.org/', domain: 'hkisra.org' },
  { name: 'JatHub', region: 'United Kingdom', logo: jathub.url, url: 'https://jathub.com/', domain: 'jathub.com' },
  { name: 'Global YLA', region: 'Global', logo: globalyla.url, url: 'http://www.globalyla.com/', domain: 'globalyla.com' },
];
const pillars = [
  { icon: Lightbulb, title: 'Mission', copy: 'We believe great inventors often start young, and that a good idea deserves more than a page in a notebook. Our mission is to give young people around the world a stage to build, test and present inventions that solve real problems. Whether or not they lift a trophy, we want every entrant to leave a more confident inventor than they arrived.' },
  { icon: FlaskConical, title: '5 Project Fields', copy: 'The youngest tier, ages 10–14, enters one broad field, Science & Technology, so curiosity counts more than specialism. From 15, entrants choose one of four fields: Biotech, AI & Software, Basic Science or Engineering. Pick the field where your idea does its best work.' },
  { icon: Users, title: '3 Age Divisions', copy: `Young inventors compete in three age tiers: ${competitionRules.minAge}–14, 15–18 and 19–${competitionRules.maxAge}. A first-time builder competes against peers at the same stage, not against someone a decade older. Wherever you are in your journey, there's a tier built for where you are now.` },
  { icon: Earth, title: '3 Regions, 1 Grand Final', copy: 'It starts with your registration and Proposal, followed by a short Zoom interview. After an interim report, entrants present in person at regional rounds in Asia, Europe and the Americas. Those who go furthest meet at the Grand Final in Cambridge on 24 August 2027.' },
  { icon: ShieldCheck, title: 'Inventing Responsibly', copy: "Great inventions are safe, fair and good for the people they touch. We'll ask every entrant to look beyond 'does it work?' to 'who does it affect, and how?', from data privacy in AI and health tech to safety in the lab and the workshop. Responsibility isn't a hurdle at the end; it's part of what makes an invention brilliant." },
  { icon: Flag, title: 'The Founding Class of 2027', copy: "2027 is our first year, so every entrant becomes part of the very first Invention World Cup. With regional rounds across Asia, Europe and the Americas, we're building a community where young inventors meet, swap ideas and push each other further. Come and help shape what it becomes." },
];
const regions = [
  ['Hong Kong', 'City University of Hong Kong, Hong Kong (provisional)', 'Sunday 9 May 2027 (provisional)'],
  ['United Kingdom', 'UK semi-final / regional round — University of Surrey (TBC), Guildford (provisional)', 'Sunday 9 May 2027 (provisional)'],
  ['Japan', 'Nihonkaku, Tokyo (provisional)', 'Sunday 9 May 2027 (provisional)'],
  ['USA', 'Venue to be confirmed', 'Date to be confirmed'],
  ['Australia', 'Venue to be confirmed', 'Date to be confirmed'],
];
const slides = [
  { badge: 'Grand Final', title: 'The Grand Final will be held at the University of Cambridge', copy: 'Tuesday 24 August 2027 · University of Cambridge' },
  { badge: 'Founding partners', title: 'From Hong Kong to Cambridge', copy: 'JatHub in the United Kingdom, the Hong Kong Innovative STEAM Research Association (HKISRA) in Hong Kong and the global student alliance Global YLA connect our regional rounds to the Grand Final.' },
  { badge: 'Registration open', title: 'Registration for the 2027 Competition is now open', copy: `Have an idea that could change the world? Individuals and teams of up to ${competitionRules.maxTeamSize}, aged ${competitionRules.minAge}–${competitionRules.maxAge}, can enter. Register and submit your Proposal by 28 February 2027 (23:59 UK time).` },
];

export default function IWCup() {
  const [slide, setSlide] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = window.setInterval(() => setSlide(s => (s + 1) % slides.length), 8000);
    return () => window.clearInterval(timer);
  }, [paused]);
  useEffect(() => {
    const previous = document.title;
    document.title = 'Invention World Cup 2027 — Cambridge | JatHub';
    return () => { document.title = previous; };
  }, []);
  const active = slides[slide];
  return <div className="iwc-home">
    <main id="top">
      <section className="iwc-hero relative isolate" aria-roledescription="carousel" aria-label="Invention World Cup highlights" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocusCapture={() => setPaused(true)} onBlurCapture={event => { if (!event.currentTarget.contains(event.relatedTarget)) setPaused(false); }}>
        <img src={cambridge.url} alt="New Court and the chapel of Corpus Christi College, Cambridge" className="absolute inset-0 -z-20 h-full w-full object-cover object-center" />
        <div className="iwc-hero-overlay absolute inset-0 -z-10" />
        <div className="iwc-container py-10 sm:py-14">
          <Link to="/" className="mb-7 inline-flex items-center gap-2 text-xs text-foreground/70"><ArrowLeft className="h-3 w-3" />JAT HUB</Link>
          <p className="mb-5 text-sm font-semibold iwc-accent">INVENTION WORLD CUP 2027 — CAMBRIDGE</p>
          <div className="max-w-3xl" aria-live="polite" aria-atomic="true"><span className="iwc-badge">{active.badge}</span><h1 className="mt-5 text-3xl font-bold leading-tight sm:text-5xl lg:text-6xl">{active.title}</h1><p className="mt-6 max-w-2xl text-base leading-relaxed text-foreground/85 sm:text-lg">{active.copy}</p></div>
          {slide === 1 && <div className="mt-5 flex flex-wrap gap-5">{organisers.map(o => <div key={o.name} className="flex items-center gap-2 text-xs"><img src={o.logo} className="iwc-mini-logo" alt={o.name} />{o.region}</div>)}</div>}
          <div className="mt-9 flex items-center justify-between gap-4"><span className="text-xs text-foreground/60">{String(slide + 1).padStart(2,'0')} / 03 · THE FIRST EDITION</span><div className="flex items-center gap-2"><Button variant="outline" size="icon" aria-label="Previous slide" onClick={() => setSlide(s => (s + 2) % 3)}><ChevronLeft /></Button>{slides.map((s,i) => <Button key={s.badge} size="icon-sm" variant="ghost" aria-label={`Show ${s.badge} slide`} aria-pressed={i === slide} className="iwc-slide-dot" onClick={() => setSlide(i)}><span className={i === slide ? 'iwc-dot iwc-action' : 'iwc-dot'} /></Button>)}<Button variant="outline" size="icon" aria-label="Next slide" onClick={() => setSlide(s => (s + 1) % 3)}><ChevronRight /></Button></div></div>
        </div>
      </section>
      <section className="iwc-callout border-y border-border"><div className="iwc-container flex flex-wrap items-center justify-between gap-6 py-8"><div className="max-w-2xl"><p className="iwc-eyebrow">Registration for the 2027 Competition is open</p><p className="mt-2 text-sm leading-relaxed">Register and submit your Proposal by 28 February 2027 (23:59 UK time). Individuals and teams of up to 5, aged 10–25.</p></div><div className="flex flex-wrap items-center gap-5"><span className="font-semibold iwc-accent">“Inventors, assemble!”</span></div></div></section>
      <div className="iwc-container">
        <section id="about" className="iwc-section"><p className="iwc-eyebrow">IDEAS. INVENTIONS. IMPACT.</p><h2 className="iwc-heading mt-3 max-w-3xl">Invention World Cup is the Starting Line for Young Inventors</h2><p className="iwc-body mt-6 max-w-3xl">Founded by JatHub, Global YLA and the Hong Kong Innovative STEAM Research Association (HKISRA), the Invention World Cup is a new international competition where young people turn ideas into working inventions. Our first edition opens in 2027 and leads to a Grand Final in Cambridge on Tuesday 24 August.</p><div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">{pillars.map(p => <article key={p.title} className="iwc-card p-7"><p.icon className="mb-6 h-7 w-7 iwc-accent" /><h3 className="text-xl font-bold">{p.title}</h3><p className="iwc-body mt-4 text-sm">{p.copy}</p></article>)}</div></section>
        <section id="competition" className="iwc-section border-t border-border"><p className="iwc-eyebrow">First edition · Grand Final · Tuesday 24 August 2027 · Cambridge</p><div className="mt-4 grid gap-8 lg:grid-cols-2"><div><h2 className="iwc-heading">Join the first<br />Invention World Cup</h2><p className="iwc-body mt-6">A global science and invention competition for young people aged 10–25. Submit your Proposal, present it in a Zoom interview, compete at a regional round in Asia, Europe or the Americas, and bring your invention to the Grand Final in Cambridge.</p><div className="mt-7 flex flex-wrap gap-3"><Button asChild variant="outline" size="lg"><Link to="/iwcup/competition">How it works<ArrowRight /></Link></Button></div></div><div className="grid gap-3">{[
          ['About','Why this competition','Our approach and the organisations behind it.','about'],
          ['Competition','How it works','Who can enter, the stages, age tiers and fields, fees, judging and key dates.','competition'],
          ['Awards',`Medals and the £${competitionRules.grandPrize.toLocaleString('en-GB')} Grand Prize`,'Regional Gold, Silver and Bronze, and the Grand Final Champion and runners-up.','awards'],
          ['Safeguarding','Keeping young people safe','Our commitments for participants aged 10–25.','safeguarding'],
        ].map(([label,title,copy,path]) => <Link key={label} to={`/iwcup/${path}`} className="iwc-card iwc-link-card flex items-center justify-between gap-5 p-5"><div><p className="mb-1 text-xs iwc-accent">{label}</p><h3 className="font-bold">{title}</h3><p className="mt-2 text-sm text-muted-foreground">{copy}</p></div><ArrowUpRight className="h-5 w-5 shrink-0" /></Link>)}</div></div></section>
        <section id="founders" className="iwc-section border-t border-border"><p className="iwc-eyebrow">A GLOBAL COLLABORATION</p><h2 className="iwc-heading mt-3">Who organises the Invention World Cup</h2><p className="iwc-body mt-5 max-w-2xl">The competition is organised by three organisations. Visit their official websites to find out more about each one.</p><div className="mt-8 grid gap-4 md:grid-cols-3">{organisers.map(o => <a key={o.name} href={o.url} target="_blank" rel="noopener noreferrer" className="iwc-card iwc-link-card flex flex-col p-6"><span className="iwc-eyebrow">{o.region}</span><div className="iwc-logo-frame my-6"><img src={o.logo} alt={`${o.name} logo`} loading="lazy" /></div><h3 className="mb-4 text-lg font-bold">{o.name}</h3><span className="mt-auto flex items-center gap-2 text-sm iwc-accent">{o.domain}<ArrowUpRight className="h-4 w-4" /></span></a>)}</div><h3 className="mb-6 mt-12 text-xl font-bold">Our Co-organisers</h3><div className="grid gap-8 sm:grid-cols-3">{[[hkysa.url,'Hong Kong Young Scientist Association'],[eiseikai.url,'Eisei Kai'],[regenerative.url,'Japan Association for Regenerative Medicine and Anti-Aging']].map(([url,name]) => <div key={name}><div className="iwc-logo-frame mb-4"><img src={url} alt={name} loading="lazy" /></div><p className="text-sm font-medium">{name}</p></div>)}</div></section>
        <IWCupTimeline />
        <section id="venue" className="iwc-section border-t border-border"><p className="iwc-eyebrow">THE ROAD TO CAMBRIDGE</p><h2 className="iwc-heading mt-3">Regional rounds and the Grand Final</h2><p className="iwc-body mt-5 max-w-3xl">The regional round is the semi-final. Entrants present in person in their region, and those who advance go on to the Grand Final in Cambridge.</p><div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{regions.map(([region,place,date]) => <article className="iwc-card p-6" key={region}><MapPin className="mb-5 h-5 w-5 iwc-accent" /><h3 className="text-xl font-bold">{region}</h3><p className="iwc-body mt-3 text-sm">{place}</p><p className="mt-5 border-t border-border pt-4 text-sm">{date}</p></article>)}</div><p className="mt-5 text-xs text-muted-foreground">Venues and dates marked provisional may still change.</p><div className="iwc-final mt-8 flex flex-wrap items-center justify-between gap-6 border-y border-border py-8"><div><p className="iwc-eyebrow">GRAND FINAL · TUESDAY 24 AUGUST 2027</p><h3 className="mt-3 text-2xl font-bold">McCrum Lecture Theatre</h3><p className="iwc-body mt-2">Corpus Christi College, Cambridge · 150 seats</p></div><Button variant="outline" asChild><Link to="/iwcup/venue">About the venue<ArrowRight /></Link></Button></div></section>
        <section id="awards" className="iwc-section border-t border-border"><Trophy className="mb-5 h-8 w-8 iwc-accent" /><h2 className="iwc-heading">Medals and the £5,000 Grand Prize</h2><div className="mt-6 grid gap-6 md:grid-cols-2"><p className="iwc-body">Regional Gold, Silver and Bronze recognise young inventors at the regional rounds. At Cambridge, the Grand Final celebrates the Champion, first runner-up and second runner-up.</p><div><Button variant="outline" asChild><Link to="/iwcup/awards">Explore the awards<ArrowUpRight /></Link></Button></div></div></section>
        <section id="safeguarding" className="iwc-section border-t border-border"><ShieldCheck className="mb-5 h-8 w-8 iwc-accent" /><h2 className="iwc-heading">Keeping young people safe</h2><p className="iwc-body my-6 max-w-2xl">Our commitments for participants aged 10–25. Read the competition’s official safeguarding and privacy policies before taking part.</p><div className="flex flex-wrap gap-3"><Button asChild variant="outline"><Link to="/iwcup/safeguarding">Safeguarding<ArrowUpRight /></Link></Button><Button asChild variant="outline"><Link to="/iwcup/privacy">Privacy<ArrowUpRight /></Link></Button></div></section>
        <section id="partnership" className="iwc-section border-t border-border"><p className="iwc-eyebrow">BUILD THE FUTURE WITH US</p><h2 className="iwc-heading mt-3">Our Partners and Contributors</h2><div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"><article className="iwc-card p-6"><p className="iwc-eyebrow">Platinum Partner</p><div className="iwc-logo-frame my-5"><img src={codelifeai.url} alt="CodeLifeAI" loading="lazy" /></div><h3 className="font-bold">CodeLifeAI</h3></article>{[1,2,3].map(n => <Link key={n} className="iwc-placeholder flex min-h-48 items-center justify-center rounded-md border border-dashed border-border text-xs text-muted-foreground" to="/iwcup/sponsor">YOUR LOGO HERE<ArrowUpRight className="ml-3 h-4 w-4" /></Link>)}</div><div className="mt-8 flex flex-wrap items-center gap-5"><Button variant="outline" asChild><Link to="/iwcup/sponsor">Become a partner<ArrowUpRight /></Link></Button><p className="text-sm text-muted-foreground">Send us an enquiry and we will reply with the partnership pack.</p></div></section>
      </div>
      <section className="iwc-callout border-y border-border"><div className="iwc-container flex flex-wrap items-center justify-between gap-8 py-14"><div className="max-w-2xl"><p className="iwc-eyebrow mb-4">YOUR NEXT BIG IDEA STARTS HERE</p><h2 className="iwc-heading">Registration closes<br />28 February 2027</h2><p className="iwc-body mt-5">Individuals and teams of up to 5, aged 10–25. Submit your idea now and take the first step towards the Grand Final in Cambridge.</p></div></div></section>
    </main>

  </div>;
}