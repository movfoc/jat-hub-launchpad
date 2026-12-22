import { createElement, useState, type ReactNode, type CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import IWCupTimeline from '@/components/IWCupTimeline';

export type OfficialIWCupNode = string | { tag: string; children: OfficialIWCupNode[]; id?: string; className?: string; href?: string; src?: string; alt?: string; style?: CSSProperties; [key: string]: unknown };

// Trusted, sanitised organiser content only; never render arbitrary HTML or scripts.
export default function IWCupContent({ node }: { node: OfficialIWCupNode }) {
  const [open, setOpen] = useState(false);
  if (typeof node === 'string') return <>{node}</>;
  if (node.tag === 'timeline') return <div className="iwc-timeline-embed"><IWCupTimeline /></div>;
  const { tag, children, href, ...attributes } = node;
  const props = { ...attributes };
  const content = children.map((child, i) => <IWCupContent key={i} node={child} />);
  if (tag === 'nav' && node.className?.includes('doc-toc')) props['aria-label'] = 'Contents';
  if (tag === 'a') {
    if (href?.startsWith('/iwcup') || href?.startsWith('#')) return <Link {...props} to={href}>{content}</Link>;
    if (!href || !/^(https?:\/\/|mailto:|tel:)/.test(href)) return <span {...props}>{content}</span>;
    return <a {...props} href={href} rel="noopener noreferrer">{content}</a>;
  }
  if (tag === 'button' && node.className?.includes('heart-toggle')) {
    return <button {...props} type="button" aria-expanded={open} onClick={event => {
      setOpen(!open);
      event.currentTarget.closest('.heart-box')?.classList.toggle('is-open', !open);
    }}>{content}</button>;
  }
  if (tag === 'img') return <img {...props} alt={node.alt ?? ''} />;
  if (tag === 'br' || tag === 'hr') return createElement(tag, props);
  return createElement(tag, props, content);
}
