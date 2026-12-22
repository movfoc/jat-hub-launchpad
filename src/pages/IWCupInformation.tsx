import { useEffect } from 'react';
import { iwcupPages } from '@/data/iwcupPages';
import IWCupContent from '@/components/IWCupContent';

export default function IWCupInformation({ page }: { page: string }) {
  const content = iwcupPages[page];
  useEffect(() => {
    const old = document.title;
    document.title = `${content.title} | Invention World Cup 2027 | JatHub`;
    return () => { document.title = old; };
  }, [content.title]);
  return <main className={`iwc-information iwc-information-${page}`}>
    {(page === 'privacy' || page === 'safeguarding') && <aside className="iwc-policy-note">This is the competition organiser’s published policy, reproduced for reference. References to “we”, registration systems and website services describe Invention World Cup and its official website, not JatHub’s website. Details marked “TO CONFIRM” remain unconfirmed by the organiser.</aside>}
    {content.nodes.map((node,i) => <IWCupContent key={i} node={node} />)}
  </main>;
}