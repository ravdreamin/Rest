export default function Header({ bookCount }) {
    return (
        <header className="fixed top-0 left-0 right-0 z-40 bg-white/80 backdrop-blur-md border-b border-border-subtle h-16 flex items-center justify-between px-6 lg:px-12 transition-all duration-300">

            {/* Brand / Logo Area */}
            <div className="flex items-center gap-3">
                <h1 className="text-xl font-bold tracking-tight text-text-primary">
                    BookVault
                </h1>
            </div>

            {/* Subtle Counter */}
            <div>
                <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-bg-muted text-text-secondary border border-border-subtle">
                    {bookCount} {bookCount === 1 ? 'Volume' : 'Volumes'}
                </span>
            </div>
        </header>
    );
}
