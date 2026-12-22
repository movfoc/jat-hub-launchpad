import { createElement, useEffect, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { iwcupPages, type IWCupContentNode } from '@/data/iwcupPages';

// Only content tags and explicitly selected attributes are included in the source data.
function renderContent(node: IWCupContentNode, key: number): ReactNode {
  if (typeof node === 'string') return node;
  const props = { key, id: node.id, className: node.className, ...(node.tag === 'nav' && node.className?.includes('doc-toc') ? { 'aria-label': 'Contents' } : {}) };
  const children = node.children.map(renderContent);
  if (node.tag === 'a') {
    if (node.href?.startsWith('/iwcup') || node.href?.startsWith('#')) return <Link {...props} to={node.href}>{children}</Link>;
    if (!node.href || !/^(https?:\/\/|mailto:|tel:)/.test(node.href)) return <span {...props}>{children}</span>;
    return <a {...props} href={node.href} target={node.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer">{children}</a>;
  }
  if (node.tag === 'img') return <img {...props} src={node.src} alt={node.alt} width={1600} height={900} />;
  if (node.tag === 'br' || node.tag === 'hr') return createElement(node.tag, props);
  return createElement(node.tag, props, children);
}

export default function IWCupInformation({ page }: { page: string }) {
  const content = iwcupPages[page];
  useEffect(() => {
    const old = document.title;
    document.title = `${content.title} | Invention World Cup 2027 | JatHub`;
    return () => { document.title = old; };
  }, [content.title]);
  return <main className={`iwc-container iwc-information iwc-information-${page}`}>
    <Link to="/iwcup" className="my-8 inline-flex items-center gap-2 text-sm text-muted-foreground"><ArrowLeft className="h-4 w-4" />Back to Invention World Cup</Link>
    {(page === 'privacy' || page === 'safeguarding') && <aside className="iwc-card mb-8 p-5 text-sm iwc-body">This is the competition organiser’s published policy, reproduced for reference. References to “we”, registration systems and website services describe Invention World Cup and its official website, not JatHub’s website. Details marked “TO CONFIRM” remain unconfirmed by the organiser.</aside>}
    {content.nodes.map(renderContent)}
  </main>;
}