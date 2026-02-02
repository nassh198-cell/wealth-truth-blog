import Link from "next/link";

const FinancePage = () => {
    return (
        <div className="min-h-screen bg-notebook font-sans pb-32">
            {/* Navigation */}
            <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100 px-5 py-4 flex justify-between items-center bg-white">
                <Link href="/" className="text-toss-dark font-bold text-lg hover:opacity-70 transition-opacity">
                    ← 돌아가기
                </Link>
                <div className="font-bold text-toss-dark">금융 (Finance)</div>
            </nav>

            <main className="max-w-4xl mx-auto px-6 pt-12">
                {/* Header Section */}
                <header className="mb-16 text-center">
                    <span className="inline-block px-3 py-1 bg-green-50 text-toss-green rounded-full text-xs font-bold mb-4">
                        MONEY & FREEDOM
                    </span>
                    <h1 className="text-4xl md:text-5xl font-black text-toss-dark mb-4 leading-tight">
                        자본주의 생존 키트
                    </h1>
                    <p className="text-gray-500 text-lg">
                        돈 때문에 꿈을 포기하지 않도록.<br className="md:hidden"/> 호랭이가 가장 쉬운 언어로 알려드립니다.
                    </p>
                </header>

                {/* Article Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Article Card: DCA */}
                    <Link href="/finance/dca-investing" className="group block">
                        <div className="bg-white rounded-[32px] p-6 shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 h-full flex flex-col">
                            <div className="w-full h-48 bg-blue-50 rounded-2xl mb-6 flex items-center justify-center text-6xl group-hover:scale-105 transition-transform duration-500">
                                📈
                            </div>
                            <div className="flex-1">
                                <div className="flex gap-2 mb-3">
                                    <span className="px-2 py-1 bg-gray-100 rounded-md text-[10px] font-bold text-gray-500">INVESTING</span>
                                    <span className="px-2 py-1 bg-gray-100 rounded-md text-[10px] font-bold text-gray-500">DCA</span>
                                </div>
                                <h2 className="text-2xl font-bold text-toss-dark mb-3 group-hover:text-toss-blue transition-colors">
                                    매달 용돈 5만원으로 10년 뒤의 나를 바꾸는 마법
                                </h2>
                                <p className="text-gray-500 text-sm leading-relaxed mb-4">
                                    워렌 버핏도, 수학 천재들도 사용하는 가장 강력한 투자법 'DCA'를 아주 쉽게 풀어드립니다.
                                </p>
                            </div>
                            <div className="flex items-center gap-2 pt-4 border-t border-gray-50 mt-auto">
                                <span className="w-6 h-6 bg-toss-dark rounded-full flex items-center justify-center text-xs">🐯</span>
                                <span className="text-xs font-bold text-toss-dark">멘토 호랭이</span>
                                <span className="text-xs text-gray-400 ml-auto">5 min read</span>
                            </div>
                        </div>
                    </Link>

                     {/* Article Card: Coming Soon */}
                     <div className="group block opacity-70 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-500">
                        <div className="bg-gray-50 rounded-[32px] p-6 border-2 border-dashed border-gray-200 h-full flex flex-col relative overflow-hidden">
                            <div className="absolute top-4 right-4 bg-gray-200 text-gray-500 px-3 py-1 rounded-full text-xs font-bold z-10">
                                Coming Soon
                            </div>
                            <div className="w-full h-48 bg-gray-100 rounded-2xl mb-6 flex items-center justify-center text-6xl">
                                🏦
                            </div>
                            <div>
                                <div className="flex gap-2 mb-3">
                                    <span className="px-2 py-1 bg-white rounded-md text-[10px] font-bold text-gray-400">ETF</span>
                                    <span className="px-2 py-1 bg-white rounded-md text-[10px] font-bold text-gray-400">BASIC</span>
                                </div>
                                <h2 className="text-2xl font-bold text-gray-400 mb-3">
                                    주식은 무섭고 적금은 아쉽다면?
                                </h2>
                                <p className="text-gray-400 text-sm leading-relaxed mb-4">
                                    개별 기업 분석 없이 시장 전체를 사는 방법, ETF의 모든 것을 알려줄게.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Newsletter Subscription (Visual Only) */}
                <section className="mt-20 bg-toss-dark rounded-[40px] p-8 md:p-12 text-center relative overflow-hidden">
                    <div className="relative z-10">
                        <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
                            금융 지식, 놓치지 말고 받아보세요
                        </h3>
                        <p className="text-gray-400 mb-8">
                            매주 월요일 아침, 호랭이가 물어오는 신선한 돈 이야기.
                        </p>
                        <div className="max-w-md mx-auto flex gap-2">
                            <input 
                                type="email" 
                                placeholder="이메일 주소를 입력해주세요" 
                                className="flex-1 px-6 py-4 rounded-full bg-white/10 border border-white/20 text-white placeholder-gray-500 focus:outline-none focus:bg-white/20 transition-all font-medium"
                            />
                            <button className="px-6 py-4 bg-toss-blue text-white rounded-full font-bold hover:bg-blue-500 transition-colors whitespace-nowrap">
                                구독하기
                            </button>
                        </div>
                    </div>
                    
                    {/* Background decorations */}
                    <div className="absolute top-0 left-0 w-64 h-64 bg-toss-blue/20 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
                    <div className="absolute bottom-0 right-0 w-64 h-64 bg-toss-terra/20 rounded-full blur-3xl translate-x-1/2 translate-y-1/2"></div>
                </section>
            </main>
        </div>
    );
}

export default FinancePage;
