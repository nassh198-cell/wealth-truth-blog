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
                            2장: 누가 돈의 주인인가. 은행이 돈을 불리는 마법 같은 원리와 우리가 빚을 지게 되는 이유를 알아봅니다.
                        </p>
                        <div className="flex gap-2">
                            <span className="px-2 py-1 bg-red-50 text-red-600 text-xs font-medium rounded-md">#은행의비밀</span>
                            <span className="px-2 py-1 bg-red-50 text-red-600 text-xs font-medium rounded-md">#빚의탄생</span>
                        </div>
                    </div>

                    {/* Source Card 2: Key Note */}
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow relative overflow-hidden group">
                        <div className="absolute top-0 left-0 w-2 h-full bg-toss-blue group-hover:w-3 transition-all"></div>
                        <div className="text-xs font-bold text-toss-blue uppercase tracking-wider mb-2">Insight</div>
                        <blockquote className="text-xl font-medium text-gray-800 leading-relaxed">
                            "은행은 내 돈을 보관해 주는 금고가 아니다. 돈 장사를 하는 가게일 뿐이다."
                        </blockquote>
                        <div className="mt-4 flex items-center justify-between">
                            <div className="flex items-center gap-2">
                                <span className="text-xs font-bold text-gray-400">ECONOMIC TERM</span>
                            </div>
                            <span className="text-xs font-mono text-gray-400">Credit Creation</span>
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
                                은행은 어떻게<br />
                                <span className="highlight-yellow">돈을 뻥튀기</span>할까?
                            </h1>
                            <div className="flex items-center gap-4 text-gray-400 text-sm">
                                <span>쉬운 경제 ✅</span>
                                <span className="w-1 h-1 rounded-full bg-gray-300"></span>
                                <span>고등학생 눈높이</span>
                            </div>
                        </header>

                        {/* Body Text */}
                        <div className="prose prose-lg text-gray-700 leading-8 relative z-10">

                            {/* 🖼️ Visual Aid: Money Magic */}
                            <div className="my-8 rounded-2xl overflow-hidden shadow-lg border border-gray-100">
                                <img
                                    src="/images/ch2_magic.png"
                                    alt="은행의 신용창조 마법"
                                    className="w-full h-auto object-cover"
                                />
                                <div className="bg-gray-50 p-3 text-center text-sm text-gray-500">
                                    ▲ 은행은 100원을 1,000원으로 불리는 '마법'을 부립니다.
                                </div>
                            </div>

                            <p className="first-letter:text-5xl first-letter:font-bold first-letter:float-left first-letter:mr-3 first-letter:text-toss-blue">
                                우리가 은행에 예금한 100만 원, 은행 금고에 고스란히 있을까요?
                                <b>절대 아닙니다.</b>
                            </p>
                            <p>
                                은행은 법적으로 딱 7% 정도만 남겨두고(약 7만 원), 나머지 93만 원은 다른 사람에게 대출해 줍니다. [출처: 한국은행 지급준비율 기준]
                            </p>
                            <p>
                                그런데 신기한 일이 벌어집니다. 내 통장에는 여전히 "100만 원"이 찍혀 있고,
                                돈을 빌려 간 사람의 통장에도 "93만 원"이 생깁니다.
                                <b>분명 100만 원이었는데, 순식간에 193만 원이 된 것이죠!</b>
                            </p>

                            <div className="my-8 p-6 bg-blue-50 rounded-xl border-l-4 border-toss-blue">
                                <h4 className="font-bold text-toss-blue mb-2 flex items-center gap-2">
                                    🎩 '신용 창조'라는 마술
                                </h4>
                                <p className="text-sm text-gray-700 mb-0">
                                    어려운 말로 '신용 창조'라고 하지만, 쉽게 말해 <b>'돈 복사'</b>입니다.
                                    은행이 대출을 해줄 때마다 세상에 없던 돈이 뿅! 하고 생겨납니다.
                                    우리가 쓰는 돈의 90% 이상은 이렇게 은행이 만들어낸 '가짜 돈(숫자)'입니다.
                                </p>
                            </div>

                            <h3 className="text-2xl font-bold text-gray-900 mt-12 mb-6">
                                빚이 많아지면 물가가 오른다
                            </h3>
                            <p>
                                시중에 돈(숫자)이 많아지면 어떻게 될까요? 돈이 흔해지니까 가치가 떨어집니다.
                                돈 가치가 떨어지니 짜장면 가격, 아파트 가격은 오를 수밖에 없습니다.
                            </p>
                            <p>
                                결국 <b>"열심히 일해서 돈을 모으는 사람"</b>은 은행이 돈을 찍어낼수록 손해를 보고,
                                <b>"빚을 내서 아파트를 산 사람"</b>은 돈 가치 하락의 덕을 보게 되는 구조인 것입니다.
                            </p>

                        </div>

                        {/* 🌊 Deep Dive Accordion */}
                        <section className="mt-12 bg-white border-2 border-gray-100 rounded-3xl overflow-hidden shadow-sm">
                            <details className="group">
                                <summary className="flex justify-between items-center p-6 cursor-pointer bg-gray-50 hover:bg-gray-100 transition-colors">
                                    <h3 className="font-bold text-lg text-gray-800 flex items-center gap-2">
                                        🌊 더 깊이 보기: 뱅크런(Bank Run)이 뭘까?
                                    </h3>
                                    <span className="text-2xl transition-transform group-open:rotate-180">👇</span>
                                </summary>
                                <div className="p-6 md:p-8 bg-white prose prose-blue">
                                    <p>
                                        은행에는 실제 현금이 별로 없다고 했죠? (약 7% 정도)
                                        그래서 만약 사람들이 <b>"어? 은행 망하는 거 아냐?"</b> 하고 겁을 먹고 동시에 돈을 찾으러 몰려가면,
                                        은행은 돌려줄 돈이 없어서 진짜로 망하게 됩니다.
                                    </p>
                                    <p>
                                        이걸 <b>'뱅크런'</b>이라고 합니다.
                                        그래서 정부는 <b>"5천만 원까지는 우리가 대신 갚아줄게!"(예금자보호법)</b>라고 약속해서 사람들을 안심시키는 겁니다.
                                    </p>
                                </div>
                            </details>
                        </section>

                        {/* 🧩 Quiz */}
                        <div className="mt-16 pt-10 border-t-2 border-dashed border-gray-200">
                            <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">🧠 퀴즈: 개념 쏙쏙</h3>
                            <div className="bg-notebook p-6 rounded-2xl border border-gray-200">
                                <p className="font-medium text-lg mb-4 text-center">
                                    은행이 내 돈의 일부만 남기고 나머지는 대출해 줘서 돈을 불리는 것을 무엇이라 할까요?
                                </p>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <button className="p-4 bg-white rounded-xl border border-gray-200 hover:border-toss-blue hover:bg-blue-50 transition-all font-medium text-left">
                                        ① 돈 세탁 (Money Laundering)
                                    </button>
                                    <button className="p-4 bg-white rounded-xl border border-gray-200 hover:border-toss-blue hover:bg-blue-50 transition-all font-medium text-left text-toss-blue ring-2 ring-toss-blue ring-opacity-0 hover:ring-opacity-100">
                                        ② 신용 창조 (Credit Creation) ✅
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
