export default function DeleteModal({ isOpen, onClose, onConfirm }) {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-brand-900/10 backdrop-blur-sm transition-opacity" onClick={onClose} />

            <div className="relative w-full max-w-sm bg-white rounded-xl shadow-2xl border border-border-subtle p-6 text-center animate-[scaleIn_0.2s_ease-out]">

                <div className="mx-auto w-12 h-12 rounded-full bg-red-50 text-red-600 flex items-center justify-center mb-4">
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
                    </svg>
                </div>

                <h3 className="text-lg font-semibold text-text-primary mb-2">Delete Book</h3>
                <p className="text-sm text-text-secondary mb-6 leading-relaxed">
                    Are you sure you want to delete this book? This action cannot be undone.
                </p>

                <div className="flex items-center justify-center gap-3">
                    <button
                        onClick={onClose}
                        className="flex-1 px-4 py-2 border border-border-subtle rounded-lg text-sm font-medium text-text-secondary hover:bg-bg-muted hover:text-text-primary transition-colors"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={onConfirm}
                        className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg text-sm font-medium shadow-sm hover:bg-red-700 hover:shadow-md transition-all focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
                    >
                        Delete
                    </button>
                </div>
            </div>
        </div>
    );
}
