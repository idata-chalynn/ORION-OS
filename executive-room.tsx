"use client";

import { useMemo, useState } from "react";
import { missions, projects } from "@/lib/data";
import { ArrowUpRight, CheckCircle2, Circle, MoreHorizontal, Send, Sparkles } from "./icons";

function Card({ className = "", children }: { className?: string; children: React.ReactNode }) {
  return <section className={`rounded-[22px] border border-line/80 bg-panel/90 shadow-soft backdrop-blur ${className}`}>{children}</section>;
}

export function ExecutiveRoom() {
  const [items, setItems] = useState(missions);
  const [command, setCommand] = useState("");
  const progress = useMemo(() => Math.round((items.filter(x => x.done).length / items.length) * 100), [items]);

  return (
    <main className="p-5 md:p-8">
      <div className="mx-auto max-w-[1500px]">
        <div className="mb-7 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div><p className="mb-2 text-sm font-medium text-orion">Monday · Executive briefing ready</p><h2 className="text-3xl font-semibold tracking-tight md:text-4xl">Good morning, Founder.</h2><p className="mt-2 text-sm text-muted">Your studio is online. Orion has prepared today’s priorities.</p></div>
          <div className="flex items-center gap-2 rounded-2xl border border-line bg-white/70 px-4 py-3 text-sm"><span className="h-2.5 w-2.5 rounded-full bg-emerald-500"/><span className="font-semibold">Studio Online</span><span className="text-muted">· 4 AI agents active</span></div>
        </div>

        <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_330px]">
          <div className="space-y-5">
            <Card className="overflow-hidden">
              <div className="grid gap-0 lg:grid-cols-[1.35fr_.65fr]">
                <div className="p-6 md:p-8">
                  <div className="mb-5 flex items-center justify-between"><div className="flex items-center gap-2"><span className="grid h-9 w-9 place-items-center rounded-xl bg-orion text-white"><Sparkles size={17}/></span><div><p className="text-sm font-semibold">Orion Executive Brief</p><p className="text-xs text-muted">Prepared 08:45</p></div></div><button className="text-muted"><MoreHorizontal size={19}/></button></div>
                  <h3 className="max-w-3xl text-2xl font-semibold leading-snug">Prioritize the White Dress campaign and let BaiCha lead today’s TikTok review.</h3>
                  <p className="mt-3 max-w-3xl text-sm leading-6 text-muted">The product matches current brand positioning, existing content assets are ready, and the campaign can move from review to production today.</p>
                  <div className="mt-6 flex flex-wrap gap-3"><button className="rounded-xl bg-ink px-5 py-3 text-sm font-semibold text-white">Approve mission</button><button className="rounded-xl border border-line bg-white px-5 py-3 text-sm font-semibold">Review plan</button><button className="rounded-xl px-4 py-3 text-sm font-medium text-muted">Dismiss</button></div>
                </div>
                <div className="border-t border-line bg-[#F2F5FB] p-6 lg:border-l lg:border-t-0">
                  <p className="text-xs font-semibold uppercase tracking-[.16em] text-muted">Confidence</p><div className="mt-3 flex items-end gap-2"><span className="text-4xl font-semibold">94%</span><span className="mb-1 text-xs font-semibold text-emerald-600">High</span></div>
                  <div className="mt-4 h-2 overflow-hidden rounded-full bg-white"><div className="h-full w-[94%] rounded-full bg-orion"/></div>
                  <div className="mt-8 space-y-4 text-sm"><div className="flex justify-between"><span className="text-muted">Best character</span><span className="font-semibold">BaiCha</span></div><div className="flex justify-between"><span className="text-muted">Best platform</span><span className="font-semibold">TikTok</span></div><div className="flex justify-between"><span className="text-muted">Recommended time</span><span className="font-semibold">18:30</span></div></div>
                </div>
              </div>
            </Card>

            <div className="grid gap-5 lg:grid-cols-2">
              <Card className="p-6">
                <div className="flex items-center justify-between"><div><p className="text-sm font-semibold">Today’s Missions</p><p className="mt-1 text-xs text-muted">{progress}% completed</p></div><span className="rounded-lg bg-[#EEF3FF] px-3 py-1.5 text-xs font-semibold text-orion">{items.filter(i=>i.done).length}/{items.length}</span></div>
                <div className="mt-5 h-2 rounded-full bg-[#ECE8DF]"><div className="h-full rounded-full bg-orion transition-all" style={{ width: `${progress}%` }}/></div>
                <div className="mt-5 space-y-2">
                  {items.map((item, i) => <button key={item.title} onClick={() => setItems(v => v.map((x, index) => index === i ? {...x, done: !x.done} : x))} className="flex w-full items-center gap-3 rounded-xl px-2 py-3 text-left hover:bg-white"><span className={item.done ? "text-orion" : "text-muted"}>{item.done ? <CheckCircle2 size={20}/> : <Circle size={20}/>}</span><span className={`min-w-0 flex-1 text-sm ${item.done ? "text-muted line-through" : "font-medium"}`}>{item.title}</span><span className="text-xs text-muted">{item.owner}</span></button>)}
                </div>
              </Card>

              <Card className="p-6">
                <div className="flex items-center justify-between"><div><p className="text-sm font-semibold">Active Projects</p><p className="mt-1 text-xs text-muted">3 projects in motion</p></div><button className="text-xs font-semibold text-orion">View all</button></div>
                <div className="mt-5 space-y-4">{projects.map(project => <div key={project.name} className="rounded-2xl border border-line bg-white/70 p-4"><div className="flex items-start justify-between"><div><p className="text-sm font-semibold">{project.name}</p><p className="mt-1 text-xs text-muted">{project.status}</p></div><ArrowUpRight size={17} className="text-muted"/></div><div className="mt-4 flex items-center gap-3"><div className="h-1.5 flex-1 rounded-full bg-[#ECE8DF]"><div className="h-full rounded-full bg-champagne" style={{width:`${project.progress}%`}}/></div><span className="text-xs font-semibold">{project.progress}%</span></div></div>)}</div>
              </Card>
            </div>

            <Card className="p-5 md:p-6">
              <div className="flex items-center gap-3"><div className="grid h-11 w-11 place-items-center rounded-2xl bg-orion text-white"><Sparkles size={19}/></div><div><p className="text-sm font-semibold">Orion Console</p><p className="text-xs text-muted">Command your AI company in natural language.</p></div></div>
              <div className="mt-5 flex items-center gap-3 rounded-2xl border border-line bg-white p-2 pl-4 focus-within:border-orion"><input value={command} onChange={e=>setCommand(e.target.value)} placeholder="What would you like to accomplish today?" className="min-w-0 flex-1 bg-transparent py-3 text-sm outline-none"/><button onClick={()=>setCommand("")} className="grid h-11 w-11 place-items-center rounded-xl bg-ink text-white"><Send size={17}/></button></div>
              <div className="mt-3 flex flex-wrap gap-2">{["Create TikTok review","Build a campaign","Generate lookbook","Analyze performance"].map(x=><button key={x} onClick={()=>setCommand(x)} className="rounded-full border border-line bg-white/70 px-3 py-2 text-xs font-medium text-muted hover:text-ink">{x}</button>)}</div>
            </Card>
          </div>

          <aside className="space-y-5">
            <Card className="p-5"><div className="flex items-center justify-between"><p className="text-sm font-semibold">Executive KPI</p><span className="text-xs font-semibold text-emerald-600">+12.4%</span></div><div className="mt-5 grid grid-cols-2 gap-3">{[["Reach","184K"],["Orders","42"],["Videos","8"],["Conversion","4.8%"]].map(([k,v])=><div key={k} className="rounded-2xl bg-white/80 p-4"><p className="text-xs text-muted">{k}</p><p className="mt-1 text-xl font-semibold">{v}</p></div>)}</div></Card>
            <Card className="p-5"><div className="flex items-center justify-between"><p className="text-sm font-semibold">AI Executive Team</p><span className="h-2 w-2 rounded-full bg-emerald-500"/></div><div className="mt-4 space-y-3">{[["OR","Orion","Chief AI Operating Officer","Thinking"],["BC","BaiCha","Head of Fashion Experience","Ready"],["CH","Chalynn","Founder Digital Human","Ready"],["AN","Analytics","Performance Intelligence","Monitoring"]].map(([initial,name,role,status],i)=><div key={name} className="flex items-center gap-3 rounded-xl p-2 hover:bg-white"><div className={`grid h-10 w-10 place-items-center rounded-xl text-xs font-bold ${i===0?"bg-orion text-white":"bg-[#EEE8DD]"}`}>{initial}</div><div className="min-w-0 flex-1"><p className="truncate text-sm font-semibold">{name}</p><p className="truncate text-[11px] text-muted">{role}</p></div><span className="text-[11px] font-medium text-muted">{status}</span></div>)}</div></Card>
            <Card className="p-5"><div className="flex items-center justify-between"><p className="text-sm font-semibold">Executive Notes</p><button className="text-xs font-semibold text-orion">Archive</button></div><div className="mt-4 space-y-3">{[["Lookbook ready","BaiCha Summer Lookbook needs approval"],["Campaign insight","White dress engagement is above average"],["Runtime synced","Character identity profiles are current"]].map(([title,desc])=><div key={title} className="rounded-2xl border border-line bg-white/70 p-4"><p className="text-sm font-semibold">{title}</p><p className="mt-1 text-xs leading-5 text-muted">{desc}</p></div>)}</div></Card>
          </aside>
        </div>
      </div>
    </main>
  );
}
