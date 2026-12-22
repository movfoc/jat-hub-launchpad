import { useEffect, useState } from 'react';
import IWCupContent from '@/components/IWCupContent';
import { officialHome, officialSlides } from '@/data/iwcupHome';

export default function IWCup() {
  const [slide, setSlide] = useState(0);
  const [paused, setPaused] = useState(false);
  const [interacting, setInteracting] = useState(false);
  useEffect(() => {
    if (paused || interacting || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = window.setInterval(() => setSlide(s => (s + 1) % 3), 8000);
    return () => window.clearInterval(timer);
  }, [paused, interacting]);
  useEffect(() => {
    const old = document.title;
    document.title = 'Invention World Cup 2027 — Cambridge | JatHub';
    return () => { document.title = old; };
  }, []);
  return <main className="iwc-home">
    <section className="hero" aria-roledescription="carousel" aria-label="Highlights" onMouseEnter={() => setInteracting(true)} onMouseLeave={() => setInteracting(false)} onFocusCapture={() => setInteracting(true)} onBlurCapture={e => { if (!e.currentTarget.contains(e.relatedTarget)) setInteracting(false); }}>
      <div className="hero-slides">{officialSlides.map((node,i) => typeof node === 'string' ? null : <IWCupContent key={i} node={{...node, className:`${node.className}${i === slide ? ' is-active' : ''}`, 'aria-hidden': i !== slide, ...(i !== slide ? {inert:''} : {})}} />)}</div>
      <div className="hero-controls wrap">
        <button type="button" className="hero-btn" aria-label="Previous slide" onClick={() => setSlide(s => (s+2)%3)}>‹</button>
        <div className="hero-dots">{officialSlides.map((_,i) => <button key={i} type="button" aria-label={`Show slide ${i+1}`} aria-current={i === slide ? 'true' : 'false'} onClick={() => setSlide(i)} />)}</div>
        <button type="button" className="hero-btn" aria-label="Next slide" onClick={() => setSlide(s => (s+1)%3)}>›</button>
        <button type="button" className="hero-btn hero-pause" aria-label={paused ? 'Play slideshow' : 'Pause slideshow'} onClick={() => setPaused(!paused)}>{paused ? '▶' : 'Ⅱ'}</button>
      </div>
    </section>
    {officialHome.map((node,i) => <IWCupContent key={i} node={node} />)}
  </main>;
}
