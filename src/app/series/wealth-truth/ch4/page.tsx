"use client"; // 👈 Interactive Features Enabled

import Link from "next/link";
import { useState } from "react";
import { jsonLdScript } from "@/components/seo/JsonLd";

export default function Chapter4Page() {
    // Quiz State
    const [quizAnswer, setQuizAnswer] = useState<number | null>(null);

    return (
        <div className="min-h-screen bg-gray-100 font-sans pb-32">
            {/* SEO */}
            {jsonLdScript(
                "돈의 수도꼭지를 쥔 사람들 (중앙은행과 금리)",
                "한국은행의 금리 정책과 미국의 영향력, 그리고 나의 대출 이자까지 알아보는 심화 금융 교육.",
                "2024-02-03",
                "https://horangi.money/images/ch4_interest.png"
            )}

            {/* Top Navigation */}
            <nav className="p-4 bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-gray-200 transition-all duration-300">
                <div className="max-w-md mx-auto flex justify-between items-center">
                    <Link href="/" className="text-lg font-bold text-gray-900 tracking-tight font-serif hover:text-toss-blue transition-colors">
                        HORANGI<span className="text-toss-blue">.money</span>
                    </Link>
                    <span className="text-xs font-bold px-3 py-1 bg-gray-900 text-white rounded-full">Ch.4</span>
                </div>
            </nav>

            {/* Main Content Stack */}
            <main className="max-w-md mx-auto p-4 flex flex-col gap-6">

                {/* 1. Hero Title Card */}
                <section className="relative h-[450px] w-full rounded-[2.5rem] overflow-hidden shadow-2xl bg-gray-900 flex flex-col justify-end p-8 text-white group cursor-pointer hover:scale-[1.01] transition-all duration-500">
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/40 to-black/90 z-20"></div>
                    <div className="absolute inset-0 z-10 opacity-80">
                        <img src="/images/ch4_interest.png" alt="Background" className="w-full h-full object-cover blur-sm scale-110 group-hover:scale-100 transition-transform duration-700" />
                    </div>

                    <div className="relative z-30 mb-auto flex gap-2">
                        <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-xs font-bold text-white shadow-sm">
                            🏦 중앙은행
                        </span>
                        <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-yellow-400/90 text-xs font-bold text-black shadow-sm">
                            ⭐ Essential
                        </span>
                    </div>

                    <div className="relative z-30">
                        <h2 className="text-sm font-medium text-gray-300 tracking-wider mb-2 uppercase font-serif">Chapter 4</h2>
                        <h1 className="text-4xl font-serif font-bold leading-tight mb-3">
                            돈의 <span className="text-yellow-400 italic">수도꼭지</span>를<br />
                            쥔 사람들
                        </h1>
                        <p className="text-gray-200 text-sm opacity-90 leading-relaxed">
                            한국은행은 왜 금리를 올릴까요?<br />
                            작업반장 호랭이가 알려주는 '금리의 비밀'
                        </p>
                    </div>
                </section>

                {/* 2. Concept Image Card */}
                <section className="bg-white rounded-[2rem] p-3 shadow-sm border border-gray-100 overflow-hidden group">
                    <div className="rounded-[1.5rem] overflow-hidden relative aspect-square">
                        <img src="/images/ch4_interest.png" alt="수도꼭지 돌리는 호랭이" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                        <div className="absolute bottom-4 right-4 bg-black/60 backdrop-blur pl-4 pr-2 py-2 rounded-full flex items-center gap-2">
                            <span className="text-white text-xs font-bold">▲ 한국은행장 호랭이</span>
                            <div className="w-6 h-6 bg-white rounded-full flex items-center justify-center text-[10px]">🐯</div>
                        </div>
                    </div>
                </section>

                {/* 3. Core Lesson Card */}
                <section className="bg-white rounded-[2rem] p-8 shadow-sm border border-gray-100">
                    <div className="prose prose-gray leading-7 text-gray-600">
                        <h3 className="text-xl font-bold text-gray-900 mb-4 font-serif">
                            돈줄을 쥐락펴락하는<br />'절대 권력'의 비밀
                        </h3>
                        <p>
                            시중 은행(국민, 신한 등)과 달리, 나라 전체의 돈 량을 조절하는 대장 은행이 있습니다. 바로 <b>한국은행(Central Bank)</b>입니다.
                        </p>
                        <p>
                            한국은행은 <b>'금리(Interest Rate)'</b>라는 수도꼭지를 돌려서 경제를 조종합니다.
                        </p>

                        <div className="my-6 space-y-3">
                            <div className="bg-blue-50 p-5 rounded-2xl border border-blue-100">
                                <span className="text-2xl mb-2 block">🚰 금리 인하 (수도꼭지 콸콸)</span>
                                <p className="text-sm text-gray-700 m-0">
                                    이자가 싸지면 사람들이 돈을 쉽게 빌립니다. <br />
                                    <b>결과:</b> 경기가 살아나지만, <span className="text-red-500 font-bold">물가가 오릅니다(인플레이션).</span>
                                </p>
                            </div>
                            <div className="bg-red-50 p-5 rounded-2xl border border-red-100">
                                <span className="text-2xl mb-2 block">🔒 금리 인상 (수도꼭지 잠금)</span>
                                <p className="text-sm text-gray-700 m-0">
                                    이자가 비싸지면 돈을 갚고 소비를 줄입니다. <br />
                                    <b>결과:</b> 물가는 잡히지만, <span className="text-blue-500 font-bold">경기가 얼어붙습니다.</span>
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* 🕵️ Deep Dive Card (Collapsible) */}
                <section className="bg-[#1a1a1a] rounded-[2rem] overflow-hidden shadow-2xl transition-all duration-300">
                    <details className="group">
                        <summary className="flex items-center justify-between p-8 cursor-pointer list-none">
                            <div className="flex items-center gap-4">
                                <div className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center border border-gray-700 text-xl">🕵️‍♂️</div>
                                <div>
                                    <span className="text-emerald-400 text-[10px] font-bold uppercase tracking-widest">Deep Dive</span>
                                    <h3 className="text-white font-bold text-lg">미국이 금리를 올리면?</h3>
                                </div>
                            </div>
                            <span className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center text-white transition-transform group-open:rotate-180">▼</span>
                        </summary>

                        <div className="px-8 pb-8 pt-0">
                            <div className="h-px w-full bg-gray-800 mb-6"></div>
                            <div className="prose prose-invert prose-sm text-gray-300">
                                <p>
                                    세계 경제의 대장인 <b>미국(연준, Fed)</b>이 금리를 올리면, 전 세계의 돈이 이자를 많이 주는 미국 은행으로 빨려 들어갑니다. (달러 강세)
                                </p>
                                <p>
                                    한국도 돈이 빠져나가는 걸 막기 위해 <b>울며 겨자 먹기로 금리를 같이 올려야</b> 합니다.
                                    결국 내 주택담보대출 이자가 오르는 이유는, 저 멀리 미국의 결정 때문일 수도 있습니다! 🇺🇸💸
                                </p>
                            </div>
                        </div>
                    </details>
                </section>

                {/* 🧠 Interactive Quiz Card */}
                <section className="bg-indigo-600 rounded-[2.5rem] p-8 shadow-xl text-white relative overflow-hidden">
                    <div className="relative z-10">
                        <div className="flex items-center justify-between mb-6">
                            <h3 className="text-2xl font-bold">🦁 생존 퀴즈</h3>
                            <span className="bg-white/20 px-3 py-1 rounded-full text-xs font-bold backdrop-blur-md">Quiz</span>
                        </div>

                        <p className="mb-8 font-medium text-indigo-100 text-lg leading-relaxed">
                            물가가 너무 비싸서 라면 값이 2배가 되었습니다. <br />
                            이때 한국은행은 수도꼭지(금리)를 어떻게 할까요?
                        </p>

                        <div className="flex flex-col gap-3">
                            <button
                                onClick={() => setQuizAnswer(1)}
                                className={`py-4 px-6 rounded-2xl font-bold text-left transition-all duration-300 flex justify-between items-center ${quizAnswer === 1
                                        ? "bg-white text-indigo-700 scale-100 ring-4 ring-indigo-300"
                                        : "bg-indigo-800 text-indigo-200 hover:bg-indigo-700"
                                    }`}
                            >
                                <span>① 금리를 올린다 (잠근다) 🔒</span>
                                {quizAnswer === 1 && <span>✅ 정답!</span>}
                            </button>

                            <button
                                onClick={() => setQuizAnswer(2)}
                                className={`py-4 px-6 rounded-2xl font-bold text-left transition-all duration-300 flex justify-between items-center ${quizAnswer === 2
                                        ? "bg-red-500 text-white ring-4 ring-red-300"
                                        : "bg-indigo-800 text-indigo-200 hover:bg-indigo-700"
                                    }`}
                            >
                                <span>② 금리를 내린다 (푼다) 🚰</span>
                                {quizAnswer === 2 && <span>❌ 땡! 더 심해져요!</span>}
                            </button>
                        </div>

                        {/* Feedback Message */}
                        {quizAnswer === 1 && (
                            <div className="mt-6 p-4 bg-indigo-500/50 rounded-xl border border-indigo-400/50 animate-fade-in">
                                <p className="text-sm">
                                    <b>정답입니다! 👏</b><br />
                                    금리를 올려서 돈을 귀하게 만들어야 물가가 잡힙니다.
                                </p>
                            </div>
                        )}
                    </div>
                </section>

                {/* Monetization / Support Card */}
                <section className="bg-gray-100 rounded-[2rem] p-6 text-center border border-gray-200">
                    <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">Support the Creator</p>
                    <button className="w-full py-4 bg-toss-blue hover:bg-blue-600 text-white rounded-2xl font-bold shadow-lg shadow-blue-500/20 transition-all hover:-translate-y-1 flex items-center justify-center gap-2">
                        <span>☕</span>
                        <span>호랭이에게 커피 사주기</span>
                    </button>
                </section>

                {/* Navigation */}
                <div className="flex justify-between items-center px-4 pt-2 pb-10">
                    <Link href="/series/wealth-truth/ch3" className="text-sm font-medium text-gray-400 hover:text-gray-900 transition-colors">
                        ← 3장: 뱅크런
                    </Link>
                    <Link href="/series/wealth-truth/ch5" className="text-sm font-bold text-gray-900 border-b-2 border-gray-900 hover:text-toss-blue hover:border-toss-blue transition-all">
                        5장 보기 (Coming Soon) →
                    </Link>
                </div>

            </main>
        </div>
    );
}
