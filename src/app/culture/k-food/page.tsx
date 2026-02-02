"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function KFoodPage() {
    return (
        <div className="min-h-screen bg-stone-50 font-sans text-stone-800 pb-32">
            {/* Navigation (Floating) */}
            <nav className="fixed top-0 w-full z-50 bg-stone-50/80 backdrop-blur-md border-b border-stone-200 px-6 py-4 flex justify-between items-center transition-all">
                <Link href="/" className="text-xl font-black tracking-tighter hover:text-orange-600 transition-colors">
                    HORANGI<span className="text-orange-500">.</span>
                </Link>
                <div className="flex gap-4">
                    <button className="text-xs font-bold uppercase tracking-widest hover:text-orange-600 transition-colors">Share</button>
                    <button className="text-xs font-bold uppercase tracking-widest hover:text-orange-600 transition-colors">Save</button>
                </div>
            </nav>

            {/* Hero Section */}
            <header className="relative w-full h-[80vh] overflow-hidden">
                <div className="absolute inset-0 bg-black/30 z-10"></div>
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1583225217466-2679dc67098e?q=80&w=2670&auto=format&fit=crop')] bg-cover bg-center parallax"></div>
                
                <div className="absolute bottom-0 left-0 w-full p-8 md:p-20 z-20 text-white">
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <span className="inline-block px-3 py-1 border border-white/50 rounded-full text-[10px] font-black uppercase tracking-[0.2em] mb-6 backdrop-blur-sm">
                            Gastronomy • Seoul
                        </span>
                        <h1 className="text-5xl md:text-8xl font-black leading-[0.9] tracking-tighter mb-8">
                            The Soul <br />
                            <span className="text-orange-500">Healer.</span>
                        </h1>
                        <p className="max-w-xl text-lg md:text-xl text-white/80 font-medium leading-relaxed">
                            외국인 친구가 "한국의 맛이 뭐야?"라고 묻는다면, <br />
                            비빔밥 대신 이것을 대접하세요. <br />
                            가장 뜨겁고, 가장 한국적인 위로의 맛.
                        </p>
                    </motion.div>
                </div>
            </header>

            <main className="max-w-4xl mx-auto px-6 -mt-20 relative z-30">
                {/* Intro Card */}
                <div className="bg-white p-10 md:p-16 rounded-[40px] shadow-2xl mb-20">
                    <div className="flex flex-col md:flex-row gap-12 items-center">
                        <div className="flex-1 space-y-6">
                            <h2 className="text-3xl font-black text-stone-900">
                                김치찌개 <span className="text-gray-300 font-light text-xl block mt-2">(Kimchi-jjigae)</span>
                            </h2>
                            <p className="text-stone-600 leading-relaxed text-lg">
                                불고기는 달콤하고, 비빔밥은 예쁘지만, <strong>김치찌개</strong>는 한국인의 영혼입니다. 
                                푹 익은 김치가 돼지고기 기름과 만나 끓어오르는 그 순간, 
                                국경을 넘어 누구나 '집밥'의 온기를 느끼게 됩니다.
                            </p>
                            <div className="flex gap-4 pt-4">
                                <span className="px-4 py-2 bg-stone-100 rounded-full text-xs font-bold text-stone-500">🌶️ Spicy Level: Medium</span>
                                <span className="px-4 py-2 bg-stone-100 rounded-full text-xs font-bold text-stone-500">⏱️ Time: 30min</span>
                            </div>
                        </div>
                        <div className="w-full md:w-1/3 aspect-[3/4] bg-stone-200 rounded-2xl overflow-hidden relative rotate-3 hover:rotate-0 transition-transform duration-500">
                             <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1547592166-23ac45744acd?q=80&w=2071&auto=format&fit=crop')] bg-cover bg-center"></div>
                             <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded text-[10px] font-black">FIG 01.</div>
                        </div>
                    </div>
                </div>

                {/* Story Section */}
                <article className="prose prose-lg prose-stone mx-auto mb-24">
                    <h3 className="font-bold text-2xl mb-6">Why This Dish?</h3>
                    <p>
                        외국인 친구들에게 김치찌개를 대접했을 때, 그들의 반응은 항상 놀랍습니다. 
                        처음엔 붉은 색깔에 겁을 먹지만, 한 입 먹는 순간 <strong>"It's like urgency care for my soul"</strong>이라고 말하곤 했죠.
                        <br /><br />
                        치즈나 버터를 넣지 않아도 느껴지는 깊은 풍미(Umami), 그것이 바로 발효의 힘입니다.
                    </p>

                    <blockquote className="border-l-4 border-orange-500 pl-6 italic my-12 text-2xl font-serif text-stone-500">
                        "Korean food isn't just about nutrition. It's about feeling."
                    </blockquote>

                    {/* Interactive Ingredient Checklist */}
                    <div className="bg-stone-100 p-8 rounded-3xl not-prose my-12">
                        <h4 className="font-black text-xl mb-6 uppercase tracking-widest">Secret Ingredients</h4>
                        <ul className="space-y-4">
                            {[
                                "잘 익은 신김치 (Well-fermented Kimchi)",
                                "돼지고기 목살 (Pork Neck)",
                                "두부 (Tofu)",
                                "대파 & 청양고추 (Green Onion & Chili)",
                                "비법: 쌀뜰물 (Rice Water) ✨"
                            ].map((item, idx) => (
                                <li key={idx} className="flex items-center gap-4 p-3 bg-white rounded-xl shadow-sm hover:scale-[1.02] transition-transform cursor-pointer group">
                                    <span className="w-6 h-6 rounded-full border-2 border-stone-200 flex items-center justify-center text-[10px] group-hover:bg-orange-500 group-hover:border-orange-500 group-hover:text-white transition-colors">✓</span>
                                    <span className="font-bold text-stone-700">{item}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </article>

                {/* Next Read */}
                <div className="border-t border-stone-200 pt-16">
                    <p className="text-xs font-black text-stone-400 uppercase tracking-widest mb-8 text-center">Next Story</p>
                    <Link href="#" className="group block">
                        <div className="relative h-[400px] rounded-[40px] overflow-hidden">
                            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1552590635-27c2c2128abf?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center group-hover:scale-105 transition-transform duration-700"></div>
                            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors"></div>
                            <div className="absolute inset-0 flex flex-col items-center justify-center text-white text-center p-8">
                                <h3 className="text-4xl md:text-6xl font-black mb-4">The Art of Hanok</h3>
                                <p className="text-lg opacity-80 group-hover:opacity-100 transition-opacity">서울의 가장 조용한 틈새를 찾아서 ➜</p>
                            </div>
                        </div>
                    </Link>
                </div>
            </main>
        </div>
    );
}
