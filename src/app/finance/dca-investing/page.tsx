import Link from "next/link";

// Ad Placeholder Component
const AdPlaceholder = ({ label }: { label: string }) => (
    <div className="w-full h-[100px] bg-gray-100 rounded-2xl flex flex-col items-center justify-center my-8 border-2 border-dashed border-gray-200">
        <span className="text-gray-400 font-bold text-sm">Advertisement Space</span>
        <span className="text-gray-300 text-xs">({label})</span>
    </div>
);

export default function DCAInvestingPage() {
    return (
        <div className="min-h-screen bg-white font-sans pb-32">
            {/* Navigation Bar */}
            <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100 px-5 py-4 flex justify-between items-center">
                <Link href="/" className="text-toss-dark font-bold text-lg">← HORANGI</Link>
                <button className="text-toss-blue font-bold text-sm">공유하기</button>
            </nav>

            <article className="max-w-2xl mx-auto px-6 pt-8">
                {/* Category Badge - Youth Focused */}
                <span className="inline-block px-3 py-1 bg-green-50 text-toss-green rounded-lg text-xs font-black mb-4 uppercase tracking-tighter">
                    🌱 미래를 위한 첫걸음 • Teen Finance
                </span>

                {/* Title & Hook - Relatable for High Schoolers */}
                <h1 className="text-3xl font-bold text-toss-dark leading-snug mb-4">
                    매달 <span className="text-toss-blue underline decoration-wavy underline-offset-4">용돈 5만원</span>으로<br />
                    10년 뒤의 나를 바꾸는 마법
                </h1>
                <p className="text-gray-500 text-lg leading-relaxed mb-6">
                    "주식? 그거 어른들이나 하는 거 아냐?" <br />
                    아니, 사실은 지금 너희가 시작하는 게 가장 유리해. <br className="hidden md:block" />
                    천재 수학자도, 월스트리트 형들도 몰래 쓰는 <span className="font-bold text-toss-dark">DCA 투자법</span>을 가장 쉽게 알려줄게.
                </p>

                {/* Author Info - Mentor Horangi */}
                <div className="flex items-center gap-3 mb-8 pb-8 border-b border-gray-100">
                    <div className="w-10 h-10 bg-toss-dark rounded-full flex items-center justify-center text-xl shadow-lg">🐯</div>
                    <div>
                        <p className="text-sm font-bold text-toss-dark">멘토 호랭이</p>
                        <p className="text-xs text-gray-400">당신의 첫 금융 선생님 • 2026.01.31</p>
                    </div>
                </div>

                {/* Ad Slot 1 */}
                <AdPlaceholder label="Education Friendly Ads" />

                {/* Section 1: Introduction - Real Talk */}
                <section className="mb-12">
                    <h2 className="text-2xl font-bold text-toss-dark mb-4">
                        아이템 강화할까, 주식 살까?
                    </h2>
                    <div className="bg-toss-grey p-6 rounded-3xl space-y-3 mb-6 border-l-4 border-toss-blue">
                        <p className="flex gap-3 items-center text-toss-dark text-sm md:text-base leading-relaxed">
                            <span>🎮</span> "게임 아이템은 결국 똥값이 되지만, 우량 주식은 시간이 지날수록 너의 가치를 높여줘."
                        </p>
                        <p className="flex gap-3 items-center text-toss-dark text-sm md:text-base leading-relaxed">
                            <span>🕒</span> "너희가 가진 가장 큰 재산은 돈이 아니라 '시간'이야."
                        </p>
                    </div>
                    <p className="text-lg text-toss-dark leading-relaxed">
                        자, 이제부터 <strong>DCA (Dollar Cost Averaging)</strong>라는 걸 배울 거야. <br />
                        어려워 보이지? 사실은 <strong>"매달 같은 날, 같은 금액만큼 쇼핑하기"</strong>라고 생각하면 돼.
                    </p>
                </section>

                {/* Section 2: Visual Logic */}
                <section className="mb-12">
                    <h2 className="text-2xl font-bold text-toss-dark mb-4">
                        마법이 일어나는 원리
                    </h2>
                    <p className="text-lg text-toss-dark leading-relaxed mb-6">
                        원리는 아주 간단합니다. <strong>"가격이 싸면 많이 사고, 비싸면 조금 산다."</strong> 이것을 기계처럼 반복하는 것입니다.
                    </p>

                    <div className="bg-white border-2 border-toss-grey rounded-3xl p-6 mb-6">
                        <h3 className="text-center font-bold text-toss-dark mb-4 border-b pb-2">매월 100달러씩 투자한다면?</h3>
                        <div className="space-y-4">
                            <div className="flex justify-between items-center">
                                <span className="text-gray-500">1개월차 (10$)</span>
                                <span className="font-bold text-toss-blue">10주 매수</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="text-gray-500">2개월차 (5$) 📉</span>
                                <span className="font-bold text-red-500">20주 매수 (대박!)</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="text-gray-500">3개월차 (20$) 📈</span>
                                <span className="font-bold text-toss-blue">5주 매수</span>
                            </div>
                            <div className="pt-4 border-t border-toss-grey flex justify-between items-center bg-blue-50 -mx-6 -mb-6 p-6 rounded-b-3xl">
                                <span className="font-bold text-toss-dark">결과 (평단가)</span>
                                <span className="text-xl font-bold text-toss-blue">$8.57</span>
                            </div>
                        </div>
                    </div>
                    <p className="text-sm text-gray-500 text-center">
                        * 시장 평균 가격($11.67)보다 훨씬 싸게 샀습니다!
                    </p>
                </section>

                {/* Ad Slot 2: In-Article */}
                <AdPlaceholder label="Contextual Ad (Finance/Investment App)" />

                {/* Section 3: Why it works */}
                <section className="mb-12">
                    <h2 className="text-2xl font-bold text-toss-dark mb-4">
                        전문가들은 이미 알고 있습니다
                    </h2>
                    <p className="text-lg text-toss-dark leading-relaxed mb-6">
                        투자의 대가 벤저민 그레이엄부터 뱅가드(Vanguard) 그룹의 연구까지, 수많은 데이터가 증명합니다.
                    </p>
                    <div className="bg-blue-50 p-6 rounded-3xl border border-blue-100">
                        <p className="text-toss-blue font-bold text-lg mb-2">💡 Key Takeaway</p>
                        <p className="text-toss-dark leading-relaxed">
                            DCA는 투자자의 가장 큰 적인 <strong>'공포'</strong>와 <strong>'탐욕'</strong>을 제거합니다. 기계적인 투자가 결국 감정적인 투자를 이깁니다.
                        </p>
                    </div>
                </section>

                {/* ✨ Premium Coupang Partners Slot ✨ */}
                <section className="my-12 p-1 border-2 border-dashed border-gray-100 rounded-[34px] bg-gray-50/30">
                    <div className="bg-white p-6 rounded-[32px] shadow-sm flex flex-col md:flex-row items-center gap-6">
                        <div className="w-full md:w-32 h-32 bg-gray-100 rounded-2xl flex items-center justify-center text-4xl overflow-hidden">
                            {/* Product Image Placeholder */}
                            📚
                        </div>
                        <div className="flex-1 text-center md:text-left">
                            <span className="text-[10px] font-black bg-orange-100 text-orange-600 px-2 py-0.5 rounded uppercase tracking-widest mb-2 inline-block">Editor's Pick</span>
                            <h4 className="font-bold text-toss-dark mb-1">투자의 기본을 다져줄 필독서</h4>
                            <p className="text-xs text-gray-500 mb-4">"대표님이 직접 읽어보고 추천하는 투자의 바이블"</p>
                            <button className="w-full md:w-auto px-6 py-2 bg-[#007aff] text-white rounded-full font-bold text-sm shadow-lg shadow-blue-200 active:scale-95 transition-all">쿠팡에서 최저가 확인하기</button>
                        </div>
                    </div>
                    <p className="text-[9px] text-gray-400 text-center mt-3 uppercase tracking-tighter">"이 포스팅은 쿠팡 파트너스 활동의 일환으로, 이에 따른 일정액의 수수료를 제공받습니다."</p>
                </section>

                {/* Summary & Engagement */}
                <section className="bg-toss-dark text-white p-8 rounded-[32px] mb-8">
                    <h3 className="text-xl font-bold mb-4">3줄 요약</h3>
                    <ul className="space-y-3 list-disc list-inside text-gray-300">
                        <li>가격이 오르든 내리든 매달 같은 날 투자하세요.</li>
                        <li>폭락장은 오히려 평단가를 낮출 기회입니다.</li>
                        <li>10년 뒤, 당신의 계좌는 웃고 있을 겁니다.</li>
                    </ul>
                </section>

                {/* Comments Trigger */}
                <div className="text-center py-8">
                    <p className="text-toss-dark font-bold mb-4">대표님은 지금 어떤 주식을 모으고 계신가요?</p>
                    <button className="px-8 py-3 bg-toss-blue text-white rounded-full font-bold shadow-lg active:scale-95 transition-transform">
                        댓글로 공유하기
                    </button>
                </div>

            </article>

            {/* Floating Translate Button */}
            <div className="fixed bottom-6 right-6 z-50">
                <button className="flex items-center gap-2 px-5 py-3 bg-toss-dark text-white rounded-full shadow-2xl active:scale-95 transition-transform font-bold">
                    <span className="text-lg">A/가</span>
                    <span>Translate</span>
                </button>
            </div>
        </div>
    );
}
