import { CalendarDays } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { timelineGroups } from '@/data/iwcup';

export default function IWCupTimeline() {
  const now = new Date();
  const today = (now.getTime() - Date.UTC(2027, 0, 1)) / (Date.UTC(2028, 0, 1) - Date.UTC(2027, 0, 1)) * 100;
  return <section id="timeline" className="iwc-section">
    <div className="mb-5 flex flex-wrap items-center justify-between gap-4"><h2 className="iwc-heading"><span className="iwc-accent">2027</span> Competition Timeline</h2><Button variant="outline" asChild><a href="https://iwcup.com/calendar/iwc-2027.ics"><CalendarDays />Subscribe to Calendar</a></Button></div>
    <p className="mb-8 text-sm text-muted-foreground">Hover, tap or tab to a dot for details. Swipe sideways to see the whole year.</p>
    <div className="overflow-x-auto rounded-md border border-border" tabIndex={0} role="region" aria-label="2027 competition timeline, January to December">
      <div className="min-w-[1000px] p-6">
        <div className="iwc-timeline-row mb-5"><span /><div className="grid grid-cols-12 text-xs text-muted-foreground">{['JAN','FEB','MAR','APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC'].map(m => <span key={m}>{m}</span>)}</div></div>
        {timelineGroups.map((group, groupIndex) => <div key={group.label} className="mb-5"><h3 className="mb-2 text-xs font-bold iwc-accent">{group.label}</h3>{group.rows.map((row, rowIndex) => <div key={row.label} className="iwc-timeline-row"><span className="text-sm">{row.label}</span><div className="iwc-track">
          {today >= 0 && today <= 100 && <div className="iwc-today" style={{left:`${today}%`}}>{groupIndex === 0 && rowIndex === 0 && <span className="iwc-today-label">TODAY</span>}</div>}
          {row.events.map((event, i) => <Popover key={i}><Tooltip><TooltipTrigger asChild><PopoverTrigger asChild><Button variant="ghost" size="icon-sm" className={`iwc-milestone ${event.action ? 'iwc-action' : 'iwc-notification'}`} style={{left:`${event.position}%`}} aria-label={`${event.title}, ${event.date}`}><span className="iwc-dot" /></Button></PopoverTrigger></TooltipTrigger><TooltipContent className="max-w-72"><strong>{event.title}</strong><p>{event.date}</p><p>{event.description}</p></TooltipContent></Tooltip><PopoverContent className="iwc-page w-80"><strong>{event.title}</strong><p className="my-2 text-sm iwc-accent">{event.date}</p><p className="text-sm text-muted-foreground">{event.description}</p><p className="mt-3 text-xs">{event.action ? 'Requires Action by Team' : 'Notification by Invention World Cup'}</p></PopoverContent></Popover>)}
        </div></div>)}</div>)}
      </div>
    </div>
    <div className="mt-5 flex flex-wrap gap-x-6 gap-y-3 text-xs text-muted-foreground"><b>Legend</b><span className="flex items-center gap-2"><i className="iwc-dot iwc-action" />Requires Action by Team</span><span className="flex items-center gap-2"><i className="iwc-dot iwc-notification" />Notification by Invention World Cup</span></div>
  </section>;
}