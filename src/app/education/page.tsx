
import Link from "next/link";

export default function EducationPage() {
    return (
        <div className="min-h-screen bg-slate-50 font-sans text-toss-dark selection:bg-indigo-500/10">
            {/* Magazine Masthead - Consistent Header */}
            <header className="px-6 py-10 border-b border-gray-200 bg-white sticky top-0 z-50 backdrop-blur-md bg-white/90">
                <div className="flex justify-between items-baseline max-w-6xl mx-auto">
                    <div>
                        <h1 className="text-4xl font-black tracking-tighter text-toss-dark">
                            HORANGI<span className="text-indigo-600">.</span>
                        </h1>
                        <p className="text-[10px] uppercase tracking-[0.2em] font-bold text-gray-400 mt-1">
                            Curated Insights for Global Minds • EDUCATION
                        </p>
                    </div>
                    <nav className="hidden md:flex gap-8 text-sm font-bold text-gray-500">
                        <Link href="/" className="hover:text-toss-blue transition-colors">Home</Link>
                        <Link href="/finance" className="hover:text-toss-blue transition-colors">Finance</Link>
                        <Link href="/culture/k-food" className="hover:text-toss-blue transition-colors">Culture</Link>
                        <Link href="/education" className="text-indigo-600 border-b-2 border-indigo-600 transition-colors">Education</Link>
                    </nav>
                    <div className="flex gap-4 items-center">
                        <button className="text-xs font-bold px-4 py-2 bg-toss-dark text-white rounded-full hover:scale-105 transition-transform active:scale-95">Subscribe</button>
                    </div>
                </div>
            </header>

            <main className="max-w-6xl mx-auto px-6 pt-12 pb-24">

                {/* Intro Section */}
                <section className="mb-20 text-center max-w-3xl mx-auto">
                    <span className="text-indigo-600 font-extrabold text-xs uppercase tracking-[0.2em] mb-4 block">Future Innovators Library</span>
                    <h2 className="text-4xl md:text-6xl font-black tracking-tight leading-tight mb-6">
                        특성화고의 미래,<br />기술로 디자인하다.
                    </h2>
                    <p className="text-gray-600 text-lg md:text-xl font-medium leading-relaxed">
                        AI, 메타버스, 그리고 스타트업.<br />
                        우리가 함께 만든 프로젝트들이 어떻게 새로운 교육의 가능성을 열었는지 기록합니다.
                    </p>
                </section>

                {/* Featured Project */}
                <section className="mb-24">
                    <div className="relative group cursor-pointer overflow-hidden rounded-[40px] shadow-2xl transition-all duration-500 hover:shadow-indigo-500/20">
                        <div className="aspect-[21/9] w-full bg-slate-900 relative overflow-hidden">
                            <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/60 to-transparent z-10"></div>
                            {/* Abstract code background */}
                            <div className="absolute inset-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center group-hover:scale-105 transition-transform duration-700"></div>
                        </div>

                        <div className="absolute inset-y-0 left-0 p-8 md:p-16 z-20 flex flex-col justify-center max-w-2xl">
                            <span className="inline-block px-3 py-1 bg-indigo-600 text-white rounded-full text-[10px] font-black uppercase tracking-widest mb-6">
                                Featured Case Study
                            </span>
                            <h3 className="text-3xl md:text-5xl font-black text-white leading-[1.1] mb-6 tracking-tight">
                                Building an AI Chatbot:<br />From Scratch.
                            </h3>
                            <p className="text-white/70 text-lg font-medium leading-relaxed mb-8 break-keep">
                                코딩을 몰라도 괜찮습니다. 우리가 만든 '꼬꼬무 챗봇'이 어떻게 작동하는지,
                                그 이면에 숨겨진 프롬프트 엔지니어링과 API의 비밀을 공개합니다.
                            </p>
                            <div className="flex items-center gap-4 text-white font-bold group">
                                <span className="text-sm border-b-2 border-white/30 group-hover:border-indigo-400 transition-colors">READ CASE STUDY</span>
                                <span className="group-hover:translate-x-2 transition-transform duration-300">➜</span>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Project Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

                    {/* Card 1: Metaverse Game */}
                    <Link href="#" className="group">
                        <article className="h-full bg-white rounded-[32px] overflow-hidden hover:shadow-xl transition-all duration-300 border border-gray-100 flex flex-col">
                            <div className="aspect-[4/3] bg-purple-100 relative overflow-hidden">
                                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1614726365723-49fbba92cbe0?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center group-hover:scale-110 transition-transform duration-500"></div>
                                <div className="absolute top-6 left-6 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest text-purple-600">Metaverse</div>
                            </div>
                            <div className="p-8 flex-1 flex flex-col">
                                <h4 className="text-2xl font-bold mb-3 group-hover:text-purple-600 transition-colors">메타버스의 숨결: <br />게임 로직의 비밀</h4>
                                <p className="text-gray-500 text-sm leading-relaxed mb-6 flex-1">
                                    ZEP 플랫폼 위에서 작동하는 복잡한 게임 규칙들. 자바스크립트로 어떻게 가상 공간을 통제했는지 알아봅니다.
                                </p>
                                <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Coding • Logic</span>
                            </div>
                        </article>
                    </Link>

                    {/* Card 2: Startup Simulation */}
                    <Link href="#" className="group">
                        <article className="h-full bg-white rounded-[32px] overflow-hidden hover:shadow-xl transition-all duration-300 border border-gray-100 flex flex-col">
                            <div className="aspect-[4/3] bg-blue-100 relative overflow-hidden">
                                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=2664&auto=format&fit=crop')] bg-cover bg-center group-hover:scale-110 transition-transform duration-500"></div>
                                <div className="absolute top-6 left-6 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest text-blue-600">Simulation</div>
                            </div>
                            <div className="p-8 flex-1 flex flex-col">
                                <h4 className="text-2xl font-bold mb-3 group-hover:text-blue-600 transition-colors">스타트업 창업: <br />알고리즘으로 배우다</h4>
                                <p className="text-gray-500 text-sm leading-relaxed mb-6 flex-1">
                                    투자 유치부터 엑시트까지. 복잡한 경제 시스템을 게임 알고리즘으로 단순화하여 구현한 과정.
                                </p>
                                <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Business • Algo</span>
                            </div>
                        </article>
                    </Link>

                    {/* Card 3: Digital Literacy */}
                    <Link href="#" className="group">
                        <article className="h-full bg-white rounded-[32px] overflow-hidden hover:shadow-xl transition-all duration-300 border border-gray-100 flex flex-col">
                            <div className="aspect-[4/3] bg-emerald-100 relative overflow-hidden">
                                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1531297461136-82lwDe404423?q=80&w=2074&auto=format&fit=crop')] bg-cover bg-center group-hover:scale-110 transition-transform duration-500"></div>
                                <div className="absolute top-6 left-6 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest text-emerald-600">Future Skill</div>
                            </div>
                            <div className="p-8 flex-1 flex flex-col">
                                <h4 className="text-2xl font-bold mb-3 group-hover:text-emerald-600 transition-colors">Digital Literacy: <br />Kingmaker Project</h4>
                                <p className="text-gray-500 text-sm leading-relaxed mb-6 flex-1">
                                    가짜 뉴스와 알고리즘의 편향성. 우리가 만든 '킹메이커' 프로젝트가 어떻게 미디어 리터러시를 가르치는지 소개합니다.
                                </p>
                                <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Social • Impact</span>
                            </div>
                        </article>
                    </Link>

                </div>
            </main>
        </div>
    );
}
