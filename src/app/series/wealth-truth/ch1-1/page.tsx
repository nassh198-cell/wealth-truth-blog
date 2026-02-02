"use client";

import Link from "next/link";

export default function Chapter1_1Page() {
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
                                    <span className="text-[10px] font-bold text-gray-400">BOOK EXCERPT #01</span>
                                    <p className="text-sm leading-relaxed mt-2 text-gray-600 italic">
                                        "돈은 인간이 발굴한 혁명적인 도구다. 하지만 그 주인이 누구냐에 따라 부의 운명은 바뀐다."
                                    </p>
                                </div>
                                <div className="p-4 bg-white border border-gray-200 rounded-2xl shadow-sm opacity-50">
                                    <span className="text-[10px] font-bold text-gray-400">BOOK EXCERPT #02</span>
                                    <p className="text-sm leading-relaxed mt-2 text-gray-600 italic">
                                        "좋은 화폐는 자유를 가져오지만, 가짜 화폐는 노예가 되게 한다."
                                    </p>
                                </div>
                            </div>
                        </div>
                    </aside>

                    {/* Right: The Whiteboard (Action Area) */}
                    <div className="lg:col-span-8 space-y-16 order-1 lg:order-2">
                        <header>
                            <span className="inline-block px-2 py-1 bg-orange-100 text-orange-700 text-[10px] font-black rounded mb-4">CHAPTER 1-1</span>
                            <h1 className="text-4xl md:text-5xl font-black tracking-tight leading-tight">
                                <span className="marker-highlight">돈의 탄생</span>, 그리고<br />진짜 가치의 비밀
                            </h1>
                        </header>

                        {/* Interactive Whiteboard Card 1 */}
                        <section className="bg-white hand-drawn-border p-8 md:p-12 shadow-xl hover:-translate-y-1 transition-transform">
                            <h3 className="text-2xl font-black mb-6 flex items-center gap-3">
                                <span>🔍</span> 왜 돈이 필요했을까?
                            </h3>
                            <div className="prose prose-lg text-gray-600 leading-relaxed space-y-6">
                                <p>
                                    옛날 사람들은 사과 한 박스를 물고기 두 마리와 바꾸려면 너무 힘들었어.
                                    상대방이 사과를 싫어하면 거래 끝! 이걸 <span className="font-bold text-toss-dark uppercase text-xs">욕망의 불일치</span>라고 해.
                                </p>
                                <div className="bg-notebook p-6 rounded-2xl border-2 border-dashed border-gray-200 text-center">
                                    <p className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-4">Whiteboard Sketch</p>
                                    <div className="flex justify-around items-center text-4xl py-4">
                                        <span>🍎</span>
                                        <span className="text-gray-300">➜</span>
                                        <span className="font-black text-toss-blue">💰</span>
                                        <span className="text-gray-300">➜</span>
                                        <span>🐟</span>
                                    </div>
                                    <p className="text-xs text-gray-500 mt-4">"돈은 모든 가치를 담는 거대한 그릇이 되었어."</p>
                                </div>
                                <p>
                                    그래서 인류는 <strong>'가장 인기 있는 물건'</strong>(소금, 조개, 금)을 돈으로 쓰기 시작했어.
                                    이게 바로 경제의 시작이지!
                                </p>
                            </div>
                        </section>

                        {/* Active Mission Card */}
                        <section className="bg-toss-dark text-white rounded-[48px] p-10 shadow-2xl overflow-hidden relative">
                            <div className="relative z-10">
                                <span className="text-toss-blue font-black text-xs tracking-widest uppercase block mb-4">Mission 01</span>
                                <h4 className="text-3xl font-black mb-6">나의 '에너지' 환산하기</h4>
                                <p className="text-gray-400 mb-8 leading-relaxed">
                                    돈은 네가 땀 흘린 '시간'과 '에너지'를 보관하는 배터리야. <br />
                                    네 주머니의 만 원은 너의 소중한 인생 몇 시간과 바꾼 걸까?
                                </p>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <input type="text" placeholder="갖고 싶은 물건" className="bg-white/10 border border-white/20 rounded-xl px-4 py-4 focus:outline-none focus:border-toss-blue transition-colors" />
                                    <input type="number" placeholder="가격(원)" className="bg-white/10 border border-white/20 rounded-xl px-4 py-4 focus:outline-none focus:border-toss-blue transition-colors" />
                                </div>
                                <button className="w-full mt-6 py-4 bg-toss-blue text-white rounded-xl font-black hover:scale-[1.02] active:scale-95 transition-all">노트 완성하기</button>
                            </div>
                        </section>

                        {/* 🌊 Deep Dive Accordion (Dwell Time Booster) */}
                        <section className="bg-white border-2 border-gray-100 rounded-3xl overflow-hidden shadow-sm">
                            <details className="group">
                                <summary className="flex justify-between items-center p-6 cursor-pointer list-none bg-gray-50 hover:bg-white transition-colors">
                                    <div className="flex gap-3 items-center">
                                        <span className="text-xl">📚</span>
                                        <h4 className="font-extrabold text-toss-dark">심화 학습: 철학자들은 돈을 어떻게 봤을까?</h4>
                                    </div>
                                    <span className="group-open:rotate-180 transition-transform duration-300">▼</span>
                                </summary>
                                <div className="p-8 prose prose-blue text-sm text-gray-600 leading-relaxed border-t border-gray-100 bg-white">
                                    <p>
                                        《왜 그들만 부자가 되는가》의 저자들은 말해.
                                        우리가 쓰는 '돈'은 단순한 종이가 아니라, 인류가 발견한 <strong>'가장 도덕적이고 효율적인 협력 도구'</strong>라고.
                                    </p>
                                    <p>
                                        만약 돈이 없다면? 우리는 누군가에게 강제로 일을 시키거나(노예제), 서로의 물건을 뺏어야 했을 거야.
                                        하지만 돈 덕분에 우리는 <strong>'자발적인 거래'</strong>를 할 수 있게 되었지.
                                        즉, 돈의 탄생은 인류가 문명으로 나아가는 위대한 첫걸음이었던 셈이야.
                                    </p>
                                    <div className="bg-blue-50 p-4 rounded-xl text-toss-blue font-bold mb-6">
                                        💡 생각할 거리: 만약 내일 전 세계의 모든 돈이 사라진다면, 너는 원하는 아이스크림을 어떻게 먹을 수 있을까?
                                    </div>
                                    <div className="text-center">
                                        <p className="text-xs text-gray-400 mb-2 font-bold">아직 감이 잘 안 와? 20대 맞춤 설명 보기 👇</p>
                                        <Link href="/series/wealth-truth/deep-dive-1" className="inline-block px-6 py-3 bg-black text-white rounded-xl font-bold text-xs hover:scale-105 transition-transform shadow-lg">
                                            🏝️ 무인도에서 명품이 쓰레기인 이유
                                        </Link>
                                    </div>
                                </div>
                            </details>
                        </section>

                        {/* 🧠 Level Up Quiz (Gamification & Dwell Time) */}
                        <section className="bg-white border-2 border-toss-blue p-8 md:p-12 rounded-[48px] shadow-lg relative">
                            <h4 className="text-2xl font-black mb-8 text-center text-toss-blue">🧠 호랭이의 1분 복습 퀴즈</h4>
                            <div className="space-y-4 text-center">
                                <p className="font-bold text-lg mb-8">"돈의 탄생 원동력인 '욕망의 불일치'란 무엇일까?"</p>
                                <div className="space-y-3">
                                    <button className="w-full p-5 text-left rounded-2xl border-2 border-gray-100 hover:border-red-400 hover:bg-red-50 transition-all font-bold text-gray-600 group flex justify-between items-center" onClick={() => alert('다시 한번 생각해봐! 위로 올라가서 슬쩍 보고 오기! 🤫')}>
                                        <span>1. 돈이 너무 많아서 쓰고 싶은 곳이 없는 상태</span>
                                        <span className="opacity-0 group-hover:opacity-100 transition-opacity">❌</span>
                                    </button>
                                    <button className="w-full p-5 text-left rounded-2xl border-2 border-gray-100 hover:border-green-400 hover:bg-green-50 transition-all font-bold text-gray-600 group flex justify-between items-center" onClick={() => alert('정답이야! 너 금융 천재니? 🐯🎉')}>
                                        <span>2. 내가 가진 것과 상대방이 원하는 것이 다른 상태</span>
                                        <span className="opacity-0 group-hover:opacity-100 transition-opacity">✅</span>
                                    </button>
                                    <button className="w-full p-5 text-left rounded-2xl border-2 border-gray-100 hover:border-red-400 hover:bg-red-50 transition-all font-bold text-gray-600 group flex justify-between items-center" onClick={() => alert('다시 한번 생각해봐! 위로 올라가서 슬쩍 보고 오기! 🤫')}>
                                        <span>3. 모두가 같은 물건만 가지고 싶어하는 상태</span>
                                        <span className="opacity-0 group-hover:opacity-100 transition-opacity">❌</span>
                                    </button>
                                </div>
                            </div>
                        </section>

                        {/* Summary Footer */}
                        <footer className="pt-12 border-t border-gray-200 flex flex-col items-center text-center">
                            <p className="text-sm text-gray-400 font-medium mb-8">
                                "누군가 돈을 마음대로 찍어낸다면, <br />너의 소중한 시간 가치도 함께 녹아내릴 거야."
                            </p>
                            <Link href="/series/wealth-truth/intro" className="inline-block px-10 py-4 bg-white border-2 border-toss-dark rounded-full font-black hover:bg-toss-dark hover:text-white transition-all font-mono">
                                NEXT CHAPTER ➜
                            </Link>
                        </footer>
                    </div>
                </div>
            </main>
        </div>
    );
}
