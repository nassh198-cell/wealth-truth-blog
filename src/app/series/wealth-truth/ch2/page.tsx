"use client";

import Link from "next/link";

export default function Chapter1_2Page() {
    return (
        <div className="min-h-screen bg-notebook font-sans text-toss-dark pb-32">
            {/* Top Navigation Bar */}
            <nav className="p-6 border-b border-gray-200 bg-white/50 backdrop-blur-sm sticky top-0 z-50 flex justify-between items-center">
                <Link href="/series/wealth-truth/intro" className="text-sm font-bold text-gray-400 hover:text-toss-dark transition-colors">← DEEP DIVE NOTES</Link>
                <div className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                    <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">Source: 왜 그들만 부자가 되는가</span>
                </div>
                <button className="text-xs font-bold px-3 py-1 bg-toss-dark text-white rounded cursor-help">HELP</button>
            </nav>

            <main className="max-w-6xl mx-auto px-6 pt-12">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">

                    {/* Left: Source Cards (NotebookLM Side) */}
                    <aside className="lg:col-span-4 space-y-6 order-2 lg:order-1">
                        <div className="sticky top-28">
                            <h3 className="text-xs font-black uppercase tracking-widest text-toss-blue mb-6">Original Sources</h3>
                            <div className="space-y-4">
                                <div className="p-4 bg-white border border-gray-200 rounded-2xl shadow-sm hover:shadow-md transition-shadow cursor-default">
                                    <span className="text-[10px] font-bold text-gray-400">BOOK EXCERPT #03</span>
                                    <p className="text-sm leading-relaxed mt-2 text-gray-600 italic">
                                        "정부가 돈을 마음대로 찍어낼 때, 그 돈을 가장 먼저 받는 사람은 부자가 되고, 가장 나중에 받는 사람은 가난해진다."
                                    </p>
                                </div>
                                <div className="p-4 bg-white border border-gray-200 rounded-2xl shadow-sm opacity-50">
                                    <span className="text-[10px] font-bold text-gray-400">HISTORICAL FACT</span>
                                    <p className="text-sm leading-relaxed mt-2 text-gray-600 italic">
                                        로마 제국부터 현대 베네수엘라까지, 화폐 타락은 언제나 제국의 몰락을 예고했다.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </aside>

                    {/* Right: The Whiteboard (Action Area) */}
                    <div className="lg:col-span-8 space-y-16 order-1 lg:order-2">
                        <header>
                            <span className="inline-block px-2 py-1 bg-purple-100 text-purple-700 text-[10px] font-black rounded mb-4">CHAPTER 2</span>
                            <h1 className="text-4xl md:text-5xl font-black tracking-tight leading-tight">
                                누가 <span className="marker-highlight">돈의 주인</span>인가:<br />캔틸런 효과의 비밀
                            </h1>
                        </header>

                        {/* Interactive Whiteboard Card 1 */}
                        <section className="bg-white hand-drawn-border p-8 md:p-12 shadow-xl hover:-translate-y-1 transition-transform">
                            <h3 className="text-2xl font-black mb-6 flex items-center gap-3">
                                <span>🖨️</span> 돈을 찍어내면 모두가 부자가 될까?
                            </h3>
                            <div className="prose prose-lg text-gray-600 leading-relaxed space-y-6">
                                <p>
                                    자, 상상해보자. 어느 날 하늘에서 돈이 비처럼 쏟아졌어. 모두가 10억씩 주웠다고 치자.
                                    그럼 우리 모두 부자가 된 걸까?
                                </p>
                                <div className="bg-notebook p-6 rounded-2xl border-2 border-dashed border-gray-200 text-center">
                                    <p className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-4">Hypothesis Output</p>
                                    <div className="flex flex-col md:flex-row justify-center items-center gap-4 text-lg font-bold">
                                        <div className="bg-white p-4 rounded-xl shadow-sm border">
                                            🍔 햄버거 가격 <br />
                                            <span className="text-toss-blue">5,000원</span>
                                        </div>
                                        <span className="text-2xl animate-bounce">⬆️</span>
                                        <div className="bg-white p-4 rounded-xl shadow-sm border border-red-200">
                                            🍔 햄버거 가격 <br />
                                            <span className="text-red-500">500,000원</span>
                                        </div>
                                    </div>
                                    <p className="text-xs text-gray-500 mt-4">
                                        "돈이 많아지면 물건 값도 같이 오른다. 이것이 <span className='text-toss-dark font-black'>인플레이션</span>의 기본이야."
                                    </p>
                                </div>
                                <p>
                                    하지만 여기서 <strong>무서운 비밀</strong>이 하나 있어. 돈이 풀릴 때, <span className="underline decoration-wavy decoration-red-400">모두에게 동시에 도착하지 않는다</span>는 거야.
                                </p>
                            </div>
                        </section>

                        {/* Active Mission Card */}
                        <section className="bg-toss-dark text-white rounded-[48px] p-10 shadow-2xl overflow-hidden relative">
                            <div className="relative z-10">
                                <span className="text-purple-400 font-black text-xs tracking-widest uppercase block mb-4">Secret Concept</span>
                                <h4 className="text-3xl font-black mb-6">캔틸런 효과 (Cantillon Effect)</h4>
                                <p className="text-gray-400 mb-8 leading-relaxed">
                                    새로 찍힌 돈은 수도관을 흐르는 물과 같아. <br />
                                    수도꼭지(정부/은행)와 가까운 사람은 콸콸 쏟아지는 물을 먼저 받지만, <br />
                                    멀리 있는 서민들은 물이 다 말라버린 뒤에야 비싸진 물가를 마주하게 되지.
                                </p>

                                <div className="bg-white/10 rounded-2xl p-6 backdrop-blur-md border border-white/10">
                                    <div className="flex justify-between items-center text-sm font-bold mb-4">
                                        <span className="text-purple-300">🏦 돈의 시작점 (은행/정부)</span>
                                        <span className="text-gray-500">➜</span>
                                        <span className="text-red-300">🏠 돈의 도착점 (월급쟁이)</span>
                                    </div>
                                    <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
                                        <div className="h-full bg-gradient-to-r from-purple-500 to-red-500 w-[70%]"></div>
                                    </div>
                                    <p className="text-xs text-gray-400 mt-3 text-center">
                                        "돈이 흐르는 동안 자산 가격(집값, 주식)은 이미 폭등해 있다."
                                    </p>
                                </div>
                            </div>
                        </section>

                        {/* 🌊 Deep Dive Accordion (Dwell Time Booster) */}
                        <section className="bg-white border-2 border-gray-100 rounded-3xl overflow-hidden shadow-sm">
                            <details className="group">
                                <summary className="flex justify-between items-center p-6 cursor-pointer list-none bg-gray-50 hover:bg-white transition-colors">
                                    <div className="flex gap-3 items-center">
                                        <span className="text-xl">🤵</span>
                                        <h4 className="font-extrabold text-toss-dark">심화 학습: 리처드 캔틸런은 누구인가?</h4>
                                    </div>
                                    <span className="group-open:rotate-180 transition-transform duration-300">▼</span>
                                </summary>
                                <div className="p-8 prose prose-blue text-sm text-gray-600 leading-relaxed border-t border-gray-100 bg-white">
                                    <p>
                                        리처드 캔틸런(Richard Cantillon)은 18세기의 천재적인 은행가였어.
                                        애덤 스미스보다 훨씬 먼저 경제의 비밀을 깨달았지.
                                    </p>
                                    <p>
                                        그는 "누구 손에 돈이 먼저 들어가는가?"가 부의 분배를 결정한다고 봤어.
                                        오늘날 정부가 양적완화(돈 풀기)를 할 때마다 부자들은 더 부자가 되고, 서민들은 더 가난해지는 이유를
                                        이미 300년 전에 꿰뚫어 본 거야.
                                    </p>
                                    <div className="bg-purple-50 p-4 rounded-xl text-purple-700 font-bold mb-6">
                                        🔑 핵심: 인플레이션은 모두에게 평등하지 않다. 그것은 부의 재분배(약탈) 과정이다.
                                    </div>
                                    <div className="text-center">
                                        <p className="text-xs text-gray-400 mb-2 font-bold">내 월급 빼고 다 오르는 이유, 아직도 모르겠어? 👇</p>
                                        <Link href="/series/wealth-truth/deep-dive-2" className="inline-block px-6 py-3 bg-purple-600 text-white rounded-xl font-bold text-xs hover:scale-105 transition-transform shadow-lg shadow-purple-200">
                                            🥂 샴페인 타워 파티의 비밀 보기
                                        </Link>
                                    </div>
                                </div>
                            </details>
                        </section>

                        {/* Summary Footer */}
                        <footer className="pt-12 border-t border-gray-200 flex flex-col items-center text-center">
                            <p className="text-sm text-gray-400 font-medium mb-8">
                                "이제 알겠지? 열심히 일해서 번 돈을 그냥 현금으로만 들고 있으면,<br />
                                너는 보이지 않는 세금을 계속 내고 있는 셈이야."
                            </p>
                            <div className="flex gap-4">
                                <Link href="/series/wealth-truth/ch1-1" className="inline-block px-8 py-4 bg-gray-100 rounded-full font-bold text-gray-500 hover:bg-gray-200 transition-all font-mono">
                                    ⬅️ PREV
                                </Link>
                                <button className="inline-block px-10 py-4 bg-toss-dark text-white/50 rounded-full font-black cursor-not-allowed font-mono">
                                    CHAPTER 3 (Coming Soon)
                                </button>
                            </div>
                        </footer>
                    </div>
                </div>
            </main>
        </div>
    );
}
