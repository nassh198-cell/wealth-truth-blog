"use client";

import Link from "next/link";
import { useState } from "react";
import { jsonLdScript } from "@/components/seo/JsonLd";

export default function Chapter3Page() {
    // Quiz State
    const [quizAnswer, setQuizAnswer] = useState<number | null>(null);

    return (
        <div className="min-h-screen bg-gray-100 font-sans pb-32">
            {/* SEO */}
            {jsonLdScript(
                "은행이 망한다면? (뱅크런과 예금자보호)",
                "뱅크런의 공포와 예금자보호법의 한계, 내 돈을 지키는 현실적인 방법.",
                "2024-02-03",
                "https://horangi.money/images/ch3_bankrun.png"
            )}

            {/* Top Navigation */}
            <nav className="p-4 bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-gray-200 transition-all duration-300">
                <div className="max-w-md mx-auto flex justify-between items-center">
                    <Link href="/" className="text-lg font-bold text-gray-900 tracking-tight font-serif hover:text-toss-blue transition-colors">
                        HORANGI<span className="text-toss-blue">.money</span>
                    </Link>
                    <span className="text-xs font-bold px-3 py-1 bg-gray-900 text-white rounded-full">Ch.3</span>
                </div>
            </nav>

            {/* Main Content Stack */}
            <main className="max-w-md mx-auto p-4 flex flex-col gap-6">

                {/* 1. Hero Title Card */}
                <section className="relative h-[450px] w-full rounded-[2.5rem] overflow-hidden shadow-2xl bg-red-900 flex flex-col justify-end p-8 text-white group cursor-pointer hover:scale-[1.01] transition-all duration-500">
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/30 to-black/90 z-20"></div>
                    <div className="absolute inset-0 z-10 opacity-80">
                        <img src="/images/ch3_bankrun.png" alt="Bank Run Background" className="w-full h-full object-cover blur-[2px] scale-110 group-hover:scale-100 transition-transform duration-700" />
                    </div>

                    <div className="relative z-30 mb-auto flex gap-2">
                        <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-xs font-bold text-white shadow-sm">
                            🏃‍♂️ 뱅크런
                        </span>
                        <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-red-500/90 text-xs font-bold text-white shadow-sm">
                            Crisis
                        </span>
                    </div>

                    <div className="relative z-30">
                        <h2 className="text-sm font-medium text-red-200 tracking-wider mb-2 uppercase font-serif">Chapter 3</h2>
                        <h1 className="text-4xl font-serif font-bold leading-tight mb-3">
                            은행이 망하면 <br />
                            <span className="text-red-500 italic">내 돈은?</span>
                        </h1>
                        <p className="text-red-100 text-sm opacity-90 leading-relaxed">
                            금고는 비어있다.<br />
                            음악이 멈추면 의자는 부족할 것이다.
                        </p>
                    </div>
                </section>

                {/* 2. Visual Hook: Empty Vault */}
                <section className="bg-white rounded-[2rem] p-6 shadow-sm border border-gray-100 overflow-hidden">
                    <h3 className="text-lg font-bold text-gray-900 mb-4">
                        🚨 은행에 돈이 없다?
                    </h3>
                    <div className="aspect-video bg-gray-100 rounded-xl mb-4 overflow-hidden relative">
                        {/* Placeholder for visual - using simple text visualization */}
                        <div className="absolute inset-0 flex items-center justify-center bg-gray-800 text-white flex-col">
                            <div className="text-5xl mb-2">💸</div>
                            <span className="font-bold text-red-500">SYSTEM WARNING</span>
                        </div>
                    </div>
                    <p className="text-gray-600 text-sm leading-relaxed">
                        상상해 보세요. 뉴스에서 "OO은행 생존 위기!" 소식이 뜨고, 사람들이 은행으로 달려갑니다.
                        하지만 은행 금고에는 <b>현금이 7~10%밖에 없습니다.</b>
                    </p>
                </section>

                {/* 3. Core Lesson Card */}
                <section className="bg-white rounded-[2rem] p-8 shadow-sm border border-gray-100">
                    <div className="prose prose-gray leading-7 text-gray-600">
                        <h3 className="text-xl font-bold text-gray-900 mb-4 font-serif">
                            5,000만 원의 <br />보이지 않는 선
                        </h3>
                        <p>
                            다행히 정부는 <b>'예금자보호법'</b>이라는 안전장치를 만들었습니다. 은행이 망해도 정부가 대신 갚아준다는 약속이죠.
                        </p>

                        <div className="my-6 p-5 bg-gray-50 rounded-2xl border-l-4 border-gray-800">
                            <span className="text-xs font-bold text-gray-500 uppercase">Protection Limit</span>
                            <div className="text-2xl font-black text-gray-900 mt-1">
                                ₩ 50,000,000
                            </div>
                            <p className="text-sm text-gray-500 mt-2 mb-0">
                                원금 + 이자 포함,<br />1인당, 금융기관별.
                            </p>
                        </div>

                        <p>
                            하지만 그 이상은요? <b className="text-red-500">돌려받지 못할 확률이 매우 높습니다.</b>
                            그래서 부자들은 절대 한 은행에 5천만 원 이상을 넣어두지 않습니다 (계란을 한 바구니에 담지 마라!).
                        </p>
                    </div>
                </section>

                {/* 4. Deep Dive Card (Collapsible) */}
                <section className="bg-[#1a1a1a] rounded-[2rem] overflow-hidden shadow-2xl transition-all duration-300">
                    <details className="group">
                        <summary className="flex items-center justify-between p-8 cursor-pointer list-none">
                            <div className="flex items-center gap-4">
                                <div className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center border border-gray-700 text-xl">📱</div>
                                <div>
                                    <span className="text-red-400 text-[10px] font-bold uppercase tracking-widest">Deep Dive</span>
                                    <h3 className="text-white font-bold text-lg">디지털 뱅크런</h3>
                                </div>
                            </div>
                            <span className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center text-white transition-transform group-open:rotate-180">▼</span>
                        </summary>

                        <div className="px-8 pb-8 pt-0">
                            <div className="h-px w-full bg-gray-800 mb-6"></div>
                            <div className="prose prose-invert prose-sm text-gray-300">
                                <p>
                                    2023년 미국 실리콘밸리은행(SVB) 파산 사태는 더욱 충격적이었습니다.
                                    사람들이 은행 앞에 줄을 설 필요도 없이, <b>스마트폰으로 단 몇 시간 만에</b> 수조 원을 인출해버렸기 때문입니다.
                                </p>
                                <p>
                                    우리는 이제 빛의 속도로 돈이 증발할 수 있는 시대를 살고 있습니다.
                                </p>
                            </div>
                        </div>
                    </details>
                </section>

                {/* 5. Interactive Quiz Card */}
                <section className="bg-red-600 rounded-[2.5rem] p-8 shadow-xl text-white relative overflow-hidden">
                    <div className="relative z-10">
                        <div className="flex items-center justify-between mb-6">
                            <h3 className="text-2xl font-bold">🦁 생존 퀴즈</h3>
                            <span className="bg-white/20 px-3 py-1 rounded-full text-xs font-bold backdrop-blur-md">Quiz</span>
                        </div>

                        <p className="mb-8 font-medium text-red-100 text-lg leading-relaxed">
                            대한민국 예금자보호법은 은행이 망했을 때 1인당 얼마까지 보호해 줄까요?
                        </p>

                        <div className="flex flex-col gap-3">
                            <button
                                onClick={() => setQuizAnswer(1)}
                                className={`py-4 px-6 rounded-2xl font-bold text-left transition-all duration-300 flex justify-between items-center ${quizAnswer === 1
                                    ? "bg-white text-red-600 ring-4 ring-red-300"
                                    : "bg-red-700 text-red-100 hover:bg-red-500"
                                    }`}
                            >
                                <span>① 5,000만 원 까지 🛡️</span>
                                {quizAnswer === 1 && <span>✅ 정답!</span>}
                            </button>

                            <button
                                onClick={() => setQuizAnswer(2)}
                                className={`py-4 px-6 rounded-2xl font-bold text-left transition-all duration-300 flex justify-between items-center ${quizAnswer === 2
                                    ? "bg-white text-red-600 scale-100 ring-4 ring-red-300"
                                    : "bg-red-700 text-red-100 hover:bg-red-500"
                                    }`}
                            >
                                <span>② 전액 다 돌려준다 💰</span>
                                {quizAnswer === 2 && <span>❌ 땡!</span>}
                            </button>
                        </div>

                        {/* Feedback Message */}
                        {quizAnswer === 1 && (
                            <div className="mt-6 p-4 bg-red-500/50 rounded-xl border border-red-400/50 animate-fade-in">
                                <p className="text-sm">
                                    <b>정답입니다! 👏</b><br />
                                    항상 최악의 상황을 대비하는 것이 투자의 첫걸음입니다.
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
                    <Link href="/series/wealth-truth/ch2" className="text-sm font-medium text-gray-400 hover:text-gray-900 transition-colors">
                        ← 2장: 신용팡조
                    </Link>
                    <Link href="/series/wealth-truth/ch4" className="text-sm font-bold text-gray-900 border-b-2 border-gray-900 hover:text-toss-blue hover:border-toss-blue transition-all">
                        4장: 돈의 수도꼭지 →
                    </Link>
                </div>

            </main>
        </div>
    );
}
