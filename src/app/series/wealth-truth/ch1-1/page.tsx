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
                                <span>쉽게 쓴 경제 이야기</span>
                            </div>
                        </header>

                        {/* Body Text */}
                        <div className="prose prose-lg text-gray-700 leading-8 relative z-10">

                            {/* 🖼️ Visual Aid: Inflation */}
                            <div className="my-8 rounded-2xl overflow-hidden shadow-lg border border-gray-100">
                                <img
                                    src="/images/ch1_inflation.png"
                                    alt="짜장면 가격으로 보는 인플레이션"
                                    className="w-full h-auto object-cover"
                                />
                                <div className="bg-gray-50 p-3 text-center text-sm text-gray-500">
                                    ▲ 1970년 vs 2024년 짜장면 가격 비교 (돈의 가치 하락)
                                </div>
                            </div>

                            <p className="first-letter:text-5xl first-letter:font-bold first-letter:float-left first-letter:mr-3 first-letter:text-toss-blue">
                                <b>"짜장면 한 그릇에 100원."</b><br />
                                1970년대엔 정말 이 가격이었습니다. 그런데 지금은 7,000원이 넘습니다.
                                짜장면 맛이 70배나 좋아진 걸까요? 아닙니다.
                                <b>돈의 힘이 70배나 약해진 것입니다.</b> [출처: 한국물가정보, 2023]
                            </p>

                            <div className="my-8 p-6 bg-yellow-50 rounded-xl border border-yellow-200">
                                <h4 className="font-bold text-gray-900 mb-2 flex items-center gap-2">
                                    🎫 옛날 돈은 '금 교환권'이었다?
                                </h4>
                                <p className="text-sm text-gray-700 mb-0">
                                    믿기 힘들겠지만, 옛날에는 은행에 지폐를 가져가면 진짜 <b>'금(Gold)'</b>으로 바꿔줬습니다.
                                    돈이 곧 금이었기 때문에, 함부로 돈을 많이 찍어낼 수 없었죠. 금은 공장에서 찍어낼 수 없으니까요!
                                </p>
                            </div>

                            <h3 className="text-2xl font-bold text-gray-900 mt-12 mb-6">
                                1971년, 돈의 족쇄가 풀렸다
                            </h3>
                            <p>
                                그런데 1971년, 미국의 닉슨 대통령이 폭탄 선언을 합니다.
                                <b>"이제부터 달러를 가져와도 금으로 안 바꿔줍니다!"</b> (이걸 '닉슨 쇼크'라고 불러요.)
                            </p>
                            <p>
                                이때부터 돈은 '금 교환권'이 아니라, 그냥 <b>'정부의 도장이 찍힌 종이'</b>가 되었습니다.
                                족쇄가 풀리자 정부와 은행은 마음껏 돈을 찍어내기 시작했고, 돈이 넘쳐나니 물건값(짜장면 가격)은 미친 듯이 오르게 된 것이죠.
                            </p>

                            <p className="text-sm text-gray-400 mt-8 border-t border-gray-100 pt-4">
                                * 이제 우리가 쓰는 돈은 '믿음'으로 유지되는 숫자일 뿐입니다.
                            </p>
                        </div>

                        {/* 🌊 Deep Dive Accordion */}
                        <section className="mt-12 bg-white border-2 border-gray-100 rounded-3xl overflow-hidden shadow-sm">
                            <details className="group">
                                <summary className="flex justify-between items-center p-6 cursor-pointer bg-gray-50 hover:bg-gray-100 transition-colors">
                                    <h3 className="font-bold text-lg text-gray-800 flex items-center gap-2">
                                        🌊 더 깊이 보기: 월급쟁이가 힘든 이유
                                    </h3>
                                    <span className="text-2xl transition-transform group-open:rotate-180">👇</span>
                                </summary>
                                <div className="p-6 md:p-8 bg-white prose prose-blue">
                                    <p>
                                        월급은 덧셈(+)으로 오르지만, 물가는 곱셉(×)으로 오릅니다.
                                        정부가 돈을 풀면 풀수록 내 월급의 가치는 살살 녹아내립니다.
                                    </p>
                                    <p>
                                        그래서 부자들은 현금(녹는 얼음)을 들고 있지 않습니다.
                                        그 대신 <b>'수량이 한정된 자산'</b>(부동산, 주식, 금)으로 얼른 바꿔놓습니다.
                                        이것이 바로 인플레이션 방어의 핵심입니다.
                                    </p>
                                </div>
                            </details>
                        </section>

                        {/* 🧩 Quiz */}
                        <div className="mt-16 pt-10 border-t-2 border-dashed border-gray-200">
                            <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">🧠 퀴즈: 개념 쏙쏙</h3>
                            <div className="bg-notebook p-6 rounded-2xl border border-gray-200">
                                <p className="font-medium text-lg mb-4 text-center">
                                    옛날에는 돈을 은행에 가져가면 무엇으로 바꿔주었나요?
                                </p>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <button className="p-4 bg-white rounded-xl border border-gray-200 hover:border-toss-blue hover:bg-blue-50 transition-all font-medium text-left">
                                        ① 다이아몬드 💎
                                    </button>
                                    <button className="p-4 bg-white rounded-xl border border-gray-200 hover:border-toss-blue hover:bg-blue-50 transition-all font-medium text-left text-toss-blue ring-2 ring-toss-blue ring-opacity-0 hover:ring-opacity-100">
                                        ② 금 (Gold) 👑 ✅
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
