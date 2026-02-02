import Link from "next/link";

export default function Chapter1_1Page() {
    return (
        <div className="min-h-screen bg-notebook font-sans text-toss-dark pb-32">
            {/* Top Navigation Bar */}
            <nav className="p-6 border-b border-gray-200 bg-white/50 backdrop-blur-sm sticky top-0 z-50 flex justify-between items-center">
                <Link href="/" className="text-xl font-bold tracking-tight hover:text-toss-blue transition-colors">
                    HORANGI.<span className="text-gray-400 font-normal ml-1">Wealth Truth</span>
                </Link>
                <div className="text-sm font-medium text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
                    Chapter 1 / 10
                </div>
            </nav>

            <main className="max-w-7xl mx-auto p-4 md:p-8 flex flex-col lg:flex-row gap-8">

                {/* 👈 LEFT: Source Cards (Context) */}
                <aside className="lg:w-1/3 flex flex-col gap-6">
                    {/* Source Card 1: Book Info */}
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow relative overflow-hidden group">
                        <div className="absolute top-0 left-0 w-2 h-full bg-toss-blue group-hover:w-3 transition-all"></div>
                        <div className="flex items-start justify-between mb-4">
                            <div className="text-xs font-bold text-toss-blue uppercase tracking-wider">Original Source</div>
                            <span className="text-2xl">📕</span>
                        </div>
                        <h3 className="text-lg font-bold mb-2 group-hover:text-toss-blue transition-colors">왜 그들만 부자가 되는가?</h3>
                        <p className="text-sm text-gray-600 mb-4 line-clamp-3">
                            1장: 좋은 돈은 무엇인가. 금본위제의 폐지와 신용 화폐의 탄생, 그리고 인플레이션의 필연적 구조를 다룹니다.
                        </p>
                        <div className="flex gap-2">
                            <span className="px-2 py-1 bg-blue-50 text-toss-blue text-xs font-medium rounded-md">#금본위제</span>
                            <span className="px-2 py-1 bg-blue-50 text-toss-blue text-xs font-medium rounded-md">#닉슨쇼크</span>
                        </div>
                    </div>

                    {/* Source Card 2: Key Quote */}
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow relative overflow-hidden group">
                        <div className="absolute top-0 left-0 w-2 h-full bg-yellow-400 group-hover:w-3 transition-all"></div>
                        <div className="text-xs font-bold text-yellow-600 uppercase tracking-wider mb-2">Insight</div>
                        <blockquote className="text-xl font-medium text-gray-800 leading-relaxed">
                            "1971년 8월 15일, 돈은 더 이상 금(Gold)이 아니게 되었다. 그것은 믿음이 되었다."
                        </blockquote>
                        <div className="mt-4 flex items-center justify-between">
                            <div className="flex items-center gap-2">
                                <span className="text-xs font-bold text-gray-400">HISTORY FACT</span>
                            </div>
                            <span className="text-xs font-mono text-gray-400">Nixon Shock, 1971</span>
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
                                <span className="text-toss-blue">좋은 돈</span>은<br />
                                <span className="highlight-yellow">사라졌다</span>
                            </h1>
                            <div className="flex items-center gap-4 text-gray-400 text-sm">
                                <span>Fact Checked ✅</span>
                                <span className="w-1 h-1 rounded-full bg-gray-300"></span>
                                <span>역사적 사실 기반</span>
                            </div>
                        </header>

                        {/* Body Text */}
                        <div className="prose prose-lg text-gray-700 leading-8 relative z-10">
                            <p className="first-letter:text-5xl first-letter:font-bold first-letter:float-left first-letter:mr-3 first-letter:text-toss-blue">
                                <b>1970년대 초반, 짜장면 한 그릇은 100원이었습니다.</b><br />
                                2024년 현재는 평균 7,000원이 넘습니다. 약 50년 사이에 가격이 70배나 '비싸진' 걸까요?
                                아닙니다. 짜장면의 가치가 변한 게 아니라, <b>돈의 가치가 1/70로 '녹아내린' 것입니다.</b> [출처: 한국물가정보, 2023]
                            </p>

                            <div className="my-8 p-6 bg-gray-50 rounded-xl border border-gray-200">
                                <h4 className="font-bold text-gray-900 mb-2 flex items-center gap-2">
                                    📜 역사적 팩트: 1971년 닉슨 쇼크
                                </h4>
                                <p className="text-sm text-gray-600 mb-0">
                                    미국의 닉슨 대통령은 "달러를 가져와도 더 이상 금으로 바꿔주지 않겠다"고 선언했습니다.
                                    이 순간부터 돈은 '실물 가치(금)'와의 연결고리가 끊어지고, 정부와 은행의 '신용'만으로 찍어내는 종이 조각이 되었습니다.
                                </p>
                            </div>

                            <h3 className="text-2xl font-bold text-gray-900 mt-12 mb-6">
                                왜 우리는 점점 더 가난해질까?
                            </h3>
                            <p>
                                월급을 아껴 저축만 하는 사람이 바보가 되는 시대입니다.
                                자본주의 시스템은 구조적으로 인플레이션(화폐 가치 하락)을 유발하도록 설계되어 있기 때문입니다.
                                이를 이해하지 못하면, 아무리 열심히 일해도 나의 구매력은 시간이 갈수록 줄어들게 됩니다.
                            </p>

                            <p className="text-sm text-gray-400 mt-8 border-t border-gray-100 pt-4">
                                * 본 내용은 '자본주의와 화폐 시스템'에 대한 이해를 돕기 위해 역사적 사실을 바탕으로 재구성되었습니다.
                            </p>
                        </div>

                        {/* 🌊 Deep Dive Accordion */}
                        <section className="mt-12 bg-white border-2 border-gray-100 rounded-3xl overflow-hidden shadow-sm">
                            <details className="group">
                                <summary className="flex justify-between items-center p-6 cursor-pointer bg-gray-50 hover:bg-gray-100 transition-colors">
                                    <h3 className="font-bold text-lg text-gray-800 flex items-center gap-2">
                                        🌊 Deep Dive: '거북이'와 '토끼'의 경주
                                    </h3>
                                    <span className="text-2xl transition-transform group-open:rotate-180">👇</span>
                                </summary>
                                <div className="p-6 md:p-8 bg-white prose prose-blue">
                                    <p>
                                        <b>거북이(근로 소득)</b>는 성실하게 한 걸음씩 나아갑니다. 하지만 <b>토끼(자산 가격 상승)</b>는
                                        화폐량 팽창이라는 부스터를 달고 미친 듯이 질주합니다.
                                    </p>
                                    <p>
                                        우리는 거북이로 살면서 토끼를 잡으려고 합니다. 하지만 자본주의라는 게임판 위에서는
                                        애초에 거북이가 토끼를 속도로 이길 수 없습니다. 우리가 해야 할 일은 **'토끼의 등에 올라타는 것(자산 확보)'**입니다.
                                    </p>
                                </div>
                            </details>
                        </section>

                        {/* 🧩 Quiz */}
                        <div className="mt-16 pt-10 border-t-2 border-dashed border-gray-200">
                            <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">🧠 퀴즈: 팩트 체크</h3>
                            <div className="bg-notebook p-6 rounded-2xl border border-gray-200">
                                <p className="font-medium text-lg mb-4 text-center">
                                    1971년, 달러와 금의 교환을 정지시키며 '신용 화폐' 시대를 연 사건은 무엇인가요?
                                </p>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <button className="p-4 bg-white rounded-xl border border-gray-200 hover:border-toss-blue hover:bg-blue-50 transition-all font-medium text-left">
                                        ① 대공황 (Great Depression)
                                    </button>
                                    <button className="p-4 bg-white rounded-xl border border-gray-200 hover:border-toss-blue hover:bg-blue-50 transition-all font-medium text-left text-toss-blue ring-2 ring-toss-blue ring-opacity-0 hover:ring-opacity-100">
                                        ② 닉슨 쇼크 (Nixon Shock) ✅
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Summary Footer */}
                        <footer className="pt-12 border-t border-gray-200 flex flex-col items-center text-center mt-12">
                            <p className="text-sm text-gray-400 font-medium tracking-widest uppercase mb-4">Chapter 1 Completed</p>
                            <h2 className="text-2xl font-bold text-gray-900 mb-8">돈의 실체를 알게 되셨군요.</h2>
                            <Link
                                href="/series/wealth-truth/ch2"
                                className="group relative inline-flex items-center justify-center px-8 py-4 font-bold text-white transition-all duration-200 bg-toss-blue font-pj rounded-full focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-toss-blue hover:bg-blue-600 hover:scale-105"
                            >
                                다음: 은행의 비밀 파헤치기 👉
                            </Link>
                        </footer>

                    </article>
                </section>

            </main>
        </div>
    );
}
