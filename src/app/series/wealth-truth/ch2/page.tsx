import Link from "next/link";

export default function Chapter2Page() {
    return (
        <div className="min-h-screen bg-notebook font-sans text-toss-dark pb-32">
            {/* Top Navigation Bar */}
            <nav className="p-6 border-b border-gray-200 bg-white/50 backdrop-blur-sm sticky top-0 z-50 flex justify-between items-center">
                <Link href="/" className="text-xl font-bold tracking-tight hover:text-toss-blue transition-colors">
                    HORANGI.<span className="text-gray-400 font-normal ml-1">Wealth Truth</span>
                </Link>
                <div className="text-sm font-medium text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
                    Chapter 2 / 10
                </div>
            </nav>

            <main className="max-w-7xl mx-auto p-4 md:p-8 flex flex-col lg:flex-row gap-8">

                {/* 👈 LEFT: Source Cards (Context) */}
                <aside className="lg:w-1/3 flex flex-col gap-6">
                    {/* Source Card 1: Book Info */}
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow relative overflow-hidden group">
                        <div className="absolute top-0 left-0 w-2 h-full bg-toss-terra group-hover:w-3 transition-all"></div>
                        <div className="flex items-start justify-between mb-4">
                            <div className="text-xs font-bold text-toss-terra uppercase tracking-wider">Original Source</div>
                            <span className="text-2xl">📕</span>
                        </div>
                        <h3 className="text-lg font-bold mb-2 group-hover:text-toss-terra transition-colors">왜 그들만 부자가 되는가?</h3>
                        <p className="text-sm text-gray-600 mb-4 line-clamp-3">
                            2장: 누가 돈의 주인인가. 은행이 돈을 만드는 '신용창조'의 비밀과 우리가 빚을 질 수밖에 없는 구조적 이유를 파헤칩니다.
                        </p>
                        <div className="flex gap-2">
                            <span className="px-2 py-1 bg-red-50 text-red-600 text-xs font-medium rounded-md">#지급준비율</span>
                            <span className="px-2 py-1 bg-red-50 text-red-600 text-xs font-medium rounded-md">#신용창조</span>
                        </div>
                    </div>

                    {/* Source Card 2: Key Quote */}
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow relative overflow-hidden group">
                        <div className="absolute top-0 left-0 w-2 h-full bg-toss-blue group-hover:w-3 transition-all"></div>
                        <div className="text-xs font-bold text-toss-blue uppercase tracking-wider mb-2">Insight</div>
                        <blockquote className="text-xl font-medium text-gray-800 leading-relaxed">
                            "돈은 은행이 만드는 것이고, 그 돈은 누군가의 빚이다."
                        </blockquote>
                        <div className="mt-4 flex items-center gap-2">
                            <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-xs">🦁</div>
                            <span className="text-sm font-bold text-gray-500">호랭이의 한마디</span>
                        </div>
                    </div>
                </aside>

                {/* 👉 RIGHT: Interactive Ledger (Content) */}
                <section className="lg:w-2/3 flex flex-col gap-8">

                    {/* 📝 Main Note Content */}
                    <article className="bg-white p-8 md:p-12 rounded-[2rem] shadow-sm border border-gray-100 relative min-h-[600px]">
                        {/* Paper Texture & Lines */}
                        <div className="absolute inset-0 pointer-events-none opacity-[0.03]"
                            style={{ backgroundImage: 'linear-gradient(#000 1px, transparent 1px)', backgroundSize: '100% 2rem' }}>
                        </div>

                        {/* Header */}
                        <header className="mb-10 relative z-10">
                            <h1 className="text-4xl md:text-5xl font-black text-gray-900 mb-6 leading-tight">
                                <span className="text-toss-blue">은행</span>은 어떻게<br />
                                <span className="highlight-yellow">돈을 복사</span>하는가?
                            </h1>
                            <div className="flex items-center gap-4 text-gray-500 text-sm">
                                <span>2024.05.20</span>
                                <span className="w-1 h-1 rounded-full bg-gray-300"></span>
                                <span>12분 읽기</span>
                            </div>
                        </header>

                        {/* Body Text */}
                        <div className="prose prose-lg text-gray-700 leading-8 relative z-10">
                            <p className="first-letter:text-5xl first-letter:font-bold first-letter:float-left first-letter:mr-3 first-letter:text-toss-blue">
                                우리가 은행에 예금한 돈은 금고에 그대로 있을까요? 절대로 아닙니다.
                                은행은 당신이 맡긴 100만 원 중에서 딱 10만 원만 남기고, 나머지 90만 원은 다른 사람에게 빌려줍니다.
                                그런데 놀랍게도, 내 통장에는 여전히 100만 원이 찍혀 있고, 돈을 빌린 사람 통장에도 90만 원이 생깁니다.
                            </p>
                            <p>
                                100만 원이 순식간에 190만 원이 되는 마법. 이것이 바로 <strong>'지급준비제도'</strong>와 <strong>'신용창조'</strong>입니다.
                            </p>

                            <h3 className="text-2xl font-bold text-gray-900 mt-12 mb-6 flex items-center gap-2">
                                <span className="text-3xl">🏦</span> 지급준비율 10%의 비밀
                            </h3>
                            <p>
                                만약 지급준비율이 10%라면, 은행은 100억 원의 예금이 들어왔을 때 10억 원만 남기고 90억 원을 대출해줄 수 있습니다.
                                이 과정이 반복되면 시중에는 원래 돈의 10배인 1,000억 원이 돌아다니게 됩니다.
                                즉, 우리가 쓰는 돈의 90% 이상은 <strong>'실체가 없는 숫자에 불과한 빚'</strong>이라는 뜻입니다.
                            </p>

                            <div className="my-10 p-6 bg-blue-50 rounded-2xl border-l-4 border-toss-blue">
                                <h4 className="font-bold text-toss-blue mb-2">🤔 생각해보기</h4>
                                <p className="mb-0">
                                    만약 모든 예금자가 동시에 은행에 가서 "내 돈 돌려줘!"라고 한다면 어떻게 될까요?<br />
                                    (힌트: 뱅크런 Bank Run)
                                </p>
                            </div>
                        </div>

                        {/* 🌊 Deep Dive Accordion (Dwell Time Booster) */}
                        <section className="mt-12 bg-white border-2 border-gray-100 rounded-3xl overflow-hidden shadow-sm">
                            <details className="group">
                                <summary className="flex justify-between items-center p-6 cursor-pointer bg-gray-50 hover:bg-gray-100 transition-colors">
                                    <h3 className="font-bold text-lg text-gray-800 flex items-center gap-2">
                                        🌊 Deep Dive: 그래서 '빚'은 왜 무서운가?
                                    </h3>
                                    <span className="text-2xl transition-transform group-open:rotate-180">👇</span>
                                </summary>
                                <div className="p-6 md:p-8 bg-white prose prose-blue">
                                    <p>
                                        자본주의 사회에서 돈의 총량(통화량)은 누군가가 빚을 져야만 늘어납니다.
                                        돈이 많아지면 물가는 오르고(인플레이션), 화폐 가치는 떨어집니다.
                                    </p>
                                    <p>
                                        이 거대한 빚의 굴레에서 살아남는 유일한 방법은 <strong>'자본주의의 게임 규칙'</strong>을 이해하고,
                                        근로 소득을 넘어선 <strong>'자산 소득'</strong> 시스템을 구축하는 것뿐입니다.
                                    </p>
                                </div>
                            </details>
                        </section>

                        {/* 🧩 Interactive Quiz Section */}
                        <div className="mt-16 pt-10 border-t-2 border-dashed border-gray-200">
                            <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">🧠 퀴즈: 자본주의 레벨 테스트</h3>
                            <div className="bg-notebook p-6 rounded-2xl border border-gray-200">
                                <p className="font-medium text-lg mb-4 text-center">
                                    은행이 의무적으로 남겨야 하는 최소한의 현금 비율을 무엇이라 할까요?
                                </p>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <button className="p-4 bg-white rounded-xl border border-gray-200 hover:border-toss-blue hover:bg-blue-50 transition-all font-medium text-left">
                                        ① 이자율 (Interest Rate)
                                    </button>
                                    <button className="p-4 bg-white rounded-xl border border-gray-200 hover:border-toss-blue hover:bg-blue-50 transition-all font-medium text-left text-toss-blue ring-2 ring-toss-blue ring-opacity-0 hover:ring-opacity-100">
                                        ② 지급준비율 (Reserve Ratio) ✅
                                    </button>
                                    <button className="p-4 bg-white rounded-xl border border-gray-200 hover:border-toss-blue hover:bg-blue-50 transition-all font-medium text-left">
                                        ③ 신용등급 (Credit Rating)
                                    </button>
                                    <button className="p-4 bg-white rounded-xl border border-gray-200 hover:border-toss-blue hover:bg-blue-50 transition-all font-medium text-left">
                                        ④ 기준금리 (Base Rate)
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Summary Footer */}
                        <footer className="pt-12 border-t border-gray-200 flex flex-col items-center text-center mt-12">
                            <p className="text-sm text-gray-400 font-medium tracking-widest uppercase mb-4">Chapter 2 Completed</p>
                            <h2 className="text-2xl font-bold text-gray-900 mb-8">은행의 비밀을 알게 되셨군요.</h2>
                            <Link
                                href="/series/wealth-truth/ch3"
                                className="group relative inline-flex items-center justify-center px-8 py-4 font-bold text-white transition-all duration-200 bg-toss-blue font-pj rounded-full focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-toss-blue hover:bg-blue-600 hover:scale-105"
                            >
                                다음: 우리의 돈은 안전한가? 👉
                            </Link>
                        </footer>

                    </article>
                </section>

            </main>
        </div>
    );
}
