import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, CalendarDays, MapPin, Armchair, Store, Printer, LayoutGrid, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import youthLogo from "@/assets/fou/future-of-youth-logo.png.asset.json";
import { youthFloorPlan as plan } from "@/data/youthFloorPlan";

export default function YouthGuildfordFloorPlan() {
  const [selected, setSelected] = useState("overview");
  const [logoAvailable, setLogoAvailable] = useState(true);
  const selectedTable = selected.startsWith("table-") ? Number(selected.slice(6)) : undefined;
  const table = plan.allTables.find(item => item.id === selectedTable);
  const court = plan.courts.find(item => item.id === selected);
  const facility = selected === "photo-booth" ? { name: "Photo booth", detail: "Photo booth against the bottom wall at the bottom-left of the Free Play Area, immediately beside L-shaped tables 47–50." } : selected === "registration" ? { name: "JatHub CIC · Registration", detail: "Two numbered JatHub CIC registration tables against the bottom wall to the left of the main entrance." } : selected === "waiting-points" ? { name: "Player waiting points", detail: "Waiting points outside the bottom-right of courts 02, 03 and 04. Volunteers help players register here." } : undefined;
  const tableCategory = table?.zone === "registration" ? "JatHub CIC · Registration" : table?.zone === "presentation" ? "Presentation" : "Marketplace";
  const title = table ? `${tableCategory} · Table ${String(table.id).padStart(2, "0")}` : facility?.name ?? court?.name ?? (selected === "marketplace" ? "Marketplace" : selected === "singing-dancing" ? "Free Play Area" : "Guildford station floor plan");
  const detail = table ? `4 × 6 ft table · ${table.assignedTo ?? "Unassigned."}` : facility?.detail ?? court?.detail ?? (selected === "marketplace" ? "50 tables, each 4 × 6 ft: the original 44 tables, tables 47–50 in an L shape beside audience seating, and tables 45–46 below tables 34–35 and 36–37 facing the Free Play Area. The S-shaped aisle flows from bottom to top around the central columns. Table allocations are listed below; table 33 is currently unassigned." : selected === "singing-dancing" ? "Free play activities on the bottom-right, with the photo booth at the bottom-left against the wall, beside L-shaped tables 47–50." : "Courts on the left from top to bottom: pickleball & basketball shooting, badminton, interactive area, and audience seating. 50 marketplace tables, two presentation tables and two JatHub CIC registration tables, all numbered. Four tables form an L shape in the former photo booth space; two additional tables face the Free Play Area. The photo booth is at the bottom-left of the Free Play Area beside L-shaped tables 47–50. Court 04 changes to basketball shooting after 3:15 PM. The screen is mounted on the top-centre wall.");

  useEffect(() => {
    const previous = document.title;
    document.title = "Guildford Sport Park Floor Plan | Future of Youth";
    window.scrollTo(0, 0);
    return () => { document.title = previous; };
  }, []);

  return <div className="youth-theme youth-floor-page min-h-screen bg-background text-foreground">
    <header className="border-b border-border bg-card">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-5 py-4 sm:px-8">
        <Link to="/future-of-youth">{logoAvailable ? <img src={youthLogo.url} alt="Future of Youth" className="w-44" onError={() => setLogoAvailable(false)} /> : <span className="inline-block rounded-md bg-primary px-4 py-2 text-xl font-black text-primary-foreground">Future of Youth</span>}</Link>
        <Button asChild variant="ghost"><Link to="/future-of-youth"><ArrowLeft /> Back to event</Link></Button>
      </div>
    </header>
    <main className="mx-auto max-w-7xl px-5 py-9 sm:px-8">
      <div className="flex flex-wrap items-end justify-between gap-5">
        <div>
          <p className="text-sm font-semibold text-muted-foreground">Future of Youth · Guildford station</p>
          <h1 className="mt-2 text-3xl font-black sm:text-4xl">Sport Park floor plan</h1>
          <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-2"><MapPin className="h-4 w-4" />Surrey Sport Park, Guildford</span>
            <span className="inline-flex items-center gap-2"><CalendarDays className="h-4 w-4" />12 December 2026 · 1:15–4:00 PM</span>
          </div>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button asChild><a href={`https://wa.me/?text=${encodeURIComponent("Future of Youth · Guildford Sport Park floor plan\nhttps://jathub.com/guildford-floor-plan-share.html")}`} target="_blank" rel="noopener noreferrer"><MessageCircle /> Share via WhatsApp</a></Button>
          <Button variant="outline" onClick={() => window.print()}><Printer /> Print plan</Button>
        </div>
      </div>
      <div className="mt-7 flex flex-wrap gap-x-8 gap-y-3 border-y border-border py-4 text-sm font-semibold">
        <span className="inline-flex items-center gap-2"><LayoutGrid className="h-5 w-5" />4 activity courts</span>
        <span className="inline-flex items-center gap-2"><Store className="h-5 w-5" />{plan.tables.length} marketplace tables · 4 × 6 ft each + 2 presentation tables + 2 JatHub CIC registration tables</span>
        <span className="inline-flex items-center gap-2"><Armchair className="h-5 w-5" />Audience seating</span>
        <span className="text-muted-foreground">Draft · Courts and tables proportionally scaled</span>
      </div>
      <div className="mt-5 flex flex-wrap gap-2" aria-label="Floor plan areas">
        {[{id:"overview", name:"All areas"}, ...plan.courts, {id:"marketplace",name:"Marketplace"}, {id:"singing-dancing",name:"Free Play Area"}, {id:"photo-booth",name:"Photo booth"}, {id:"registration",name:"JatHub CIC · Registration"}, {id:"waiting-points",name:"Player waiting points"}].map(area =>
          <Button key={area.id} size="sm" variant={selected === area.id ? "default" : "outline"} aria-pressed={selected === area.id} onClick={() => setSelected(area.id)}>{area.name}</Button>)}
      </div>
      <div className="mt-5 overflow-x-auto rounded-lg border border-border bg-muted/30">
        <svg viewBox="0 0 1140 1015" className="floor-drawing block w-full min-w-[720px]" role="img" aria-label="Draft hall floor plan: left-hand courts with pickleball changing to basketball shooting after 3:15 PM, badminton, Interactive Area and audience seating; 50 marketplace tables including four in an L shape and two facing the Free Play Area; Free Play Area with a bottom-left photo booth beside the L-shaped tables; two presentation tables and two JatHub CIC registration tables; all 54 tables numbered">
          <defs><marker id="floor-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" className="floor-arrow" /></marker></defs>
          <rect x="40" y="38" width="1060" height="916" rx="3" className="floor-hall" />
          <text x="85" y="132" className="floor-section-label">ACTIVITY COURTS</text>
          <text x="750" y="132" className="floor-section-label">MARKETPLACE</text>
          <rect {...plan.screen} rx="2" className="floor-screen" />
          <text x="570" y="65" textAnchor="middle" className="floor-small">WALL-MOUNTED SCREEN</text>
          <text x="570" y="132" textAnchor="middle" className="floor-small">2 PRESENTATION TABLES</text>
          <path d="M 530 152 V 912" className="floor-divider" />
          {plan.courts.map((area, index) => <g key={area.id}>
            <rect x="85" y={area.y} data-court="true" width={plan.courtDimensions.width} height={plan.courtDimensions.height} rx="5" className={`floor-court ${selected === area.id ? "floor-selected" : ""}`} />
            <rect x="85" y={area.y} width={plan.courtDimensions.width} height={plan.courtDimensions.height} className="floor-court-lines" />
            <path d={`M 224.75 ${area.y} V ${area.y+plan.courtDimensions.height} M 335.25 ${area.y} V ${area.y+plan.courtDimensions.height} M 85 ${area.y+plan.courtDimensions.height/2} H 475`} className="floor-court-lines" />
            <rect x={280 - (area.id === "pickleball-basketball" ? 350 : 300) / 2} y={area.y+18} width={area.id === "pickleball-basketball" ? 350 : 300} height="52" rx="4" className="floor-label-back" />
            <text x="280" y={area.y+38} textAnchor="middle" className="floor-title">{area.id === "audience" ? "01 · AUDIENCE SEATING" : `0${4-index} · ${area.name.toUpperCase()}`}</text>
            <text x="280" y={area.y+58} textAnchor="middle" className="floor-small">{area.id === "audience" ? "Facing the top-centre wall-mounted screen" : area.changeover ? "After 3:15 PM · Basketball shooting" : "13.4 m × 6.1 m court"}</text>
            {(area.id === "pickleball-basketball" || area.id === "badminton") && <path d={`M 108 ${area.y+plan.courtDimensions.height/2} H 452`} className="floor-net" />}
            {area.id === "yoga" && plan.yogaMats.map((mat, index) => <rect key={index} data-yoga-mat="true" {...mat} rx="3" className="floor-mat" />)}
            {area.id === "audience" && Array.from({length:plan.illustrativeSeating.rows * plan.illustrativeSeating.columns}, (_,i) => <rect key={i} data-chair="true" x={100+(i%plan.illustrativeSeating.columns)*24} y={area.y+72+Math.floor(i/plan.illustrativeSeating.columns)*9} width="11" height="5" rx="1" className="floor-chair" />)}
          </g>)}
          {plan.waitingPoints.map(point => <g key={point.courtId}>
            <rect data-waiting-point={point.courtId} x={point.x} y={point.y} width={point.width} height={point.height} rx="4" className={`floor-market ${point.courtNumber === "04" ? "floor-wait-04" : point.courtNumber === "03" ? "floor-wait-03" : ""} ${selected === "waiting-points" ? "floor-selected" : ""}`} />
            <text x={point.x + point.width / 2} y={point.y + 14} textAnchor="middle" className="floor-small">WAIT · {point.courtNumber}</text>
            <text x={point.x + point.width / 2} y={point.y + 29} textAnchor="middle" className="floor-small">VOLUNTEER</text>
            <text x={point.x + point.width / 2} y={point.y + 44} textAnchor="middle" className="floor-small">SIGN-UP</text>
          </g>)}
          <rect {...plan.singingDancing} rx="5" className={`floor-court ${selected === "singing-dancing" ? "floor-selected" : ""}`} />
          <rect x={plan.singingDancing.x} y={plan.singingDancing.y} width={plan.singingDancing.width} height={plan.singingDancing.height} className="floor-court-lines" />
          <text x={plan.singingDancing.x + plan.singingDancing.width / 2} y={plan.singingDancing.y + plan.singingDancing.height / 2} textAnchor="middle" dominantBaseline="middle" className="floor-title">FREE PLAY AREA</text>
          <text x={plan.singingDancing.x + plan.singingDancing.width / 2} y={plan.singingDancing.y + plan.singingDancing.height / 2 + 22} textAnchor="middle" className="floor-small">Next to the main entrance</text>
          <path d="M 1024 928 V 762" className="floor-aisle" markerEnd="url(#floor-arrow)" />
          <rect {...plan.marketplace} rx="6" className={`floor-market ${selected === "marketplace" ? "floor-selected" : ""}`} />
          <text x="831" y="181" textAnchor="middle" className="floor-title">MARKETPLACE · 4 × 6 ft EACH · ALLOCATIONS BELOW</text>
          <path data-marketplace-flow="true" d={plan.marketplaceFlow.path} className="floor-aisle" markerEnd="url(#floor-arrow)" />
          {plan.allTables.map(table => <g key={table.id} role="button" tabIndex={0} aria-label={`Table ${table.id}, 4 by 6 feet, ${table.zone === "presentation" ? "presentation" : table.assignedTo ?? "unassigned"}`} onClick={() => setSelected(`table-${table.id}`)} onKeyDown={event => {if(event.key === "Enter" || event.key === " "){event.preventDefault();setSelected(`table-${table.id}`);}}} className="floor-table-control">
            <rect data-table="true" data-table-id={table.id} data-presentation-table={table.zone === "presentation" ? "true" : undefined} data-registration={table.zone === "registration" ? "true" : undefined} data-zone={table.zone} x={table.x} y={table.y} width={table.width} height={table.height} className={`floor-table ${selectedTable === table.id || (selected === "registration" && table.zone === "registration") ? "floor-selected" : ""}`} />
            <text x={table.x+table.width/2} y={table.y+table.height/2+5} textAnchor="middle" className="floor-table-number">{String(table.id).padStart(2,"0")}</text>
          </g>)}
          <text x="831" y="752" textAnchor="middle" className="floor-small">S-SHAPED AISLE · BOTTOM TO TOP</text>
          <rect data-photo-booth="true" {...plan.photoBooth} rx="5" className={`floor-market ${selected === "photo-booth" ? "floor-selected" : ""}`} />
          <text x={plan.photoBooth.x + plan.photoBooth.width / 2} y={plan.photoBooth.y + 40} textAnchor="middle" className="floor-small">PHOTO</text>
          <text x={plan.photoBooth.x + plan.photoBooth.width / 2} y={plan.photoBooth.y + 59} textAnchor="middle" className="floor-small">BOOTH</text>
          <text x={866 + plan.tableDimensions.width} y="889" textAnchor="middle" className="floor-small">JatHub CIC</text>
          <text x={866 + plan.tableDimensions.width} y="906" textAnchor="middle" className="floor-small">REGISTRATION</text>
          <rect x={plan.entrance.x} y={plan.entrance.y} width={plan.entrance.width} height="18" className="floor-door-gap" />
          <path d="M 974 953 V 906 M 1074 953 V 906 M 974 906 Q 1021 906 1021 953 M 1074 906 Q 1027 906 1027 953" className="floor-door" />
          <text x="1024" y="990" textAnchor="middle" className="floor-title">MAIN ENTRANCE</text>
        </svg>
      </div>
      <aside className="mt-5 border-l-4 border-primary bg-secondary p-5">
        <div aria-live="polite">
          <h2 className="text-lg font-bold">{title}</h2><p className="mt-1 text-sm leading-relaxed text-muted-foreground">{detail}</p>
        </div>
        <div className="mt-5 border-t border-border pt-4">
          <h3 className="font-bold">Table allocations</h3>
          <p className="mt-1 text-sm text-muted-foreground">53 assigned tables · Table 33 is currently unassigned.</p>
          <ul className="mt-4 grid gap-x-8 gap-y-2 text-sm sm:grid-cols-2 lg:grid-cols-3">
            {plan.tableAllocations.map(({ tableNumbers, party }) => <li key={party} className="flex gap-2">
              <span className="shrink-0 font-semibold">{tableNumbers.length === 1 ? "Table" : "Tables"} {tableNumbers.join(", ")}:</span>
              <span>{party}</span>
            </li>)}
          </ul>
        </div>
      </aside>
      <p className="mt-5 max-w-3xl text-sm leading-relaxed text-muted-foreground">Proposed event layout, not a surveyed venue drawing. Courts use standard doubles dimensions (13.4 × 6.1 m); all tables use 4 × 6 ft footprints at the same scale. Hall boundaries, gaps, chair positions and facilities are indicative, not measured. Aisle widths, seating capacity, accessibility and emergency exits require venue approval before the plan is finalised.</p>
    </main>
  </div>;
}