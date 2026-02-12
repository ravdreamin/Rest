export default function Hero({ onAddClick, stats }) {
    return (
        <div className="relative w-full bg-white rounded-3xl overflow-hidden border border-border-subtle shadow-sm mb-12">
            {/* Abstract Background Decoration */}
            <div className="absolute top-0 right-0 w-1/2 h-full bg-slate-50 opacity-50 clip-path-slant hidden lg:block" style={{ clipPath: 'polygon(20% 0, 100% 0, 100% 100%, 0% 100%)' }} />
            <div className="absolute -top-24 -right-24 w-96 h-96 bg-brand-50 rounded-full blur-3xl opacity-60 pointer-events-none" />
            <div className="absolute bottom-0 right-20 w-72 h-72 bg-blue-50/50 rounded-full blur-3xl opacity-60 pointer-events-none" />

            <div className="relative px-8 py-16 md:px-12 md:py-20 flex flex-col md:flex-row items-center justify-between gap-12">

                {/* Text Content */}
                <div className="max-w-2xl flex-1 z-10">
                    <div className="inline-flex items-center gap-2 px-3 py-1 bg-brand-50 border border-brand-100/50 rounded-full text-brand-600 text-xs font-bold uppercase tracking-wider mb-6">
                        <span className="w-1.5 h-1.5 rounded-full bg-brand-500" />
                        Personal Library Manager
                    </div>

                    <h1 className="text-5xl md:text-6xl font-bold text-text-primary tracking-tight leading-[1.1] mb-6">
                        Curate your <br className="hidden md:block" />
                        <span className="text-brand-600 relative inline-block">
                            intellectual
                            <svg className="absolute w-full h-3 -bottom-1 left-0 text-brand-200 -z-10" viewBox="0 0 100 10" preserveAspectRatio="none">
                                <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="8" fill="none" />
                            </svg>
                        </span>
                        <br /> journey.
                    </h1>

                    <p className="text-lg text-text-secondary leading-relaxed mb-8 max-w-lg">
                        A minimalist space to track your reading, organize your collection, and reflect on the ideas that shape you.
                    </p>

                    <div className="flex flex-wrap items-center gap-4">
                        <button
                            onClick={onAddClick}
                            className="px-8 py-4 bg-text-primary text-white text-base font-semibold rounded-xl shadow-lg hover:bg-brand-600 hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 flex items-center gap-2"
                        >
                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                            </svg>
                            Add New Book
                        </button>
                        <button className="px-8 py-4 bg-white border border-border-subtle text-text-primary text-base font-semibold rounded-xl hover:bg-bg-muted transition-all duration-200">
                            Explore Collection
                        </button>
                    </div>
                </div>

                {/* Visual Stats Block (Floating Card Effect) */}
                <div className="relative w-full md:w-auto flex-1 flex justify-center md:justify-end z-10">
                    <div className="relative bg-white p-6 rounded-2xl shadow-[0_20px_50px_-12px_rgba(0,0,0,0.1)] border border-border-subtle max-w-sm w-full">
                        {/* Decorative Bookmark Icon (Replaced Sparkle) */}
                        <div className="absolute -top-3 -right-3 w-8 h-8 bg-brand-500 rounded-lg flex items-center justify-center text-white shadow-lg rotate-3">
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                            </svg>
                        </div>

                        <div className="space-y-6">
                            <div>
                                <h3 className="text-sm font-semibold text-text-tertiary uppercase tracking-wider mb-2">Current Status</h3>
                                <div className="flex items-baseline gap-2">
                                    <span className="text-4xl font-bold text-text-primary">{stats?.totalBooks || 0}</span>
                                    <span className="text-sm text-text-secondary">books in collection</span>
                                </div>
                            </div>

                            {/* Progress Bar Mockup */}
                            <div className="space-y-2">
                                <div className="flex justify-between text-xs font-medium text-text-secondary">
                                    <span>Total Read</span>
                                    <span>{stats?.readBooks || 0} finished</span>
                                </div>
                                <div className="h-2 w-full bg-bg-muted rounded-full overflow-hidden">
                                    <div
                                        className="h-full bg-brand-500 rounded-full transition-all duration-1000 ease-out"
                                        style={{ width: stats?.totalBooks ? `${(stats.readBooks / stats.totalBooks) * 100}%` : '0%' }}
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-border-subtle">
                                <div>
                                    <div className="text-2xl font-bold text-text-primary">{stats?.unreadBooks || 0}</div>
                                    <div className="text-xs text-text-secondary">To Read</div>
                                </div>
                                <div>
                                    <div className="text-2xl font-bold text-text-primary flex items-center gap-1">
                                        {stats?.avgRating?.toFixed(1) || '0.0'}
                                        <svg className="w-4 h-4 text-amber-400 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                                    </div>
                                    <div className="text-xs text-text-secondary">Avg Rating</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
