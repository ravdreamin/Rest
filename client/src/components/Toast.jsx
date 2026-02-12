export default function Toast({ message, type = 'success', isVisible }) {
    if (!isVisible) return null;

    const styles = {
        success: 'border-l-4 border-l-emerald-500 text-emerald-800 bg-emerald-50',
        error: 'border-l-4 border-l-red-500 text-red-800 bg-red-50',
        info: 'border-l-4 border-l-blue-500 text-blue-800 bg-blue-50',
    };

    const icons = {
        success: (
            <svg className="w-5 h-5 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
        ),
        error: (
            <svg className="w-5 h-5 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" />
            </svg>
        ),
        info: (
            <svg className="w-5 h-5 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="m11.25 11.25.041-.02a.75.75 0 011.063.852l-.708 2.836a.75.75 0 001.063.853l.041-.021M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9-3.75h.008v.008H12V8.25z" />
            </svg>
        ),
    };

    return (
        <div className="fixed bottom-6 right-6 z-[100] animate-[slideUp_0.3s_ease-out]">
            <div className={`flex items-center gap-3 px-4 py-3 rounded-md shadow-lg border border-opacity-10 backdrop-blur-md bg-white min-w-[300px] ${styles[type].replace('bg-', 'bg-opacity-10 ')}`}>
                {icons[type]}
                <span className="text-sm font-medium text-text-primary">{message}</span>
            </div>
        </div>
    );
}
