"use client";

import Link from "next/link";

export default function DeepDive1Page() {
    return (
        <div className="min-h-screen bg-[#f8f9fa] font-sans text-[#333] selection:bg-[#ffefc1] pb-32">
            {/* Top Bar */}
            <header className="px-6 py-4 flex justify-between items-center bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-gray-100">
                <Link href="/series/wealth-truth/ch1-1" className="text-sm font-bold text-gray-400 hover:text-black transition-colors">
                    ← Back to Chapter 1
                </Link>
                <div className="text-xs font-black uppercase tracking-widest bg-black text-white px-3 py-1 rounded-full">
                    Deep Dive
                </div>
            </header>

            <main className="max-w-2xl mx-auto px-6 pt-12">
                {/* Intro Section - Target 20-23 */}
                <span className="block text-center text-4xl mb-4">🏝️🔥</span>
                <h1 className="text-3xl md:text-4xl font-extrabold text-center mb-6 leading-tight text-gray-900">
                    전 남친이 준 명품기프티콘이<br />
                    무인도에선 <span className="text-red-500 underline decoration-wavy decoration-2">쓰레기</span>라고?
                </h1>

                <div className="flex items-center justify-center gap-3 mb-10 text-sm text-gray-500 font-medium">
                    <span className="px-2 py-1 bg-gray-200 rounded text-xs text-gray-700">Level: 대학생 필독</span>
                    <span>•</span>
                    <span>3분 순삭</span>
                </div>

                {/* Main Content Card */}
                <article className="bg-white p-8 md:p-10 rounded-3xl shadow-xl border border-gray-100 prose prose-lg prose-p:text-gray-600 prose-headings:font-bold prose-a:text-blue-600">

                    <p>
                        솔직히 말해볼게. 우리 태어날 때부터 자본주의 세상이었잖아?
                        돈 없으면 밥 못 먹고, 돈 없으면 데이트도 못 하고.
                        그래서 우린 <strong>'돈=절대적인 힘'</strong>이라고 믿으면서 자라.
                    </p>
                    <p>
                        근데 만약 그 믿음이 <strong>가스라이팅</strong>이었다면 어떨 거 같아?
                    </p>

                    <hr className="my-8 border-gray-200" />

                    <h3>🎬 넷플릭스보다 흥미진진한 가정</h3>

                    <p>
                        친구 셋이서 제주도 가다가 배가 뒤집혀서 무인도에 떨어졌다고 쳐보자.
                    </p>
                    <ul className="list-none pl-0 space-y-4 my-6">
                        <li className="flex items-start gap-3 bg-gray-50 p-4 rounded-xl">
                            <span className="text-2xl">👨‍💼</span>
                            <div>
                                <strong className="block text-gray-900">금수저 A</strong>
                                <span className="text-sm">지갑에 현금 100만 원 있음. "야, 내가 너네 다 살게!"</span>
                            </div>
                        </li>
                        <li className="flex items-start gap-3 bg-gray-50 p-4 rounded-xl">
                            <span className="text-2xl">👷</span>
                            <div>
                                <strong className="block text-gray-900">생존왕 B</strong>
                                <span className="text-sm">주머니에 라이터 하나, 주머니칼 하나 있음. (돈 없음)</span>
                            </div>
                        </li>
                    </ul>

                    <p>
                        밤이 왔어. 너무 추워. 동사하기 직전이야. <br />
                        A가 벌벌 떨면서 주머니에서 5만 원짜리 20장을 꺼내. 그리고 B한테 말해.
                    </p>
                    <blockquote className="border-l-4 border-black pl-4 italic bg-gray-100 py-2 pr-2 rounded-r my-4">
                        "야, 이거 100만 원이야. 너 알바 100시간 해야 벌 수 있는 돈이라고. 이 돈 줄 테니까 그 라이터 좀 빌려줘."
                    </blockquote>

                    <p>
                        사회에서라면? B는 "감사합니다 형님!" 하고 라이터를 줬겠지. <br />
                        근데 지금은?
                    </p>

                    <div className="bg-black text-white p-6 rounded-2xl text-center my-8 shadow-lg transform rotate-1">
                        <h4 className="text-xl font-bold mb-2 text-white">"미친 소리 하지 마."</h4>
                        <p className="text-sm text-gray-300">
                            "이 라이터 없으면 나도 내일 죽어. 종이 쪼가리가 나랑 무슨 상관인데?"
                        </p>
                    </div>

                    <p>
                        결국 A는 어떻게 했을까? <br />
                        추위를 이기기 위해서 <strong>5만 원권 신사임당 언니들을 태워서 불을 피웠어.</strong>
                        단 5분 따뜻하고 끝났지. 100만 원짜리 땔감인 셈이야.
                    </p>

                    <h3>🧠 띵해지는 결론</h3>
                    <p>
                        우리가 목숨 거는 그 '돈'이라는 거, 사실 그냥 종이(또는 데이터)야.
                        아무런 쓸모(Use Value)가 없어. 배고플 때 먹을 수도 없고, 추울 때 입을 수도 없어.
                    </p>
                    <p>
                        돈이 힘을 가지는 유일한 이유는 <strong>"내가 이걸 내밀면 남들이 받아줄 거야"</strong>라는 믿음 때문이야.
                        국가가 망하거나(전쟁), 사회 시스템이 붕괴되면(무인도), 네 통장 잔고 10억은 그냥 '0'이 되는 거야.
                    </p>

                    <div className="bg-yellow-50 p-5 rounded-2xl border border-yellow-200 my-6">
                        <span className="block font-bold text-yellow-800 mb-1">🐯 호랭이의 한마디</span>
                        <p className="text-sm text-yellow-900 m-0">
                            진짜 부자들은 그래서 '종이(현금)'만 모으지 않아.
                            무인도에서도 가치가 있는 <strong>'라이터(금, 부동산, 기업의 지분)'</strong>를 모으지.
                            종이는 언제든 휴지가 될 수 있으니까.
                        </p>
                    </div>

                </article>

                {/* Next Button */}
                <div className="mt-12 text-center pb-20">
                    <p className="text-gray-400 text-sm mb-4">이제 돈을 보는 눈이 좀 달라졌어?</p>
                    <Link href="/series/wealth-truth/ch1-1" className="inline-block px-8 py-4 bg-black text-white rounded-full font-bold hover:scale-105 transition-transform shadow-lg">
                        다시 본문으로 돌아가기
                    </Link>
                </div>

            </main>
        </div>
    );
}
