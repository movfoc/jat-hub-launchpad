import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { Lightbulb, Menu, X, Globe2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import '@/styles/iwcup.css';

const navigation = [['About','about'],['Competition','competition'],['Venue','venue'],['Awards','awards'],['Safeguarding','safeguarding'],['Partnership','sponsor']];
export default function IWCupLayout() {
  const [menu, setMenu] = useState(false);
  const location = useLocation();
  useEffect(() => {
    setMenu(false);
    const frame = requestAnimationFrame(() => {
      if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
      else window.scrollTo(0, 0);
    });
    return () => cancelAnimationFrame(frame);
  }, [location.pathname, location.hash]);
  return <div className="iwc-page min-h-screen bg-background text-foreground">
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur-xl">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-4 py-4 lg:px-8">
        <Link to="/iwcup" className="flex min-w-0 items-center gap-3"><Lightbulb className="h-8 w-8 shrink-0 iwc-accent" /><span className="text-sm font-bold sm:text-base">Invention World Cup <span className="iwc-accent">2027</span><span className="block text-xs font-normal text-muted-foreground">Cambridge · Founded with JatHub</span></span></Link>
        <nav aria-label="Competition navigation" className="hidden gap-5 text-xs xl:flex">{navigation.map(([name,path]) => <NavLink className={({isActive}) => isActive ? 'iwc-accent' : 'iwc-link'} key={path} to={`/iwcup/${path}`}>{name}</NavLink>)}</nav>
        <div className="flex items-center gap-2"><div className="hidden sm:block"><Select value="en" onValueChange={lang => { if(lang !== 'en') window.location.assign(`https://iwcup.com${location.pathname.replace('/iwcup','') || '/'}?lang=${lang}`); }}><SelectTrigger className="w-[140px]" aria-label="Language"><Globe2 className="h-4 w-4" /><SelectValue /></SelectTrigger><SelectContent className="iwc-page">{[['en','English'],['zh-CN','简体中文'],['zh-HK','繁體中文'],['ja','日本語'],['ko','한국어'],['es','Español']].map(([value,label]) => <SelectItem key={value} value={value}>{label}</SelectItem>)}</SelectContent></Select></div><Button size="icon" variant="ghost" className="xl:hidden" aria-label={menu ? 'Close navigation' : 'Open navigation'} aria-expanded={menu} onClick={() => setMenu(!menu)}>{menu ? <X /> : <Menu />}</Button></div>
      </div>
      {menu && <nav aria-label="Mobile competition navigation" className="grid grid-cols-2 gap-4 border-t border-border px-6 py-5 xl:hidden">{navigation.map(([name,path]) => <NavLink key={path} to={`/iwcup/${path}`}>{name}</NavLink>)}{[['zh-CN','简体中文'],['zh-HK','繁體中文'],['ja','日本語'],['ko','한국어'],['es','Español']].map(([lang,label]) => <a key={lang} href={`https://iwcup.com${location.pathname.replace('/iwcup','') || '/'}?lang=${lang}`}>{label}</a>)}</nav>}
    </header>
    <Outlet />
    <footer className="iwc-container py-12"><div className="mb-10 flex flex-wrap items-start justify-between gap-6"><Link to="/" className="flex items-center gap-3 font-bold"><Lightbulb className="iwc-accent" />Invention World Cup <span className="iwc-accent">2027</span></Link><div className="flex flex-wrap gap-x-5 gap-y-3 text-xs text-muted-foreground">{['LinkedIn','Instagram','WeChat','YouTube','TikTok','Xiaohongshu (RED)'].map(s => <span key={s}>{s} <span className="block text-[10px]">Coming soon</span></span>)}</div></div><div className="grid grid-cols-2 gap-8 text-sm sm:grid-cols-3 lg:grid-cols-5">{[
      ['Newsletters',['Contact',`/iwcup/sponsor`]],
      ['Competition',['About','/iwcup/about'],['Format',`/iwcup/competition#format`],['Timeline','/iwcup/competition#timeline'],['Venue','/iwcup/venue'],['Judging',`/iwcup/competition#judging`],['Awards','/iwcup/awards']],
      ['Take part',['Who can enter',`/iwcup/competition#eligibility`],['Project fields',`/iwcup/competition#categories`]],
      ['Policies',['Safeguarding',`/iwcup/safeguarding`],['Privacy',`/iwcup/privacy`]],
      ['About',['Founding organisations','/iwcup/about#founders'],['Partners','/iwcup#partnership'],['Become a partner',`/iwcup/sponsor`],['Contact',`/iwcup/sponsor`]],
    ].map(([heading,...links]) => <div key={String(heading)}><h3 className="mb-4 font-bold">{String(heading)}</h3><ul className="space-y-3 text-muted-foreground">{links.map(l => <li key={l[0]}><Link className="iwc-link" to={l[1]}>{l[0]}</Link></li>)}</ul></div>)}</div><div className="iwc-body mt-10 space-y-3 border-t border-border pt-7 text-xs"><p>© 2026 Invention World Cup. All rights reserved.</p><p>Organised by Hong Kong Innovative STEAM Research Association (HKISRA) （香港創新科技教育研究聯會）</p><p>The Grand Final is held in Cambridge at a hired venue; this does not imply endorsement by the University of Cambridge or its colleges. This competition is not affiliated with the iGEM Foundation. Photo of Corpus Christi College: <a href="https://commons.wikimedia.org/wiki/File:Corpus_Christi_College_New_Court,_Cambridge,_UK_-_Diliff.jpg" className="underline">Diliff</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0/" className="underline">CC BY-SA 3.0</a>, via Wikimedia Commons.</p><div className="flex flex-wrap gap-6 pt-3"><Link to="/iwcup/sponsor">Contact us</Link><Link to="/iwcup/privacy">Privacy</Link><Link to="/iwcup/safeguarding">Safeguarding</Link><Link to="/">Back to JatHub</Link></div></div></footer>
  </div>;
}
