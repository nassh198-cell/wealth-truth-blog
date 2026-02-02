import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-white font-sans text-toss-dark selection:bg-toss-blue/10">
      {/* Magazine Masthead */}
      <header className="px-6 py-10 border-b border-gray-100 bg-white sticky top-0 z-50 backdrop-blur-md bg-white/90">
        <div className="flex justify-between items-baseline max-w-6xl mx-auto">
          <div>
            <h1 className="text-4xl font-black tracking-tighter text-toss-dark">
              HORANGI<span className="text-toss-blue">.</span>
            </h1>
            <p className="text-[10px] uppercase tracking-[0.2em] font-bold text-gray-400 mt-1">
              Curated Insights for Global Minds • ISSUE 01
            </p>
          </div>
          <nav className="hidden md:flex gap-8 text-sm font-bold text-gray-500">
            <Link href="/" className="text-toss-dark border-b-2 border-toss-blue">Home</Link>
            <Link href="/finance" className="hover:text-toss-blue transition-colors">Finance</Link>
            <Link href="/culture/k-food" className="hover:text-toss-blue transition-colors">Culture</Link>
            <Link href="#" className="hover:text-toss-blue transition-colors">Future</Link>
          </nav>
          <div className="flex gap-4 items-center">
            <button className="text-xs font-bold px-4 py-2 bg-toss-dark text-white rounded-full hover:scale-105 transition-transform active:scale-95">Subscribe</button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 pt-12 pb-24">

        {/* 🔥 NEW: Wealth Truth Series (Shorts Style) */}
        <section className="mb-20">
          <div className="flex justify-between items-end mb-8">
            <div>
              <span className="text-red-500 font-extrabold text-[10px] uppercase tracking-widest pl-1">Original Series</span>
              <h2 className="text-3xl md:text-5xl font-black tracking-tighter mt-1">부의 격차, 그 진실을 파헤치다.</h2>
            </div>
            <Link href="/series/wealth-truth/intro" className="text-sm font-bold border-b-2 border-toss-dark pb-1 hover:text-toss-blue hover:border-toss-blue transition-all">전체보기 ➜</Link>
          </div>
          <div className="flex gap-6 overflow-x-auto pb-8 scrollbar-hide -mx-6 px-6">
            {/* Intro Card */}
            <Link href="/series/wealth-truth/intro" className="min-w-[280px] md:min-w-[320px] aspect-[9/16] bg-toss-dark rounded-[40px] p-8 flex flex-col justify-end relative overflow-hidden group shadow-xl">
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent z-10"></div>
              <div className="absolute top-8 left-8 z-20 bg-red-500 text-white text-[8px] font-black px-2 py-0.5 rounded italic">LIVE</div>
              <h3 className="text-2xl font-black text-white z-20 leading-tight mb-2">프롤로그: <br />돈에 이용당하지 마라</h3>
              <p className="text-white/60 text-xs z-20 font-bold uppercase tracking-widest">START HERE ➜</p>
            </Link>
            {/* Chapter 1 Card */}
            <Link href="/series/wealth-truth/ch1-1" className="min-w-[280px] md:min-w-[320px] aspect-[9/16] bg-toss-blue rounded-[40px] p-8 flex flex-col justify-end relative overflow-hidden group shadow-xl">
              <div className="absolute inset-0 bg-gradient-to-t from-toss-dark via-transparent to-transparent z-10"></div>
              <h3 className="text-2xl font-black text-white z-20 leading-tight mb-2">1장: 좋은 돈은 <br />무엇인가</h3>
              <p className="text-white/60 text-xs z-20 font-bold uppercase tracking-widest">VIEW LESSON ➜</p>
            </Link>
            {/* Locked Card Placeholder */}
            {/* Chapter 2 Card (Unlocked) */}
            <Link href="/series/wealth-truth/ch2" className="min-w-[280px] md:min-w-[320px] aspect-[9/16] bg-toss-grey rounded-[40px] p-8 flex flex-col justify-end relative overflow-hidden group shadow-xl">
              <div className="absolute inset-0 bg-gradient-to-t from-gray-900/10 via-transparent to-transparent z-10"></div>
              <h3 className="text-2xl font-black text-toss-dark z-20 leading-tight mb-2">2장: 누가 돈의 <br />주인인가</h3>
              <p className="text-toss-dark/60 text-xs z-20 font-bold uppercase tracking-widest">VIEW LESSON ➜</p>
            </Link>

            {/* Chapter 3 Card (NEW) */}
            <Link href="/series/wealth-truth/ch3" className="min-w-[280px] md:min-w-[320px] aspect-[9/16] bg-red-100 rounded-[40px] p-8 flex flex-col justify-end relative overflow-hidden group shadow-xl">
              <div className="absolute inset-0 bg-gradient-to-t from-red-900/20 via-transparent to-transparent z-10"></div>
              <span className="absolute top-8 left-8 z-20 bg-red-500 text-white text-[10px] font-black px-2 py-1 rounded">HOT</span>
              <h3 className="text-2xl font-black text-red-900 z-20 leading-tight mb-2">3장: 은행이 <br />망한다면?</h3>
              <p className="text-red-900/60 text-xs z-20 font-bold uppercase tracking-widest">VIEW LESSON ➜</p>
            </Link>

            {/* Chapter 4 Card (NEW) */}
            <Link href="/series/wealth-truth/ch4" className="min-w-[280px] md:min-w-[320px] aspect-[9/16] bg-indigo-600 rounded-[40px] p-8 flex flex-col justify-end relative overflow-hidden group shadow-xl">
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent z-10"></div>
              <h3 className="text-2xl font-black text-white z-20 leading-tight mb-2">4장: 돈의 <br />수도꼭지</h3>
              <p className="text-white/60 text-xs z-20 font-bold uppercase tracking-widest">VIEW LESSON ➜</p>
            </Link>
          </div>
        </section>

        {/* Featured Cover Story */}
        <Link href="/finance/dca-investing">
          <section className="relative group cursor-pointer overflow-hidden rounded-[40px] mb-16 shadow-2xl transition-all duration-500 hover:shadow-toss-blue/20">
            <div className="aspect-[21/9] w-full bg-toss-dark relative overflow-hidden">
              {/* Editorial Hero Background */}
              <div className="absolute inset-0 bg-gradient-to-r from-toss-dark via-toss-dark/40 to-transparent z-10"></div>
              <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1611974717482-753bc2999508?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center group-hover:scale-105 transition-transform duration-700"></div>
            </div>

            <div className="absolute inset-y-0 left-0 p-8 md:p-16 z-20 flex flex-col justify-center max-w-2xl">
              <span className="inline-block px-3 py-1 bg-toss-blue text-white rounded-full text-[10px] font-black uppercase tracking-widest mb-6">
                Cover Story • Finance
              </span>
              <h2 className="text-4xl md:text-6xl font-black text-white leading-[1.1] mb-6 tracking-tight">
                The Art of <span className="text-toss-blue underline decoration-4 underline-offset-8">DCA</span> Investing.
              </h2>
              <p className="text-white/70 text-lg md:text-xl font-medium leading-relaxed mb-8 break-keep">
                주식 초보가 절대 망하지 않는 유일한 방법, <br className="hidden md:block" /> 월가의 거물들이 입을 모아 말하는 정액 분할 매수법의 마법.
              </p>
              <div className="flex items-center gap-4 text-white font-bold group">
                <span className="text-sm border-b-2 border-white/30 group-hover:border-toss-blue transition-colors">READ THE FULL REPORT</span>
                <span className="group-hover:translate-x-2 transition-transform duration-300">➜</span>
              </div>
            </div>
          </section>
        </Link>

        {/* Editorial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">

          {/* Main Column (2/3) */}
          <div className="md:col-span-2 space-y-16">
            <div className="flex items-center justify-between border-b-2 border-toss-dark pb-4">
              <h3 className="text-2xl font-black">LATEST STORIES</h3>
              <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Page 02</span>
            </div>

            <div className="grid grid-cols-1 gap-12">
              {/* Story 1 */}
              <Link href="/culture/k-food" className="group cursor-pointer block">
                <article>
                  <div className="flex flex-col md:flex-row gap-8">
                    <div className="w-full md:w-1/3 aspect-square bg-toss-grey rounded-3xl overflow-hidden relative">
                      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1547592166-23ac45744acd?q=80&w=2071&auto=format&fit=crop')] bg-cover bg-center group-hover:scale-110 transition-transform duration-500"></div>
                    </div>
                    <div className="flex-1 flex flex-col justify-center">
                      <span className="text-toss-terra font-black text-[10px] uppercase tracking-widest mb-2">K-Culture • Gastronomy</span>
                      <h4 className="text-2xl font-bold mb-3 group-hover:text-toss-blue transition-colors leading-tight">
                        외국인 친구가 오면 무조건 해줘야 할 1순위 K-요리
                      </h4>
                      <p className="text-gray-500 text-sm leading-relaxed mb-4">
                        The perfect recipe to impress your international friends. Success probability 100%.
                      </p>
                      <div className="flex items-center gap-2 text-xs font-bold text-toss-dark">
                        <span>BY HORANGI</span>
                        <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
                        <span>5 MIN READ</span>
                      </div>
                    </div>
                  </div>
                </article>
              </Link>

              {/* Story 2 */}
              <article className="group cursor-pointer">
                <div className="flex flex-col md:flex-row-reverse gap-8">
                  <div className="w-full md:w-1/3 aspect-square bg-toss-grey rounded-3xl overflow-hidden relative">
                    <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=2132&auto=format&fit=crop')] bg-cover bg-center group-hover:scale-110 transition-transform duration-500"></div>
                  </div>
                  <div className="flex-1 flex flex-col justify-center">
                    <span className="text-toss-green font-black text-[10px] uppercase tracking-widest mb-2">Future • Education</span>
                    <h4 className="text-2xl font-bold mb-3 group-hover:text-toss-blue transition-colors leading-tight">
                      2030년, AI가 바꿀 우리 아이들의 새로운 교실
                    </h4>
                    <p className="text-gray-500 text-sm leading-relaxed mb-4">
                      How Artificial Intelligence will reshape the future of learning by 2030.
                    </p>
                    <div className="flex items-center gap-2 text-xs font-bold text-toss-dark">
                      <span>BY HORANGI</span>
                      <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
                      <span>8 MIN READ</span>
                    </div>
                  </div>
                </div>
              </article>
            </div>
          </div>

          {/* Sidebar (1/3) */}
          <aside className="space-y-12">
            <div className="bg-toss-grey p-8 rounded-[32px]">
              <h3 className="text-xs font-black uppercase tracking-widest mb-6">Trending Now</h3>
              <ul className="space-y-6">
                {[1, 2, 3].map((i) => (
                  <li key={i} className="flex gap-4 group cursor-pointer">
                    <span className="text-3xl font-black text-gray-200 group-hover:text-toss-blue transition-colors">0{i}</span>
                    <p className="text-sm font-bold leading-tight pt-1">
                      {i === 1 && "The Rise of Digital Nomads in Seoul"}
                      {i === 2 && "Why K-Beauty is Dominating Paris"}
                      {i === 3 && "Future of Sustainable Finance"}
                    </p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-2 border-toss-dark p-8 rounded-[32px] text-center">
              <span className="text-2xl mb-4 block">🐯</span>
              <h4 className="font-black text-lg mb-2">Editor's Choice</h4>
              <p className="text-sm text-gray-500 mb-6">Join our newsletter to get premium insights. No spam, only value.</p>
              <input type="email" placeholder="Email Address" className="w-full px-4 py-3 bg-white border border-gray-200 rounded-full text-sm mb-3 focus:outline-none focus:border-toss-blue transition-colors" />
              <button className="w-full py-3 bg-toss-dark text-white rounded-full font-bold text-xs uppercase tracking-widest hover:bg-black transition-colors">Join Now</button>
            </div>
          </aside>

        </div>
      </main>

      {/* Global Floating Button */}
      <div className="fixed bottom-10 right-10 z-50">
        <button className="group flex items-center gap-3 px-6 py-4 bg-toss-blue text-white rounded-full shadow-2xl hover:scale-105 active:scale-95 transition-all duration-300 font-black">
          <span className="text-xl">A/가</span>
          <span className="max-w-0 overflow-hidden group-hover:max-w-[100px] transition-all duration-500 whitespace-nowrap uppercase text-[10px] tracking-widest">Translate</span>
        </button>
      </div>
    </div>
  );
}
