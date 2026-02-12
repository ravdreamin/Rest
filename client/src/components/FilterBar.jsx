import { GENRES, SORT_OPTIONS } from '../constants';

export default function FilterBar({ search, onSearchChange, genre, onGenreChange, sort, onSortChange }) {
    return (
        <div className="sticky top-16 z-30 bg-bg-main/95 backdrop-blur-sm py-4 border-b border-border-subtle/50 mb-8 transition-all duration-300">
            <div className="flex flex-col sm:flex-row gap-3 items-center w-full">

                {/* Search Input - Clean & Minimal */}
                <div className="relative flex-1 w-full group">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <svg className="h-5 w-5 text-text-tertiary group-focus-within:text-brand-500 transition-colors duration-200" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
                        </svg>
                    </div>
                    <input
                        type="text"
                        className="block w-full pl-10 pr-3 py-2.5 border border-border-subtle rounded-lg leading-5 bg-white text-text-primary placeholder-text-tertiary focus:outline-none focus:bg-white focus:ring-1 focus:ring-brand-500 focus:border-brand-500 sm:text-sm transition-all duration-200 shadow-sm"
                        placeholder="Search titles, authors..."
                        value={search}
                        onChange={(e) => onSearchChange(e.target.value)}
                    />
                </div>

                {/* Filters & Sort */}
                <div className="flex gap-3 w-full sm:w-auto">
                    {/* Genre Select */}
                    <div className="relative flex-1 sm:flex-none min-w-[140px]">
                        <select
                            value={genre}
                            onChange={(e) => onGenreChange(e.target.value)}
                            className="appearance-none block w-full pl-3 pr-8 py-2.5 border border-border-subtle rounded-lg leading-5 bg-white text-text-secondary focus:outline-none focus:ring-1 focus:ring-brand-500 focus:border-brand-500 sm:text-sm shadow-sm cursor-pointer hover:border-text-tertiary transition-colors duration-200"
                        >
                            <option value="All">All Genres</option>
                            {GENRES.map((g) => (
                                <option key={g} value={g}>{g}</option>
                            ))}
                        </select>
                        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-text-tertiary">
                            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                            </svg>
                        </div>
                    </div>

                    {/* Sort Select */}
                    <div className="relative flex-1 sm:flex-none min-w-[160px]">
                        <select
                            value={sort}
                            onChange={(e) => onSortChange(e.target.value)}
                            className="appearance-none block w-full pl-3 pr-8 py-2.5 border border-border-subtle rounded-lg leading-5 bg-white text-text-secondary focus:outline-none focus:ring-1 focus:ring-brand-500 focus:border-brand-500 sm:text-sm shadow-sm cursor-pointer hover:border-text-tertiary transition-colors duration-200"
                        >
                            {SORT_OPTIONS.map((opt) => (
                                <option key={opt.value} value={opt.value}>{opt.label}</option>
                            ))}
                        </select>
                        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-text-tertiary">
                            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                            </svg>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
