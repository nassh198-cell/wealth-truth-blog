"use client";

import Link from "next/link";

export default function DeepDive2Page() {
    return (
        <div className="min-h-screen bg-[#f8f9fa] font-sans text-[#333] selection:bg-[#ffefc1] pb-32">
            {/* Top Bar */}
            <header className="px-6 py-4 flex justify-between items-center bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-gray-100">
                <Link href="/series/wealth-truth/ch2" className="text-sm font-bold text-gray-400 hover:text-black transition-colors">
                    ← Back to Chapter 2
                </Link>
                <div className="text-xs font-black uppercase tracking-widest bg-purple-600 text-white px-3 py-1 rounded-full">
                    Deep Dive
                </div>
            </header>

            <main className="max-w-2xl mx-auto px-6 pt-12">
                {/* Intro Section - Target 20-23 */}
                <span className="block text-center text-4xl mb-4">🥂🍾</span>
                <h1 className="text-3xl md:text-4xl font-extrabold text-center mb-6 leading-tight text-gray-900">
                    왜 5성급 호텔 파티의 <br />
                    <span className="text-purple-600 underline decoration-wavy decoration-2">샴페인</span>은 내 잔까지 안 올까?
                </h1>

                <div className="flex items-center justify-center gap-3 mb-10 text-sm text-gray-500 font-medium">
                    <span className="px-2 py-1 bg-purple-100 text-purple-700 rounded text-xs">Level: 사회초년생 필독</span>
                    <span>•</span>
                    <span>4분 순삭</span>
                </div>

                {/* Main Content Card */}
                <article className="bg-white p-8 md:p-10 rounded-3xl shadow-xl border border-gray-100 prose prose-lg prose-p:text-gray-600 prose-headings:font-bold prose-a:text-blue-600">

                    <p>
                        뉴스에서 맨날 그러잖아.
                        <strong>"경제를 살리기 위해 돈을 풉니다! (양적 완화)"</strong>
                        그럼 우리 같은 알바생, 직장인들 주머니도 두둑해져야 하는 거 아냐?
                    </p>
                    <p>
                        근데 왜 내 월급은 그대로고, 엽기떡볶이랑 택시비만 미친 듯이 오를까?
                        그 더러운 비밀을 <strong>'샴페인 타워'</strong>로 알려줄게.
                    </p>

                    <hr className="my-8 border-gray-200" />

                    <h3>🥂 샴페인 타워 효과 (The Cantillon Effect)</h3>

                    <p>
                        결혼식장 가면 유리잔을 피라미드처럼 쌓아놓은 거 봤지?
                        그걸 <strong>사회 계급</strong>이라고 생각해보자.
                    </p>

                    <div className="bg-purple-50 p-6 rounded-2xl my-6 space-y-4">
                        <div className="flex items-center gap-3">
                            <span className="text-2xl w-8 text-center">🔝</span>
                            <div>
                                <strong className="block text-purple-900">꼭대기 층 (은행, 대기업, 자산가)</strong>
                                <span className="text-xs text-purple-600 font-medium">정부랑 제일 친함. 정보도 제일 빠름.</span>
                            </div>
                        </div>
                        <div className="flex justify-center text-purple-300">🔻</div>
                        <div className="flex items-center gap-3 opacity-70">
                            <span className="text-2xl w-8 text-center">🏢</span>
                            <div>
                                <strong className="block text-gray-900">중간 층 (중소기업, 자영업 사장님)</strong>
                                <span className="text-xs text-gray-500">대기업 하청 받거나 콩고물 기다림.</span>
                            </div>
                        </div>
                        <div className="flex justify-center text-purple-300">🔻</div>
                        <div className="flex items-center gap-3 opacity-50">
                            <span className="text-2xl w-8 text-center">🏚️</span>
                            <div>
                                <strong className="block text-gray-900">바닥 층 (월급쟁이, 알바생, 너와 나)</strong>
                                <span className="text-xs text-gray-500">맨 밑에서 입 벌리고 기다림.</span>
                            </div>
                        </div>
                    </div>

                    <p>
                        이제 정부(웨이터)가 와서 <strong>'돈'이라는 샴페인</strong>을 꼭대기에 콸콸 붓기 시작해.
                    </p>

                    <h4>😎 1단계: 꼭대기는 축제 중</h4>
                    <p>
                        돈이 쏟아지니까 부자들은 신이 나.
                        "야, 돈이 썩어난다! 강남 빌딩 사고, 삼성전자 주식 쓸어 담아!" <br />
                        그들이 자산을 막 사들이니까 <strong>집값, 주식 값이 폭등해.</strong> (자산 인플레이션)
                    </p>

                    <h4>⏳ 2단계: 우리는 아직 모름</h4>
                    <p>
                        샴페인이 위에서 아래로 흐르는 데 시간이 걸려.
                        우리는 뉴스 보면서 생각하지. "와, 주식 많이 올랐네? 부럽다..."
                        내 월급은 아직 그대로야.
                    </p>

                    <h4>😱 3단계: 내 잔에 왔을 땐 이미 늦음</h4>
                    <p>
                        한참 뒤에야 우리한테도 돈이 찔끔 흘러와. (지원금 10만 원, 최저임금 5% 인상).
                        "어? 나도 돈 좀 생겼나?" 하고 편의점에 갔는데...
                    </p>

                    <div className="bg-red-50 text-red-800 p-6 rounded-2xl text-center my-8 shadow-inner font-bold border border-red-100">
                        "손님, 죄송한데 김밥 가격이 3,000원에서 5,000원으로 올랐어요."<br />
                        (물가 상승 60%)
                    </div>

                    <p>
                        이게 핵심이야. <br />
                        내가 받은 돈(월급 인상분)보다 <strong>물가가 더 많이, 더 빨리 올라버린 거야.</strong>
                        내 돈의 가치가 쓰레기가 된 거지.
                    </p>

                    <h3>🧠 띵해지는 결론</h3>
                    <p>
                        돈은 물처럼 평등하게 퍼지지 않아. <strong>꿀 같은 돈은 위에서 다 빨아먹고, 찌꺼기(인플레이션)만 아래로 내려와.</strong>
                    </p>
                    <p>
                        그래서 부자들은 위기가 오면 더 부자가 되고, 가난한 사람은 더 가난해지는 거야.
                        이걸 경제학 용어로 <strong>'캔틸런 효과'</strong>라고 해.
                    </p>

                    <div className="bg-blue-50 p-5 rounded-2xl border border-blue-200 my-6">
                        <span className="block font-bold text-blue-800 mb-1">🐯 호랭이의 솔루션</span>
                        <p className="text-sm text-blue-900 m-0">
                            억울하지? 그럼 어떻게 해야 할까? <br />
                            샴페인이 흐르는 <strong>'길목'</strong>에 미리 서 있어야 해.
                            월급 받으면 무조건 아껴서, 아주 작더라도 <strong>'자산(주식, ETF)'</strong>을 사 놔.
                            그래야 위에서 샴페인이 쏟아질 때 너도 같이 젖을 수 있어.
                        </p>
                    </div>

                </article>

                {/* Next Button */}
                <div className="mt-12 text-center pb-20">
                    <p className="text-gray-400 text-sm mb-4">이제 왜 투자를 해야 하는지 알겠지?</p>
                    <Link href="/series/wealth-truth/ch2" className="inline-block px-8 py-4 bg-purple-600 text-white rounded-full font-bold hover:scale-105 transition-transform shadow-lg shadow-purple-200">
                        다시 수업으로 돌아가기
                    </Link>
                </div>

            </main>
        </div>
    );
}
