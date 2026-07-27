import {
  LayoutDashboard, FolderKanban, Clapperboard, ShoppingBag,
  Users, BrainCircuit, BarChart3, Settings, Sparkles,
} from "./icons";

const nav = [
  [LayoutDashboard, "Executive Room"],
  [FolderKanban, "Projects"],
  [Clapperboard, "Content Studio"],
  [ShoppingBag, "Commerce"],
  [Users, "Digital Humans"],
  [BrainCircuit, "Knowledge Core"],
  [BarChart3, "Analytics"],
];

export function Sidebar() {
  return (
    <aside className="hidden min-h-screen w-[248px] shrink-0 border-r border-line/80 bg-panel/80 px-4 py-5 backdrop-blur-xl lg:flex lg:flex-col">
      <div className="flex items-center gap-3 px-2">
        <div className="grid h-10 w-10 place-items-center rounded-2xl bg-orion text-white shadow-soft"><Sparkles size={19}/></div>
        <div><p className="text-sm font-bold tracking-[.16em]">ORION OS</p><p className="text-xs text-muted">Executive Edition</p></div>
      </div>
      <nav className="mt-10 space-y-1.5">
        {nav.map(([Icon, label], index) => (
          <button key={label as string} className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm transition ${index === 0 ? "bg-ink text-white shadow-soft" : "text-muted hover:bg-white hover:text-ink"}`}>
            <Icon size={18}/><span>{label as string}</span>
          </button>
        ))}
      </nav>
      <div className="mt-auto rounded-2xl border border-line bg-white/70 p-4">
        <p className="text-xs font-semibold uppercase tracking-wider text-muted">Studio Status</p>
        <div className="mt-3 flex items-center gap-2 text-sm font-semibold"><span className="h-2.5 w-2.5 rounded-full bg-emerald-500"/>All systems ready</div>
        <p className="mt-1 text-xs text-muted">Runtime v0.1 · Synced</p>
      </div>
      <button className="mt-3 flex items-center gap-3 rounded-xl px-3 py-3 text-sm text-muted hover:bg-white hover:text-ink"><Settings size={18}/>Settings</button>
    </aside>
  );
}
