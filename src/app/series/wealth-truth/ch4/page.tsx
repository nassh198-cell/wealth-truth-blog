import Link from "next/link";
import { jsonLdScript } from "@/components/seo/JsonLd"; // Reusing the SEO logic

export const metadata = {
    title: "돈의 수도꼭지를 쥔 사람들 | 챕터 4",
    description: "한국은행이 금리를 올리고 내리는 진짜 이유가 무엇일까요? 귀여운 호랭이와 함께 돈의 흐름을 배워봅시다.",
    openGraph: {
        title: "돈의 수도꼭지를 쥔 사람들 | 부의 진실 Ch.4",
        description: "우리 지갑을 조종하는 '금리'의 비밀. 한국은행 총재가 수도꼭지를 돌리는 순간 무슨 일이?",
        images: ["/images/ch4_interest.png"], // The new tiger image as thumbnail
    },
};

export default function Chapter4Page() {
    return (
        <div className="min-h-screen bg-gray-100 font-sans pb-32">
            {/* Inject SEO JSON-LD */}
            {jsonLdScript(
                "돈의 수도꼭지를 쥔 사람들 (중앙은행과 금리)",
                "한국은행의 금리 정책이 우리 삶에 미치는 영향을 쉽게 설명한 금융 교육 자료.",
                "2024-02-03",
                "https://horangi.money/images/ch4_interest.png"
            )}

            {/* Top Navigation */}
            <nav className="p-4 bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-gray-200">
                <div className="max-w-md mx-auto flex justify-between items-center">
                    <Link href="/" className="text-lg font-bold text-gray-900 tracking-tight font-serif">
                        HORANGI<span className="text-toss-blue">.money</span>
                    </Link>
                    <span className="text-xs font-bold px-2 py-1 bg-gray-900 text-white rounded-full">Ch.4</span>
                </div>
            </nav>

            {/* Main Content: Vertical Card Stack */}
            <main className="max-w-md mx-auto p-4 flex flex-col gap-4">

                {/* 1. Hero Title Card */}
                <section className="relative h-[450px] w-full rounded-[2.5rem] overflow-hidden shadow-2xl bg-gray-900 flex flex-col justify-end p-8 text-white group cursor-pointer transition-transform hover:scale-[1.01] duration-300">
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/30 to-black/90 z-20"></div>
                    {/* Background Image: Using the new tiger image blurred as BG */}
                    <div className="absolute inset-0 z-10 opacity-70">
                        <img src="/images/ch4_interest.png" alt="Background" className="w-full h-full object-cover blur-sm scale-110" />
                    </div>

                    <div className="relative z-30 mb-auto flex gap-2">
                        <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-xs font-bold text-white shadow-sm">
                            🏦 중앙은행
                        </span>
                    </div>

                    <div className="relative z-30">
                        <h2 className="text-sm font-medium text-gray-300 tracking-wider mb-2 uppercase font-serif">Chapter 4</h2>
                        <h1 className="text-4xl font-serif font-bold leading-tight mb-3">
                            돈의 <span className="text-yellow-400 italic">수도꼭지</span>를<br />
                            쥔 사람들
                        </h1>
                        <p className="text-gray-200 text-sm opacity-90 leading-relaxed">
                            "금리를 올린다"는 말의 진짜 의미.<br />
                            작업반장 호랭이가 수도꼭지를 돌리는 이유.
                        </p>
                    </div>
                </section>

                {/* 2. Main Image Card */}
                <section className="bg-white rounded-[2rem] p-2 shadow-sm border border-gray-100 overflow-hidden">
                    <div className="rounded-[1.5rem] overflow-hidden relative aspect-square">
                        <img src="/images/ch4_interest.png" alt="수도꼭지 돌리는 호랭이" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                        <div className="absolute bottom-4 right-4 bg-black/50 backdrop-blur text-white text-xs px-3 py-1 rounded-full">
                            ▲ 한국은행 (작업반장 ver.)
                        </div>
                    </div>
                </section>

                {/* 3. Text Content Card */}
                <section className="bg-white rounded-[2rem] p-8 shadow-sm border border-gray-100">
                    <div className="prose prose-gray leading-7 text-gray-600">
                        <h3 className="text-xl font-bold text-gray-900 mb-4 font-serif">
                            돈줄을 쥐락펴락하는<br />'한국은행'의 비밀
                        </h3>
                        <p>
                            우리나라에는 돈의 양을 조절하는 대장 은행, <b>한국은행</b>이 있습니다.
                            한국은행은 <b>'금리(이자율)'</b>라는 마법의 수도꼭지를 가지고 있죠.
                        </p>

                        <div className="my-6 space-y-3">
                            <div className="bg-blue-50 p-4 rounded-2xl flex gap-3 items-start">
                                <span className="text-2xl">🚰</span>
                                <div>
                                    <strong className="text-blue-700 block text-sm mb-1">수도꼭지를 틀면? (금리 인하)</strong>
                                    <span className="text-xs text-blue-600">이자가 싸져서 사람들이 돈을 펑펑 씁니다. 경기는 좋아지지만 물가가 오릅니다.</span>
                                </div>
                            </div>
                            <div className="bg-red-50 p-4 rounded-2xl flex gap-3 items-start">
                                <span className="text-2xl">🔒</span>
                                <div>
                                    <strong className="text-red-700 block text-sm mb-1">수도꼭지를 잠그면? (금리 인상)</strong>
                                    <span className="text-xs text-red-600">이자가 비싸져서 돈을 갚습니다. 물가는 잡히지만 지갑이 얇아집니다.</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* 4. Support & Author Card (Monetization & E-E-A-T) */}
                <section className="bg-gray-900 rounded-[2rem] p-8 text-white text-center shadow-xl relative overflow-hidden">
                    {/* Decorative Elements */}
                    <div className="absolute top-0 right-0 w-32 h-32 bg-yellow-400 rounded-full blur-[80px] opacity-20"></div>
                    <div className="absolute bottom-0 left-0 w-32 h-32 bg-blue-500 rounded-full blur-[80px] opacity-20"></div>

                    <div className="relative z-10 flex flex-col items-center">
                        <div className="w-16 h-16 bg-gray-700 rounded-full mb-4 overflow-hidden border-2 border-gray-600">
                            {/* Placeholder for Author Avatar */}
                            <div className="w-full h-full flex items-center justify-center text-2xl">🐯</div>
                        </div>
                        <h4 className="text-lg font-bold font-serif mb-1">Did you learn something?</h4>
                        <p className="text-sm text-gray-400 mb-6 max-w-xs mx-auto">
                            호랭이의 금융 이야기가 도움이 되셨다면<br />
                            작은 응원으로 다음 챕터 제작을 도와주세요!
                        </p>

                        <div className="flex gap-3 w-full">
                            <button className="flex-1 py-3 px-4 bg-gray-700 hover:bg-gray-600 rounded-xl text-sm font-bold transition-colors">
                                Share
                            </button>
                            <button className="flex-[2] py-3 px-4 bg-toss-blue hover:bg-blue-600 rounded-xl text-sm font-bold text-white shadow-lg shadow-blue-900/50 transition-all hover:scale-105 flex items-center justify-center gap-2">
                                ☕ 커피 한 잔 후원
                            </button>
                        </div>
                        <p className="text-[10px] text-gray-500 mt-4">
                            * 후원은 콘텐츠 품질 향상에 전액 사용됩니다.
                        </p>
                    </div>
                </section>

                {/* Navigation Buttons */}
                <div className="flex justify-between items-center px-4 pt-4 pb-8">
                    <Link href="/series/wealth-truth/ch3" className="text-sm font-medium text-gray-400 hover:text-gray-900">
                        ← 3장: 뱅크런
                    </Link>
                    <Link href="/series/wealth-truth/ch5" className="text-sm font-bold text-gray-900 hover:text-toss-blue">
                        5장: 인플레이션의 세금 →
                    </Link>
                </div>

            </main>
        </div>
    );
}
