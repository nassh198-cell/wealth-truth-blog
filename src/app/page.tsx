"use client";

import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50">

      {/* 상단 메뉴바 */}
      <header className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-5xl">
        <div className="bg-white/70 backdrop-blur-2xl rounded-3xl shadow-2xl shadow-purple-500/10 border border-white/20 px-8 py-4">
          <div className="flex items-center justify-between">
            {/* 로고 */}
            <Link href="/" className="group flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center transform transition-transform group-hover:scale-110 group-hover:rotate-6">
                <span className="text-white font-black text-xl">호</span>
              </div>
              <div>
                <h1 className="text-2xl font-black bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-pink-600">
                  호랭이
                </h1>
                <p className="text-[9px] text-gray-400 font-bold -mt-1">돈·꿈·삶을 말하는 블로그</p>
              </div>
            </Link>

            {/* 메뉴 */}
            <nav className="hidden md:flex items-center gap-8 text-sm font-bold">
              <Link href="/" className="text-purple-600 relative after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-gradient-to-r after:from-purple-500 after:to-pink-500">
                홈
              </Link>
              <Link href="/finance" className="text-gray-600 hover:text-purple-600 transition-colors">
                돈 이야기
              </Link>
              <Link href="/education" className="text-gray-600 hover:text-purple-600 transition-colors">
                진로·창업
              </Link>
              <Link href="/culture/k-food" className="text-gray-600 hover:text-purple-600 transition-colors">
                문화·생활
              </Link>
            </nav>

            {/* 번역 버튼 */}
            <button className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 text-white text-xs font-bold hover:shadow-lg hover:shadow-purple-500/50 transition-all hover:scale-105">
              <span className="flex items-center gap-2">
                <span>🌐</span>
                <span>번역</span>
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* 메인 콘텐츠 */}
      <main className="pt-32 pb-20 px-6">
        <div className="max-w-6xl mx-auto">

          {/* 인기 시리즈 */}
          <section className="mb-20">
            <div className="flex items-center gap-3 mb-6">
              <span className="px-4 py-1.5 rounded-full bg-gradient-to-r from-red-500 to-orange-500 text-white text-xs font-black">
                🔥 지금 뜨는 글
              </span>
              <Link href="/series/wealth-truth/intro" className="text-sm font-bold text-gray-500 hover:text-purple-600 transition-colors flex items-center gap-1">
                전체보기 →
              </Link>
            </div>

            {/* 카드 모음 */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* 메인 카드 */}
              <Link href="/series/wealth-truth/intro" className="lg:col-span-2 group relative aspect-[2/1] lg:aspect-[16/9] rounded-[2rem] overflow-hidden shadow-2xl">
                <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-purple-900 to-pink-900">
                  <div className="absolute inset-0 opacity-30 bg-[url('https://images.unsplash.com/photo-1579532537598-459ecdaf39cc?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center group-hover:scale-105 transition-transform duration-700"></div>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>

                <div className="absolute bottom-0 left-0 p-8 md:p-10 w-full">
                  <span className="inline-block px-3 py-1 rounded-full bg-gradient-to-r from-yellow-400 to-orange-400 text-black text-xs font-black mb-3">
                    💰 돈의 비밀
                  </span>
                  <h2 className="text-3xl md:text-5xl font-black text-white leading-tight mb-3 group-hover:text-yellow-300 transition-colors">
                    왜 부자는 더 부자가 되고,<br />가난은 대물림될까?
                  </h2>
                  <p className="text-white/70 text-sm md:text-base mb-4 line-clamp-2">
                    아무도 안 알려주는 돈의 진짜 구조. 이걸 모르면 평생 월급만 받는다.
                  </p>
                  <div className="flex items-center gap-2 text-white/60 text-xs font-bold">
                    <span>읽으러 가기</span>
                    <span className="group-hover:translate-x-1 transition-transform">→</span>
                  </div>
                </div>
              </Link>

              {/* 오른쪽 작은 카드들 */}
              <div className="flex flex-col gap-6">
                <Link href="/series/wealth-truth/ch3" className="group relative aspect-[4/3] rounded-2xl overflow-hidden shadow-xl">
                  <div className="absolute inset-0 bg-gradient-to-br from-red-500 to-pink-500">
                    <div className="absolute inset-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1559526324-4b87b5e36e44?q=80&w=2071&auto=format&fit=crop')] bg-cover bg-center group-hover:scale-110 transition-transform duration-500"></div>
                  </div>
                  <div className="absolute inset-0 p-6 flex flex-col justify-end bg-gradient-to-t from-black/60 to-transparent">
                    <h3 className="text-xl font-black text-white mb-2 group-hover:text-yellow-300 transition-colors">
                      은행이 갑자기<br />사라진다면?
                    </h3>
                    <span className="text-white/60 text-xs font-bold">읽어보기 →</span>
                  </div>
                </Link>

                <Link href="/finance/dca-investing" className="group relative aspect-[4/3] rounded-2xl overflow-hidden shadow-xl">
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-cyan-500">
                    <div className="absolute inset-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1611974717482-753bc2999508?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center group-hover:scale-110 transition-transform duration-500"></div>
                  </div>
                  <div className="absolute inset-0 p-6 flex flex-col justify-end bg-gradient-to-t from-black/60 to-transparent">
                    <h3 className="text-xl font-black text-white mb-2 group-hover:text-yellow-300 transition-colors">
                      매달 조금씩 모으면<br />진짜 부자 될까?
                    </h3>
                    <span className="text-white/60 text-xs font-bold">읽어보기 →</span>
                  </div>
                </Link>
              </div>
            </div>
          </section>

          {/* 최신 글 */}
          <section className="mb-20">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-2xl md:text-3xl font-black bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-slate-600">
                새로 올라온 글
              </h3>
              <span className="text-sm font-bold text-gray-400">총 5개 글</span>
            </div>

            {/* 글 카드 */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

              {/* 카드 1: 창업 */}
              <Link href="/education" className="group">
                <article className="bg-white/80 backdrop-blur-sm rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all border border-white/20 h-full flex flex-col">
                  <div className="aspect-[16/10] bg-gradient-to-br from-indigo-100 to-purple-100 relative overflow-hidden">
                    <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center group-hover:scale-110 transition-transform duration-500"></div>
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 rounded-full bg-indigo-600 text-white text-xs font-black">
                        🚀 진로·창업
                      </span>
                    </div>
                  </div>
                  <div className="p-6 flex-1 flex flex-col">
                    <h4 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-indigo-600 transition-colors leading-tight">
                      코딩 몰라도 사장님 될 수 있다고?
                    </h4>
                    <p className="text-gray-600 text-sm leading-relaxed mb-4 flex-1 line-clamp-2">
                      요즘은 아이디어만 있으면 된다. 특성화고 학생이 바로 써먹을 수 있는 창업 꿀팁 모음.
                    </p>
                    <div className="flex items-center gap-3 text-xs text-gray-400 font-bold">
                      <span>호랭이</span>
                      <span>·</span>
                      <span className="px-2 py-0.5 rounded bg-red-100 text-red-600">방금 올림</span>
                    </div>
                  </div>
                </article>
              </Link>

              {/* 카드 2: 한식 */}
              <Link href="/culture/k-food" className="group">
                <article className="bg-white/80 backdrop-blur-sm rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all border border-white/20 h-full flex flex-col">
                  <div className="aspect-[16/10] bg-gradient-to-br from-orange-100 to-red-100 relative overflow-hidden">
                    <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1547592166-23ac45744acd?q=80&w=2071&auto=format&fit=crop')] bg-cover bg-center group-hover:scale-110 transition-transform duration-500"></div>
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 rounded-full bg-orange-600 text-white text-xs font-black">
                        🍜 문화·생활
                      </span>
                    </div>
                  </div>
                  <div className="p-6 flex-1 flex flex-col">
                    <h4 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-orange-600 transition-colors leading-tight">
                      외국 친구한테 해주면 100% 반하는 한식
                    </h4>
                    <p className="text-gray-600 text-sm leading-relaxed mb-4 flex-1 line-clamp-2">
                      불고기? 비빔밥? 다 틀렸다. 진짜 외국인이 미쳐하는 음식은 따로 있다.
                    </p>
                    <div className="flex items-center gap-3 text-xs text-gray-400 font-bold">
                      <span>호랭이</span>
                      <span>·</span>
                      <span>3분이면 다 읽음</span>
                    </div>
                  </div>
                </article>
              </Link>

              {/* 카드 3: 돈 이야기 */}
              <Link href="/series/wealth-truth/ch2" className="group">
                <article className="bg-white/80 backdrop-blur-sm rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all border border-white/20 h-full flex flex-col">
                  <div className="aspect-[16/10] bg-gradient-to-br from-yellow-100 to-amber-100 relative overflow-hidden">
                    <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?q=80&w=2071&auto=format&fit=crop')] bg-cover bg-center group-hover:scale-110 transition-transform duration-500"></div>
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 rounded-full bg-yellow-600 text-white text-xs font-black">
                        💰 돈 이야기
                      </span>
                    </div>
                  </div>
                  <div className="p-6 flex-1 flex flex-col">
                    <h4 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-yellow-600 transition-colors leading-tight">
                      월급만 받으면 왜 가난해질까?
                    </h4>
                    <p className="text-gray-600 text-sm leading-relaxed mb-4 flex-1 line-clamp-2">
                      돈을 쓰기만 하면 영원히 돈의 노예다. 부자들은 돈이 알아서 일하게 만든다.
                    </p>
                    <div className="flex items-center gap-3 text-xs text-gray-400 font-bold">
                      <span>호랭이</span>
                      <span>·</span>
                      <span>5분이면 다 읽음</span>
                    </div>
                  </div>
                </article>
              </Link>

            </div>

            {/* 더보기 */}
            <div className="text-center mt-12">
              <button className="px-8 py-4 rounded-2xl border-2 border-gray-200 text-sm font-bold text-gray-600 hover:border-purple-500 hover:text-purple-600 hover:shadow-lg transition-all">
                글 더 보기
              </button>
            </div>
          </section>

          {/* 구독 안내 */}
          <section className="relative rounded-3xl overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-purple-600 via-pink-500 to-orange-500"></div>
            <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_1px_1px,_white_1px,_transparent_1px)] bg-[length:40px_40px]"></div>

            <div className="relative p-12 md:p-16 text-center">
              <h3 className="text-3xl md:text-4xl font-black text-white mb-4">
                매주 재밌는 글을<br />보내드려요 💌
              </h3>
              <p className="text-white/80 text-sm md:text-base mb-8 max-w-md mx-auto">
                이메일 넣으면 새 글 나올 때마다 알려드림. 광고 같은 거 절대 안 보냄.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                <input
                  type="email"
                  placeholder="이메일 주소 입력"
                  className="flex-1 px-6 py-4 rounded-2xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-white/50"
                />
                <button className="px-8 py-4 rounded-2xl bg-white text-purple-600 font-black text-sm hover:bg-gray-50 transition-colors whitespace-nowrap">
                  구독하기
                </button>
              </div>
            </div>
          </section>

        </div>
      </main>

      {/* 맨 위로 가기 버튼 */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fixed bottom-8 right-8 w-14 h-14 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-500 text-white shadow-2xl shadow-purple-500/50 flex items-center justify-center hover:scale-110 transition-transform z-50"
      >
        <span className="text-2xl">↑</span>
      </button>

    </div>
  );
}
