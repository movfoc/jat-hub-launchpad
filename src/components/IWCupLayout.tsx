import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { Menu, X, Globe2 } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import '@/styles/iwcup.css';

import emblem from '@/assets/iwcup/logo-emblem.svg.asset.json';
import wordmark from '@/assets/iwcup/logo-wordmark.svg.asset.json';

const navigation = [['About','about'],['Competition','competition'],['Venue','venue'],['Awards','awards'],['Safeguarding','safeguarding'],['Partnership','sponsor']];
export default function IWCupLayout() {
  const [menu, setMenu] = useState(false);
  const location = useLocation();
  const sharePage = location.pathname.replace(/^\/iwcup\/?/, '').split('/')[0];
  const shareSlug = ['about', 'competition', 'venue', 'awards', 'safeguarding', 'sponsor', 'privacy'].includes(sharePage) ? sharePage : '';
  const shareUrl = `https://jathub.com/iwcup${shareSlug ? `-${shareSlug}` : ''}-share.html`;
  useEffect(() => {
    setMenu(false);
    const frame = requestAnimationFrame(() => {
      if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
      else window.scrollTo({top:0,left:0,behavior:'instant'});
    });
    return () => cancelAnimationFrame(frame);
  }, [location.pathname, location.hash]);
  return <div className="iwc-page">
    <header>
      <div className="wrap nav">
        <Link to="/iwcup" className="logo logo-link" aria-label="Invention World Cup — home"><img className="logo-emblem" src={emblem.url} alt="" /><img className="logo-wordmark" src={wordmark.url} alt="" /></Link>
        <button type="button" className="nav-toggle" aria-label={menu ? 'Close navigation' : 'Open navigation'} aria-expanded={menu} aria-controls="iwcup-navigation" onClick={() => setMenu(!menu)}>{menu ? <X className="nav-ic" /> : <Menu className="nav-ic" />}</button>
        <nav id="iwcup-navigation" aria-label="Competition navigation" className={`links${menu ? ' open' : ''}`}>{navigation.map(([name,path]) => <NavLink key={path} to={`/iwcup/${path}`}>{name}</NavLink>)}
          <div className="iwc-mobile-languages">{[['zh-CN','简体中文'],['zh-HK','繁體中文'],['ja','日本語'],['ko','한국어'],['es','Español']].map(([lang,label]) => <a key={lang} href={`https://iwcup.com${location.pathname.replace('/iwcup','') || '/'}?lang=${lang}`}>{label}</a>)}</div>
        </nav>
        <Select value="en" onValueChange={lang => { if(lang !== 'en') window.location.assign(`https://iwcup.com${location.pathname.replace('/iwcup','') || '/'}?lang=${lang}`); }}><SelectTrigger className="iwc-language" aria-label="Language"><Globe2 /><SelectValue /></SelectTrigger><SelectContent className="iwc-page">{[['en','English'],['zh-CN','简体中文'],['zh-HK','繁體中文'],['ja','日本語'],['ko','한국어'],['es','Español']].map(([value,label]) => <SelectItem key={value} value={value}>{label}</SelectItem>)}</SelectContent></Select>
      </div>
    </header>
    <Outlet />
    <div className="wrap py-6"><a className="btn" href={`https://wa.me/?text=${encodeURIComponent(`Invention World Cup 2027 — Cambridge\n${shareUrl}`)}`} target="_blank" rel="noopener noreferrer">Share via WhatsApp</a></div>
    <footer><div className="wrap"><div className="mb-10 flex flex-wrap items-start justify-between gap-6"><Link to="/iwcup" className="logo logo-link" aria-label="Invention World Cup — home"><img className="logo-emblem" src={emblem.url} alt="" /><img className="logo-wordmark" src={wordmark.url} alt="" /></Link><div className="flex flex-wrap gap-x-5 gap-y-3 text-xs text-muted-foreground">{['LinkedIn','Instagram','WeChat','YouTube','TikTok','Xiaohongshu (RED)'].map(s => <span key={s}>{s} <span className="block text-[10px]">Coming soon</span></span>)}</div></div><div className="grid grid-cols-2 gap-8 text-sm sm:grid-cols-3 lg:grid-cols-5">{[
      ['Newsletters',['Contact',`/iwcup/sponsor`]],
      ['Competition',['About','/iwcup/about'],['Format',`/iwcup/competition#format`],['Timeline','/iwcup/competition#timeline'],['Venue','/iwcup/venue'],['Judging',`/iwcup/competition#judging`],['Awards','/iwcup/awards']],
      ['Take part',['Who can enter',`/iwcup/competition#eligibility`],['Project fields',`/iwcup/competition#categories`]],
      ['Policies',['Safeguarding',`/iwcup/safeguarding`],['Privacy',`/iwcup/privacy`]],
      ['About',['Founding organisations','/iwcup/about#founders'],['Partners','/iwcup#sponsors'],['Become a partner',`/iwcup/sponsor`],['Contact',`/iwcup/sponsor`]],
    ].map(([heading,...links]) => <div key={String(heading)}><h3 className="mb-4 font-bold">{String(heading)}</h3><ul className="space-y-3 text-muted-foreground">{links.map(l => <li key={l[0]}><Link className="iwc-link" to={l[1]}>{l[0]}</Link></li>)}</ul></div>)}</div><div className="iwc-body mt-10 space-y-3 border-t border-border pt-7 text-xs"><p>© 2026 Invention World Cup. All rights reserved.</p><p>Organised by Hong Kong Innovative STEAM Research Association (HKISRA) （香港創新科技教育研究聯會）</p><p>The Grand Final is held in Cambridge at a hired venue; this does not imply endorsement by the University of Cambridge or its colleges. This competition is not affiliated with the iGEM Foundation. Photo of Corpus Christi College: <a href="https://commons.wikimedia.org/wiki/File:Corpus_Christi_College_New_Court,_Cambridge,_UK_-_Diliff.jpg" className="underline">Diliff</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0/" className="underline">CC BY-SA 3.0</a>, via Wikimedia Commons.</p><div className="flex flex-wrap gap-6 pt-3"><Link to="/iwcup/sponsor">Contact us</Link><Link to="/iwcup/privacy">Privacy</Link><Link to="/iwcup/safeguarding">Safeguarding</Link><Link to="/">Back to JatHub</Link></div></div></div></footer>
  </div>;
}
