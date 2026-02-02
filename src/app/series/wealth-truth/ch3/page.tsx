import Link from "next/link";

export default function Chapter3Page() {
    return (
        <div className="min-h-screen bg-notebook font-sans text-toss-dark pb-32">
            {/* Top Navigation Bar */}
            <nav className="p-6 border-b border-gray-200 bg-white/50 backdrop-blur-sm sticky top-0 z-50 flex justify-between items-center">
                <Link href="/" className="text-xl font-bold tracking-tight hover:text-toss-blue transition-colors">
                    HORANGI.<span className="text-gray-400 font-normal ml-1">Wealth Truth</span>
                </Link>
                <div className="text-sm font-medium text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
                    Chapter 3 / 10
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
                            3장: 우리의 돈은 얼마나 안전한가. 뱅크런 사태와 예금자보호법의 한계, 그리고 진짜 '내 돈'을 지키는 방법을 알아봅니다.
                        </p>
                        <div className="flex gap-2">
                            <span className="px-2 py-1 bg-red-50 text-red-600 text-xs font-medium rounded-md">#뱅크런</span>
                            <span className="px-2 py-1 bg-red-50 text-red-600 text-xs font-medium rounded-md">#예금자보호법</span>
                        </div>
                    </div>

                    {/* Source Card 2: Key Note */}
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow relative overflow-hidden group">
                        <div className="absolute top-0 left-0 w-2 h-full bg-toss-blue group-hover:w-3 transition-all"></div>
                        <div className="text-xs font-bold text-toss-blue uppercase tracking-wider mb-2">Insight</div>
                        <blockquote className="text-xl font-medium text-gray-800 leading-relaxed">
                            "음악이 멈췄을 때 의자에 앉지 못한 사람은 예금을 잃게 된다."
                        </blockquote>
                        <div className="mt-4 flex items-center justify-between">
                            <div className="flex items-center gap-2">
                                <span className="text-xs font-bold text-gray-400">ECONOMIC TERM</span>
                            </div>
                            <span className="text-xs font-mono text-gray-400">Bank Run</span>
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
                                은행이 <span className="text-red-500">망하면</span><br />
                                내 돈은 어떻게 될까?
                            </h1>
                            <div className="flex items-center gap-4 text-gray-400 text-sm">
                                <span>쉬운 경제 ✅</span>
                                <span className="w-1 h-1 rounded-full bg-gray-300"></span>
                                <span>생존 지식</span>
                            </div>
                        </header>

                        {/* Body Text */}
                        <div className="prose prose-lg text-gray-700 leading-8 relative z-10">

                            {/* 🖼️ Visual Aid: Bank Run */}
                            <div className="my-8 rounded-2xl overflow-hidden shadow-lg border border-gray-100">
                                <img
                                    src="/images/ch3_bankrun.png"
                                    alt="텅 빈 금고를 보고 놀란 호랭이"
                                    className="w-full h-auto object-cover"
                                />
                                <div className="bg-gray-50 p-3 text-center text-sm text-gray-500">
                                    ▲ 은행 금고가 텅 비었다?! (식은땀 흘리는 호랭이 🐯💦)
                                </div>
                            </div>

                            <p className="first-letter:text-5xl first-letter:font-bold first-letter:float-left first-letter:mr-3 first-letter:text-toss-blue">
                                상상해 보세요. 어느 날 갑자기 뉴스에서 <b>"OO은행이 위험하다!"</b>라는 소식이 터집니다.
                            </p>
                            <p>
                                사람들은 불안해서 돈을 찾으러 은행으로 달려갑니다. 그런데 은행에는 현금이 아주 조금(약 7~10%)밖에 없다고 했죠?
                            </p>
                            <p>
                                앞서 줄 선 몇 명만 돈을 찾아가고, 뒤에 선 사람들은 <b>"돈이 없습니다. 죄송합니다."</b>라는 말을 듣게 됩니다.
                                이것이 바로 은행의 파산, 무시무시한 <b>'뱅크런(Bank Run)'</b>입니다.
                            </p>

                            <div className="my-8 p-6 bg-red-50 rounded-xl border-l-4 border-red-500">
                                <h4 className="font-bold text-red-600 mb-2 flex items-center gap-2">
                                    🚨 5,000만 원까지만! (예금자보호법)
                                </h4>
                                <p className="text-sm text-gray-800 mb-0">
                                    "걱정 마세요! 나라에서 갚아줄게요!"<br />
                                    정부는 이런 혼란을 막기 위해 <b>예금자보호법</b>을 만들었습니다.
                                    하지만 **'원금 + 이자'를 합쳐서 딱 5,000만 원까지만** 돌려줍니다.
                                    그 이상 넘어가는 돈은? 안타깝게도 찾기 정말 어렵습니다.
                                </p>
                            </div>

                            <h3 className="text-2xl font-bold text-gray-900 mt-12 mb-6">
                                그럼 우리는 어떻게 해야 할까요?
                            </h3>
                            <p>
                                1. **계란을 한 바구니에 담지 마세요.** (한 은행에 5,000만 원 이상 넣지 않기)<br />
                                2. 은행이 절대 망하지 않을 거라는 믿음을 버리고, 위기가 왔을 때를 대비한 **'비상금'**은 꼭 안전한 곳에 두세요.
                            </p>

                        </div>

                        {/* 🌊 Deep Dive Accordion */}
                        <section className="mt-12 bg-white border-2 border-gray-100 rounded-3xl overflow-hidden shadow-sm">
                            <details className="group">
                                <summary className="flex justify-between items-center p-6 cursor-pointer bg-gray-50 hover:bg-gray-100 transition-colors">
                                    <h3 className="font-bold text-lg text-gray-800 flex items-center gap-2">
                                        🌊 더 깊이 보기: SVB 사태의 교훈
                                    </h3>
                                    <span className="text-2xl transition-transform group-open:rotate-180">👇</span>
                                </summary>
                                <div className="p-6 md:p-8 bg-white prose prose-blue">
                                    <p>
                                        2023년 미국 실리콘밸리은행(SVB)도 뱅크런으로 36시간 만에 망했습니다.
                                        스마트폰 뱅킹 때문에 이제는 사람들이 은행 앞에 줄을 설 필요도 없이,
                                        <b>'터치 몇 번'으로 뱅크런이 일어나는 시대(디지털 뱅크런)</b>가 되었습니다.
                                        우리는 더 빠르고 민감하게 경제 뉴스를 살펴봐야 합니다.
                                    </p>
                                </div>
                            </details>
                        </section>

                        {/* 🧩 Quiz */}
                        <div className="mt-16 pt-10 border-t-2 border-dashed border-gray-200">
                            <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">🧠 퀴즈: 생존 지식</h3>
                            <div className="bg-notebook p-6 rounded-2xl border border-gray-200">
                                <p className="font-medium text-lg mb-4 text-center">
                                    대한민국 예금자보호법은 은행이 망했을 때 1인당 얼마까지 보호해 줄까요?
                                </p>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <button className="p-4 bg-white rounded-xl border border-gray-200 hover:border-toss-blue hover:bg-blue-50 transition-all font-medium text-left">
                                        ① 전액 다 돌려준다
                                    </button>
                                    <button className="p-4 bg-white rounded-xl border border-gray-200 hover:border-toss-blue hover:bg-blue-50 transition-all font-medium text-left text-toss-blue ring-2 ring-toss-blue ring-opacity-0 hover:ring-opacity-100">
                                        ② 5,000만 원까지 ✅
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Summary Footer */}
                        <footer className="pt-12 border-t border-gray-200 flex flex-col items-center text-center mt-12">
                            <p className="text-sm text-gray-400 font-medium tracking-widest uppercase mb-4">Chapter 3 Completed</p>
                            <h2 className="text-2xl font-bold text-gray-900 mb-8">내 돈을 지키는 법을 배우셨군요.</h2>
                            <Link
                                href="/series/wealth-truth/ch4"
                                className="group relative inline-flex items-center justify-center px-8 py-4 font-bold text-white transition-all duration-200 bg-toss-blue font-pj rounded-full focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-toss-blue hover:bg-blue-600 hover:scale-105"
                            >
                                다음: 돈의 흐름을 쥐고 있는 자들 👉
                            </Link>
                        </footer>

                    </article>
                </section>

            </main>
        </div>
    );
}
