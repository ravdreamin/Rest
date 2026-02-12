import { GENRE_COLORS } from '../constants';

function StarRating({ rating }) {
    return (
        <div className="flex items-center gap-0.5">
            {[1, 2, 3, 4, 5].map((star) => (
                <svg
                    key={star}
                    className={`w-3.5 h-3.5 ${star <= Math.round(rating) ? 'text-brand-500 fill-current' : 'text-border-subtle'}`}
                    fill="currentColor"
                    viewBox="0 0 20 20"
                >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
            ))}
        </div>
    );
}

export default function BookCard({ book, onEdit, onDelete, onToggleRead }) {
    // Use a softer palette for genres if possible, or just use the color for a tiny dot/border
    const genreColor = GENRE_COLORS[book.genre] || '#64748b';

    return (
        <div className="group relative bg-white border border-border-subtle rounded-xl overflow-hidden transition-all duration-300 hover:shadow-lg hover:border-border-subtle hover:-translate-y-0.5 flex flex-col h-full">

            {/* Card Content */}
            <div className="p-5 flex-1 flex flex-col">

                {/* Genre & Stats Header */}
                <div className="flex items-center justify-between mb-3 text-xs font-medium text-text-tertiary uppercase tracking-wide">
                    <span className="flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full" style={{ backgroundColor: genreColor }}></span>
                        {book.genre}
                    </span>
                    <span>{book.pageCount} pp</span>
                </div>

                {/* Title & Author */}
                <div className="mb-4">
                    <h3 className="text-lg font-bold text-text-primary leading-tight mb-1 group-hover:text-brand-600 transition-colors">
                        {book.title}
                    </h3>
                    <p className="text-sm text-text-secondary">
                        {book.author}
                    </p>
                </div>

                {/* Description (Truncated) */}
                {book.description && (
                    <p className="text-sm text-text-secondary/80 line-clamp-3 mb-4 flex-1">
                        {book.description}
                    </p>
                )}

                {/* Footer Actions */}
                <div className="pt-4 mt-auto border-t border-border-subtle flex items-center justify-between">
                    <StarRating rating={book.rating} />

                    <div className="flex items-center gap-2">
                        <button
                            onClick={() => onToggleRead(book._id)}
                            className={`text-xs font-semibold px-2.5 py-1 rounded-md border transition-colors ${book.isRead ? 'bg-bg-muted border-border-subtle text-text-secondary' : 'bg-brand-50 border-brand-100 text-brand-600 hover:bg-brand-100'}`}
                        >
                            {book.isRead ? 'Read' : 'Mark Read'}
                        </button>

                        <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                            <button onClick={() => onEdit(book)} className="p-1 text-text-tertiary hover:text-brand-500 transition-colors">
                                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" /></svg>
                            </button>
                            <button onClick={() => onDelete(book._id)} className="p-1 text-text-tertiary hover:text-red-500 transition-colors">
                                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
