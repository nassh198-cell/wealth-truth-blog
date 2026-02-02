import Link from "next/link";

export default function IntroPage() {
    return (
        <div className="min-h-screen bg-toss-dark text-white font-sans overflow-x-hidden">
            {/* Full Screen Scroll Perspective */}
            <main className="snap-y snap-mandatory h-screen overflow-y-scroll scrollbar-hide">

                {/* Scene 1: The Hook */}
                <section className="snap-start h-screen w-full flex flex-col items-center justify-center p-8 relative">
                    <span className="text-toss-blue font-black text-sm uppercase tracking-[0.3em] mb-4 animate-bounce">Scroll Down</span>
                    <h1 className="text-5xl md:text-7xl font-black text-center leading-tight mb-8">
                        더 이상 돈에<br />
                        <span className="text-red-500">이용당하지 말라</span>
                    </h1>
                    <p className="text-xl text-gray-400 text-center max-w-md">
                        우리가 밤새워 공부하고 일해도<br />
                        왜 부는 소수에게만 쏠릴까?
                    </p>
                    <div className="absolute bottom-10 left-1/2 -translate-x-1/2 opacity-20 text-[10rem] font-black -z-10 select-none">TRUTH</div>
                </section>

                {/* Scene 2: The Rigged System */}
                <section className="snap-start h-screen w-full bg-white text-toss-dark flex flex-col items-center justify-center p-8">
                    <div className="max-w-md space-y-8">
                        <div className="text-6xl">💸</div>
                        <h2 className="text-4xl font-black leading-tight">
                            열심히만 하면<br />부자가 된다는 거짓말
                        </h2>
                        <p className="text-lg text-gray-500 leading-relaxed">
                            물가는 오르고, 내 통장 잔고의 가치는 매일 녹아내립니다. <br />
                            <strong>이건 네 잘못이 아니야.</strong> <br />
                            시스템이 처음부터 그렇게 설계되었거든.
                        </p>
                    </div>
                </section>

                {/* Scene 3: The Secret (Book Link) */}
                <section className="snap-start h-screen w-full bg-toss-blue text-white flex flex-col items-center justify-center p-8 text-center">
                    <div className="max-w-lg">
                        <h2 className="text-3xl md:text-5xl font-black mb-12 leading-tight">
                            "왜 그들만 부자가 되는가"<br />
                            그 판도라의 상자를 엽니다.
                        </h2>
                        <div className="bg-white/10 backdrop-blur-xl p-8 rounded-[40px] border border-white/20 mb-12 shadow-2xl">
                            <p className="text-xl font-bold mb-6">
                                이 시리즈를 통해 너희는 <br className="hidden md:block" />
                                돈의 주인이 되는 법을 배우게 될 거야.
                            </p>
                            <Link href="https://link.coupang.com/a/example" className="inline-block px-8 py-4 bg-white text-toss-blue rounded-full font-black text-lg hover:scale-110 active:scale-95 transition-all shadow-xl shadow-blue-900/40">
                                전체 로드맵 확인하기
                            </Link>
                        </div>
                    </div>
                </section>

                {/* Scene 4: To be continued */}
                <section className="snap-start h-screen w-full bg-toss-dark text-white flex flex-col items-center justify-center p-8">
                    <div className="text-center space-y-6">
                        <span className="text-toss-blue font-bold text-xs uppercase tracking-widest">Chapter 01</span>
                        <h3 className="text-4xl font-black">1장. 좋은 돈은 무엇인가</h3>
                        <p className="text-gray-400">돈의 시작과 '진짜 가치'를 찾아가는 여정</p>
                        <Link href="/series/wealth-truth/ch1-1" className="inline-block mt-8 text-2xl font-bold border-b-4 border-toss-blue pb-2 hover:text-toss-blue transition-colors">
                            첫 번째 수업 시작하기 ➜
                        </Link>
                    </div>
                </section>
            </main>

            {/* Floating Navigation */}
            <div className="fixed top-6 left-6 z-50">
                <Link href="/" className="text-white font-black text-xl tracking-tighter hover:text-toss-blue transition-colors">
                    HORANGI<span className="text-toss-blue">.</span>
                </Link>
            </div>
        </div>
    );
}
