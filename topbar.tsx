import { Bell, Search } from "./icons";

export function Topbar() {
  return (
    <header className="flex h-20 items-center justify-between border-b border-line/70 bg-panel/50 px-5 backdrop-blur-xl md:px-8">
      <div><p className="text-xs font-semibold uppercase tracking-[.18em] text-muted">AI Fashion Studio</p><h1 className="text-lg font-semibold">Digital Executive Room</h1></div>
      <div className="flex items-center gap-2">
        <button className="grid h-10 w-10 place-items-center rounded-xl border border-line bg-white/80 text-muted"><Search size={17}/></button>
        <button className="relative grid h-10 w-10 place-items-center rounded-xl border border-line bg-white/80 text-muted"><Bell size={17}/><span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-orion"/></button>
        <div className="ml-2 flex items-center gap-3 rounded-xl border border-line bg-white/80 py-1.5 pl-2 pr-3">
          <div className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-champagne to-[#E7D7B7] text-xs font-bold">CH</div>
          <div className="hidden sm:block"><p className="text-xs font-semibold">Founder Chalynn</p><p className="text-[11px] text-muted">Creative Director</p></div>
        </div>
      </div>
    </header>
  );
}
