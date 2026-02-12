import { useState, useEffect } from 'react';
import { GENRES, GENRE_COLORS } from '../constants';

const INITIAL_STATE = {
    title: '',
    author: '',
    genre: 'Fiction',
    description: '',
    rating: 0,
    pageCount: 200,
    coverColor: '#6366f1',
};

export default function BookModal({ isOpen, onClose, onSubmit, editBook }) {
    const [form, setForm] = useState(INITIAL_STATE);
    const [errors, setErrors] = useState({});
    const [hoverRating, setHoverRating] = useState(0);

    useEffect(() => {
        if (editBook) {
            setForm({ ...editBook });
        } else {
            setForm(INITIAL_STATE);
        }
        setErrors({});
    }, [editBook, isOpen]);

    const validate = () => {
        const newErrors = {};
        if (!form.title.trim()) newErrors.title = 'Title is required';
        if (!form.author.trim()) newErrors.author = 'Author is required';
        if (form.pageCount < 1) newErrors.pageCount = 'Must be at least 1';
        return newErrors;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const newErrors = validate();
        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            return;
        }
        onSubmit({
            ...form,
            coverColor: GENRE_COLORS[form.genre] || '#6366f1',
        });
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Overlay */}
            <div
                className="absolute inset-0 bg-brand-900/10 backdrop-blur-sm transition-opacity"
                onClick={onClose}
            />

            {/* Modal */}
            <div className="relative w-full max-w-lg bg-white rounded-xl shadow-2xl border border-border-subtle overflow-hidden animate-[fadeIn_0.2s_ease-out]">

                {/* Header */}
                <div className="flex items-center justify-between px-6 py-4 border-b border-border-subtle bg-bg-muted/30">
                    <h2 className="text-lg font-semibold text-text-primary">
                        {editBook ? 'Edit Book Details' : 'Add New Book'}
                    </h2>
                    <button
                        onClick={onClose}
                        className="p-1.5 rounded-full hover:bg-bg-muted text-text-tertiary hover:text-text-primary transition-colors"
                    >
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
                    </button>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="p-6 space-y-5">

                    {/* Title */}
                    <div>
                        <label className="block text-sm font-medium text-text-secondary mb-1">Title</label>
                        <input
                            type="text"
                            value={form.title}
                            onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
                            className={`w-full px-3 py-2 border rounded-lg shadow-sm focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none transition-all ${errors.title ? 'border-red-300' : 'border-border-subtle'}`}
                            placeholder="e.g. The design of everyday things"
                        />
                        {errors.title && <p className="mt-1 text-xs text-red-500">{errors.title}</p>}
                    </div>

                    {/* Author */}
                    <div>
                        <label className="block text-sm font-medium text-text-secondary mb-1">Author</label>
                        <input
                            type="text"
                            value={form.author}
                            onChange={(e) => setForm((f) => ({ ...f, author: e.target.value }))}
                            className={`w-full px-3 py-2 border rounded-lg shadow-sm focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none transition-all ${errors.author ? 'border-red-300' : 'border-border-subtle'}`}
                            placeholder="e.g. Don Norman"
                        />
                        {errors.author && <p className="mt-1 text-xs text-red-500">{errors.author}</p>}
                    </div>

                    {/* Genre + Pages */}
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-text-secondary mb-1">Genre</label>
                            <select
                                value={form.genre}
                                onChange={(e) => setForm((f) => ({ ...f, genre: e.target.value }))}
                                className="block w-full px-3 py-2 border border-border-subtle rounded-lg shadow-sm focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none bg-white"
                            >
                                {GENRES.map((g) => (
                                    <option key={g} value={g}>{g}</option>
                                ))}
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-text-secondary mb-1">Page Count</label>
                            <input
                                type="number"
                                min="1"
                                value={form.pageCount}
                                onChange={(e) => setForm((f) => ({ ...f, pageCount: parseInt(e.target.value) || 1 }))}
                                className="block w-full px-3 py-2 border border-border-subtle rounded-lg shadow-sm focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none"
                            />
                        </div>
                    </div>

                    {/* Rating */}
                    <div>
                        <label className="block text-sm font-medium text-text-secondary mb-1">Your Rating</label>
                        <div className="flex gap-1">
                            {[1, 2, 3, 4, 5].map((star) => (
                                <button
                                    key={star}
                                    type="button"
                                    onClick={() => setForm((f) => ({ ...f, rating: star }))}
                                    onMouseEnter={() => setHoverRating(star)}
                                    onMouseLeave={() => setHoverRating(0)}
                                    className="p-1 focus:outline-none"
                                >
                                    <svg
                                        className={`w-6 h-6 transition-colors ${star <= (hoverRating || form.rating)
                                                ? 'text-brand-500 fill-current'
                                                : 'text-border-subtle hover:text-brand-300'
                                            }`}
                                        fill="currentColor"
                                        viewBox="0 0 20 20"
                                    >
                                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                    </svg>
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Description */}
                    <div>
                        <label className="block text-sm font-medium text-text-secondary mb-1">Description (Optional)</label>
                        <textarea
                            rows={3}
                            value={form.description}
                            onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
                            className="block w-full px-3 py-2 border border-border-subtle rounded-lg shadow-sm focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none resize-none"
                            placeholder="Write a brief summary..."
                        />
                    </div>

                    {/* Footer Actions */}
                    <div className="flex justify-end gap-3 pt-4 border-t border-border-subtle">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-4 py-2 border border-border-subtle rounded-lg text-sm font-medium text-text-secondary hover:bg-bg-muted hover:text-text-primary transition-colors"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="px-4 py-2 bg-brand-600 text-white rounded-lg text-sm font-medium shadow-sm hover:bg-brand-700 hover:shadow-md transition-all focus:ring-2 focus:ring-offset-2 focus:ring-brand-500"
                        >
                            {editBook ? 'Save Changes' : 'Add Book'}
                        </button>
                    </div>

                </form>
            </div>
        </div>
    );
}
