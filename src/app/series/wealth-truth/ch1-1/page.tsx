"use client";

import Link from "next/link";
import { useState } from "react";
import { jsonLdScript } from "@/components/seo/JsonLd";

export default function Chapter1Page() {
    // Quiz State
    const [quizAnswer, setQuizAnswer] = useState<number | null>(null);

    return (
        <div className="min-h-screen bg-gray-100 font-sans pb-32">
            {/* SEO */}
            {jsonLdScript(
                "좋은 돈은 사라졌다 (금본위제와 인플레이션)",
                "짜장면 가격이 70배 오른 이유와 닉슨 쇼크, 그리고 돈의 진실.",
                "2024-02-03",
                "https://horangi.money/images/ch1_inflation.png"
            )}

            {/* Top Navigation */}
            <nav className="p-4 bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-gray-200 transition-all duration-300">
                <div className="max-w-md mx-auto flex justify-between items-center">
                    <Link href="/" className="text-lg font-bold text-gray-900 tracking-tight font-serif hover:text-toss-blue transition-colors">
                        HORANGI<span className="text-toss-blue">.money</span>
                    </Link>
                    <span className="text-xs font-bold px-3 py-1 bg-gray-900 text-white rounded-full">Ch.1</span>
                </div>
            </nav>

            {/* Main Content Stack */}
            <main className="max-w-md mx-auto p-4 flex flex-col gap-6">

                {/* 1. Hero Title Card */}
                <section className="relative h-[450px] w-full rounded-[2.5rem] overflow-hidden shadow-2xl bg-toss-blue flex flex-col justify-end p-8 text-white group cursor-pointer hover:scale-[1.01] transition-all duration-500">
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/20 to-black/80 z-20"></div>
                    <div className="absolute inset-0 z-10 opacity-90">
                        <img src="/images/ch1_inflation.png" alt="Inflation Background" className="w-full h-full object-cover blur-[2px] scale-110 group-hover:scale-100 transition-transform duration-700" />
                    </div>

                    <div className="relative z-30 mb-auto flex gap-2">
                        <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-xs font-bold text-white shadow-sm">
                            📉 인플레이션
                        </span>
                        <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-yellow-400/90 text-xs font-bold text-black shadow-sm">
                            🔥 Hot Topic
                        </span>
                    </div>

                    <div className="relative z-30">
                        <h2 className="text-sm font-medium text-blue-100 tracking-wider mb-2 uppercase font-serif">Chapter 1</h2>
                        <h1 className="text-4xl font-serif font-bold leading-tight mb-3">
                            좋은 돈은 <br />
                            <span className="text-yellow-400 italic">사라졌다</span>
                        </h1>
                        <p className="text-blue-100 text-sm opacity-90 leading-relaxed">
                            짜장면 값은 왜 계속 오를까?<br />
                            사라진 '진짜 돈'의 행방을 찾아서.
                        </p>
                    </div>
                </section>

                {/* 2. Visual Hook: Inflation */}
                <section className="bg-white rounded-[2rem] p-6 shadow-sm border border-gray-100 overflow-hidden">
                    <h3 className="text-lg font-bold text-gray-900 mb-4">
                        💸 짜장면 가격의 비밀
                    </h3>
                    <div className="flex items-end justify-between gap-4 mb-4">
                        <div className="text-center w-1/2">
                            <div className="text-4xl mb-2">🍜</div>
                            <div className="text-gray-400 text-xs mb-1">1970년</div>
                            <div className="font-black text-xl text-gray-800">100원</div>
                        </div>
                        <div className="text-gray-300 text-2xl pb-6">➜</div>
                        <div className="text-center w-1/2">
                            <div className="text-4xl mb-2">🍜</div>
                            <div className="text-gray-400 text-xs mb-1">2024년</div>
                            <div className="font-black text-xl text-red-500">7,000원+</div>
                        </div>
                    </div>
                    <p className="text-gray-600 text-sm leading-relaxed bg-gray-50 p-4 rounded-xl">
                        짜장면 맛이 70배 좋아진 게 아닙니다.<br />
                        <b>돈의 힘이 70배 약해진 것입니다.</b>
                    </p>
                </section>

                {/* 3. Core Lesson Card */}
                <section className="bg-white rounded-[2rem] p-8 shadow-sm border border-gray-100">
                    <div className="prose prose-gray leading-7 text-gray-600">
                        <h3 className="text-xl font-bold text-gray-900 mb-4 font-serif">
                            돈은 원래 <br />'금 교환권'이었다?
                        </h3>
                        <p>
                            믿기 힘들겠지만, 옛날에는 지폐를 은행에 가져가면 <b>진짜 금(Gold)</b>으로 바꿔줬습니다. 👑
                        </p>
                        <p>
                            하지만 1971년, 미국의 닉슨 대통령이 폭탄 선언을 합니다.
                        </p>

                        <div className="my-6 p-5 bg-red-50 rounded-2xl border-l-4 border-red-500">
                            <span className="text-xs font-bold text-red-500 uppercase">1971, Nixon Shock</span>
                            <p className="text-lg font-black text-gray-900 mt-1 mb-2">
                                "이제 달러를 가져와도<br />금으로 안 바꿔줍니다!"
                            </p>
                        </div>

                        <p>
                            이때부터 돈은 '금 교환권'이 아니라, 그냥 <b>'정부의 도장이 찍힌 종이'</b>가 되었습니다.
                            고삐가 풀린 돈은 무제한으로 찍혀나왔고, 물가는 미친 듯이 오르기 시작했죠.
                        </p>
                    </div>
                </section>

                {/* 4. Deep Dive Card (Collapsible) */}
                <section className="bg-[#1a1a1a] rounded-[2rem] overflow-hidden shadow-2xl transition-all duration-300">
                    <details className="group">
                        <summary className="flex items-center justify-between p-8 cursor-pointer list-none">
                            <div className="flex items-center gap-4">
                                <div className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center border border-gray-700 text-xl">🌊</div>
                                <div>
                                    <span className="text-blue-400 text-[10px] font-bold uppercase tracking-widest">Deep Dive</span>
                                    <h3 className="text-white font-bold text-lg">월급쟁이가 힘든 이유</h3>
                                </div>
                            </div>
                            <span className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center text-white transition-transform group-open:rotate-180">▼</span>
                        </summary>

                        <div className="px-8 pb-8 pt-0">
                            <div className="h-px w-full bg-gray-800 mb-6"></div>
                            <div className="prose prose-invert prose-sm text-gray-300">
                                <p>
                                    월급은 덧셈(+)으로 오르지만, 물가는 곱셉(×)으로 오릅니다.
                                    정부가 돈을 풀면 풀수록, 현금만 쥐고 있는 사람의 재산은 <b>'녹는 얼음'</b>처럼 사라집니다.
                                </p>
                                <p>
                                    그래서 부자들은 현금 대신 <b>'수량이 한정된 자산'</b>(부동산, 주식, 금)을 사 모읍니다.
                                    이것이 인플레이션이라는 파도를 타는 유일한 방법입니다. 🏄‍♂️
                                </p>
                            </div>
                        </div>
                    </details>
                </section>

                {/* 5. Interactive Quiz Card */}
                <section className="bg-toss-blue rounded-[2.5rem] p-8 shadow-xl text-white relative overflow-hidden">
                    <div className="relative z-10">
                        <div className="flex items-center justify-between mb-6">
                            <h3 className="text-2xl font-bold">🦁 생존 퀴즈</h3>
                            <span className="bg-white/20 px-3 py-1 rounded-full text-xs font-bold backdrop-blur-md">Quiz</span>
                        </div>

                        <p className="mb-8 font-medium text-blue-100 text-lg leading-relaxed">
                            1971년 이전, 옛날 돈은 은행에 가져가면 무엇으로 바꿔주었을까요?
                        </p>

                        <div className="flex flex-col gap-3">
                            <button
                                onClick={() => setQuizAnswer(1)}
                                className={`py-4 px-6 rounded-2xl font-bold text-left transition-all duration-300 flex justify-between items-center ${quizAnswer === 1
                                    ? "bg-red-500 text-white ring-4 ring-red-300"
                                    : "bg-blue-600 text-blue-100 hover:bg-blue-500"
                                    }`}
                            >
                                <span>① 다이아몬드 💎</span>
                                {quizAnswer === 1 && <span>❌ 땡!</span>}
                            </button>

                            <button
                                onClick={() => setQuizAnswer(2)}
                                className={`py-4 px-6 rounded-2xl font-bold text-left transition-all duration-300 flex justify-between items-center ${quizAnswer === 2
                                    ? "bg-white text-toss-blue scale-100 ring-4 ring-blue-300"
                                    : "bg-blue-600 text-blue-100 hover:bg-blue-500"
                                    }`}
                            >
                                <span>② 금 (Gold) 👑</span>
                                {quizAnswer === 2 && <span>✅ 정답!</span>}
                            </button>
                        </div>

                        {/* Feedback Message */}
                        {quizAnswer === 2 && (
                            <div className="mt-6 p-4 bg-blue-500/50 rounded-xl border border-blue-400/50 animate-fade-in">
                                <p className="text-sm">
                                    <b>정답입니다! 👏</b><br />
                                    돈이 곧 금이었던 '금본위제' 시대의 이야기였습니다.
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
                    <Link href="/series/wealth-truth/intro" className="text-sm font-medium text-gray-400 hover:text-gray-900 transition-colors">
                        ← 프롤로그
                    </Link>
                    <Link href="/series/wealth-truth/ch2" className="text-sm font-bold text-gray-900 border-b-2 border-gray-900 hover:text-toss-blue hover:border-toss-blue transition-all">
                        2장: 은행의 비밀 →
                    </Link>
                </div>

            </main>
        </div>
    );
}
