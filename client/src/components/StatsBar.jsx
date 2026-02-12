export default function StatsBar({ stats }) {
    if (!stats) return null;

    return (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            {/* Total Books */}
            <div className="bg-bg-surface border border-border-subtle rounded-xl p-4 flex flex-col items-start shadow-[0_2px_8px_-2px_rgba(0,0,0,0.05)] hover:border-brand-100 hover:bg-brand-50/20 transition-all duration-200">
                <span className="text-text-tertiary text-xs font-semibold uppercase tracking-wider mb-1">Total Collection</span>
                <div className="text-2xl font-bold text-text-primary">{stats.totalBooks}</div>
            </div>

            {/* Read */}
            <div className="bg-bg-surface border border-border-subtle rounded-xl p-4 flex flex-col items-start shadow-[0_2px_8px_-2px_rgba(0,0,0,0.05)] hover:border-green-100 hover:bg-green-50/20 transition-all duration-200">
                <span className="text-text-tertiary text-xs font-semibold uppercase tracking-wider mb-1">Finished</span>
                <div className="text-2xl font-bold text-emerald-600">{stats.readBooks}</div>
            </div>

            {/* Unread */}
            <div className="bg-bg-surface border border-border-subtle rounded-xl p-4 flex flex-col items-start shadow-[0_2px_8px_-2px_rgba(0,0,0,0.05)] hover:border-amber-100 hover:bg-amber-50/20 transition-all duration-200">
                <span className="text-text-tertiary text-xs font-semibold uppercase tracking-wider mb-1">Queue / Unread</span>
                <div className="text-2xl font-bold text-amber-500">{stats.unreadBooks}</div>
            </div>

            {/* Avg Rating */}
            <div className="bg-bg-surface border border-border-subtle rounded-xl p-4 flex flex-col items-start shadow-[0_2px_8px_-2px_rgba(0,0,0,0.05)] hover:border-blue-100 hover:bg-blue-50/20 transition-all duration-200">
                <span className="text-text-tertiary text-xs font-semibold uppercase tracking-wider mb-1">Average Review</span>
                <div className="flex items-baseline gap-1">
                    <span className="text-2xl font-bold text-text-primary">{stats.avgRating?.toFixed(1) || '0.0'}</span>
                    <span className="text-sm text-text-tertiary font-medium">/ 5</span>
                </div>
            </div>
        </div>
    );
}
