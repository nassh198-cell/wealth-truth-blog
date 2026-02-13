"use client";

import Link from "next/link";
import { useState } from "react";
import { jsonLdScript } from "@/components/seo/JsonLd";

export default function Chapter2Page() {
    // Quiz State
    const [quizAnswer, setQuizAnswer] = useState<number | null>(null);

    return (
        <div className="min-h-screen bg-gray-100 font-sans pb-32">
            {/* SEO */}
            {jsonLdScript(
                "은행의 돈 뻥튀기 마법 (신용창조)",
                "은행이 돈을 찍어내는 원리(신용창조)와 빚이 늘어나는 이유.",
                "2024-02-03",
                "https://horangi.money/images/ch2_magic.png"
            )}

            {/* Top Navigation */}
            <nav className="p-4 bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-gray-200 transition-all duration-300">
                <div className="max-w-md mx-auto flex justify-between items-center">
                    <Link href="/" className="text-lg font-bold text-gray-900 tracking-tight font-serif hover:text-toss-blue transition-colors">
                        HORANGI<span className="text-toss-blue">.money</span>
                    </Link>
                    <span className="text-xs font-bold px-3 py-1 bg-gray-900 text-white rounded-full">Ch.2</span>
                </div>
            </nav>

            {/* Main Content Stack */}
            <main className="max-w-md mx-auto p-4 flex flex-col gap-6">

                {/* 1. Hero Title Card */}
                <section className="relative h-[450px] w-full rounded-[2.5rem] overflow-hidden shadow-2xl bg-emerald-900 flex flex-col justify-end p-8 text-white group cursor-pointer hover:scale-[1.01] transition-all duration-500">
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/20 to-black/80 z-20"></div>
                    <div className="absolute inset-0 z-10 opacity-80">
                        <img src="/images/ch2_magic.png" alt="Money Magic Background" className="w-full h-full object-cover blur-[2px] scale-110 group-hover:scale-100 transition-transform duration-700" />
                    </div>

                    <div className="relative z-30 mb-auto flex gap-2">
                        <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-xs font-bold text-white shadow-sm">
                            🎩 신용창조
                        </span>
                        <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-emerald-500/90 text-xs font-bold text-white shadow-sm">
                            Money Magic
                        </span>
                    </div>

                    <div className="relative z-30">
                        <h2 className="text-sm font-medium text-emerald-200 tracking-wider mb-2 uppercase font-serif">Chapter 2</h2>
                        <h1 className="text-4xl font-serif font-bold leading-tight mb-3">
                            은행의 <br />
                            <span className="text-emerald-400 italic">피리부는 마술</span>
                        </h1>
                        <p className="text-emerald-100 text-sm opacity-90 leading-relaxed">
                            100만 원이 순식간에 193만 원이 되는 기적.<br />
                            은행은 '돈 복사기'였습니다.
                        </p>
                    </div>
                </section>

                {/* 2. Visual Hook: Partial Reserve */}
                <section className="bg-white rounded-[2rem] p-6 shadow-sm border border-gray-100 overflow-hidden">
                    <h3 className="text-lg font-bold text-gray-900 mb-4">
                        🧪 은행의 비밀 레시피
                    </h3>
                    <div className="flex items-center gap-4 bg-gray-50 p-4 rounded-2xl mb-4">
                        <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center text-3xl shadow-sm border border-gray-100">
                            💰
                        </div>
                        <div>
                            <span className="text-xs font-bold text-gray-500 uppercase">Input</span>
                            <div className="font-bold text-gray-800">예금 100만 원</div>
                        </div>
                    </div>
                    <div className="flex justify-center -my-2 relative z-10 text-gray-300">▼</div>
                    <div className="bg-emerald-50 p-5 rounded-2xl border border-emerald-100">
                        <div className="text-xs font-bold text-emerald-600 uppercase mb-2">Process</div>
                        <div className="flex justify-between items-center text-sm font-medium mb-1">
                            <span>보관 (지급준비금 7%)</span>
                            <span className="text-gray-400">7만 원</span>
                        </div>
                        <div className="flex justify-between items-center text-lg font-bold text-emerald-700">
                            <span>대출 (나머지 93%)</span>
                            <span>93만 원 💸</span>
                        </div>
                        <p className="text-xs text-emerald-600/80 mt-3 pt-3 border-t border-emerald-200/50 leading-relaxed">
                            놀랍게도, 예금한 사람의 통장에는 여전히 "100만 원"이 찍혀있고,
                            돈을 빌린 사람에게 "93만 원"이 새로 생깁니다. <br />
                            <b>100만 원이 193만 원이 되는 순간입니다!</b>
                        </p>
                    </div>
                </section>

                {/* 3. Core Lesson Card */}
                <section className="bg-white rounded-[2rem] p-8 shadow-sm border border-gray-100">
                    <div className="prose prose-gray leading-7 text-gray-600">
                        <h3 className="text-xl font-bold text-gray-900 mb-4 font-serif">
                            빚이 많아지면 <br />물가가 오른다?
                        </h3>
                        <p>
                            시중에 돈(숫자)이 많아지면 돈의 가치는 떨어집니다.
                            흔한 돌멩이가 보석이 될 수 없는 것과 같죠.
                        </p>
                        <p>
                            은행이 열심히 대출을 해줘서 세상에 돈이 넘쳐나면, 결국 <b>짜장면 가격, 아파트 가격</b>은 오를 수밖에 없습니다.
                        </p>

                        <blockquote className="border-l-4 border-emerald-500 pl-4 py-1 my-6 italic text-gray-800 font-medium bg-gray-50 pr-4 rounded-r-xl">
                            "성실하게 저축만 하는 사람은 <br />은행이 찍어낸 돈 때문에 가난해진다."
                        </blockquote>

                        <p>
                            이것이 자본주의 사회에서 <span className="text-emerald-600 font-bold">"빚을 내서 자산을 산 사람"</span>이 승리하는 슬픈 이유입니다.
                        </p>
                    </div>
                </section>

                {/* 4. Interactive Quiz Card */}
                <section className="bg-emerald-600 rounded-[2.5rem] p-8 shadow-xl text-white relative overflow-hidden">
                    <div className="relative z-10">
                        <div className="flex items-center justify-between mb-6">
                            <h3 className="text-2xl font-bold">🦁 생존 퀴즈</h3>
                            <span className="bg-white/20 px-3 py-1 rounded-full text-xs font-bold backdrop-blur-md">Quiz</span>
                        </div>

                        <p className="mb-8 font-medium text-emerald-100 text-lg leading-relaxed">
                            은행이 실제 돈보다 훨씬 많은 돈을 대출해 주며 돈을 불리는 마법을 무엇이라 할까요?
                        </p>

                        <div className="flex flex-col gap-3">
                            <button
                                onClick={() => setQuizAnswer(1)}
                                className={`py-4 px-6 rounded-2xl font-bold text-left transition-all duration-300 flex justify-between items-center ${quizAnswer === 1
                                    ? "bg-red-500 text-white ring-4 ring-red-300"
                                    : "bg-emerald-700 text-emerald-100 hover:bg-emerald-500"
                                    }`}
                            >
                                <span>① 돈 세탁 (Money Laundering)</span>
                                {quizAnswer === 1 && <span>❌ 땡!</span>}
                            </button>

                            <button
                                onClick={() => setQuizAnswer(2)}
                                className={`py-4 px-6 rounded-2xl font-bold text-left transition-all duration-300 flex justify-between items-center ${quizAnswer === 2
                                    ? "bg-white text-emerald-600 scale-100 ring-4 ring-emerald-300"
                                    : "bg-emerald-700 text-emerald-100 hover:bg-emerald-500"
                                    }`}
                            >
                                <span>② 신용 창조 (Credit Creation) 🎩</span>
                                {quizAnswer === 2 && <span>✅ 정답!</span>}
                            </button>
                        </div>

                        {/* Feedback Message */}
                        {quizAnswer === 2 && (
                            <div className="mt-6 p-4 bg-emerald-500/50 rounded-xl border border-emerald-400/50 animate-fade-in">
                                <p className="text-sm">
                                    <b>정답입니다! 👏</b><br />
                                    이것이 바로 현대 자본주의의 핵심 엔진입니다.
                                </p>
                            </div>
                        )}
                    </div>
                </section>

                {/* Support Card */}
                <section className="bg-gray-100 rounded-[2rem] p-6 text-center border border-gray-200">
                    <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">Support the Creator</p>
                    <button className="w-full py-4 bg-gray-900 hover:bg-black text-white rounded-2xl font-bold shadow-lg transition-all hover:-translate-y-1 flex items-center justify-center gap-2">
                        <span>☕</span>
                        <span>호랭이에게 커피 사주기</span>
                    </button>
                </section>

                {/* Navigation */}
                <div className="flex justify-between items-center px-4 pt-2 pb-10">
                    <Link href="/series/wealth-truth/ch1-1" className="text-sm font-medium text-gray-400 hover:text-gray-900 transition-colors">
                        ← 1장: 사라진 돈
                    </Link>
                    <Link href="/series/wealth-truth/ch3" className="text-sm font-bold text-gray-900 border-b-2 border-gray-900 hover:text-toss-blue hover:border-toss-blue transition-all">
                        3장: 뱅크런 →
                    </Link>
                </div>

            </main>
        </div>
    );
}
