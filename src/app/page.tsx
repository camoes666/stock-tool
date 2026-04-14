export default function Home() {
  const tools = [
    {
      href: "/updown",
      title: "물타기 / 불타기 시뮬레이터",
      description: "추가 매수 전후의 평균단가, 손익, 손익분기점 변화를 바로 비교합니다.",
      badge: "Available now",
      accent: "from-indigo-500 via-blue-500 to-fuchsia-500",
    },
    {
      href: "#",
      title: "배당 계산기",
      description: "예상 배당금과 수익률을 정리하는 도구로 확장 예정입니다.",
      badge: "Coming next",
      accent: "from-emerald-500 via-teal-500 to-cyan-500",
    },
    {
      href: "#",
      title: "적정가 계산기",
      description: "밸류에이션 기준으로 가격 구간을 살펴보는 도구로 확장 예정입니다.",
      badge: "Planned",
      accent: "from-amber-400 via-orange-400 to-rose-500",
    },
  ];

  return (
    <main className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[34rem] bg-[radial-gradient(circle_at_12%_10%,_rgba(56,189,248,0.22),_transparent_24%),radial-gradient(circle_at_82%_16%,_rgba(168,85,247,0.2),_transparent_24%),radial-gradient(circle_at_50%_48%,_rgba(244,114,182,0.12),_transparent_26%)]" />
      <div className="mx-auto flex min-h-screen w-full max-w-7xl flex-col px-4 pb-16 pt-6 sm:px-6 lg:px-8">
        <section className="glass-panel mesh-card rounded-[36px] border-white/60 px-6 py-12 shadow-soft sm:px-8 lg:px-12 lg:py-16">
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-fuchsia-200 bg-gradient-to-r from-fuchsia-50 to-sky-50 px-4 py-2 text-sm font-medium text-indigo-700">
              Stock Tool
            </div>
            <h1 className="mt-6 bg-gradient-to-r from-slate-950 via-indigo-800 to-fuchsia-700 bg-clip-text text-4xl font-semibold tracking-tight text-transparent sm:text-5xl lg:text-6xl">
              하나의 레포에서 여러 투자 도구를 관리하는 구조로 정리했습니다.
            </h1>
            <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-600">
              지금은 물타기/불타기 시뮬레이터를 먼저 제공하고, 이후 배당 계산기나 적정가 계산기 같은 도구를 같은
              사이트 안에 계속 추가할 수 있도록 홈 구조를 열어뒀습니다.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                className="inline-flex min-w-36 items-center justify-center rounded-2xl bg-gradient-to-r from-indigo-600 via-blue-600 to-fuchsia-600 px-5 py-3 text-sm font-semibold text-white shadow-soft transition hover:-translate-y-0.5"
                href="/updown"
              >
                물타기 도구 열기
              </a>
            </div>
          </div>
        </section>

        <section className="mt-16">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-blue-700">Tools</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
              이 구조 그대로 도구를 계속 추가하면 됩니다.
            </h2>
            <p className="mt-4 text-base leading-7 text-slate-600 sm:text-lg">
              각 기능은 route 단위로 분리하고, 공통 UI와 스타일은 그대로 재사용하는 방식이 가장 관리하기 쉽습니다.
            </p>
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-3">
            {tools.map((tool) => (
              <a
                key={tool.title}
                className="glass-panel mesh-card rounded-[28px] border-white/70 p-6 shadow-soft transition hover:-translate-y-1"
                href={tool.href}
              >
                <div className={`h-2 w-24 rounded-full bg-gradient-to-r ${tool.accent}`} />
                <div className="mt-5 inline-flex rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-slate-600">
                  {tool.badge}
                </div>
                <h3 className="mt-4 text-2xl font-semibold tracking-tight text-slate-950">{tool.title}</h3>
                <p className="mt-3 leading-7 text-slate-600">{tool.description}</p>
              </a>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
