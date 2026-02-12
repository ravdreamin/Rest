import { useState, useEffect, useCallback } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import FilterBar from './components/FilterBar';
import BookCard from './components/BookCard';
import BookModal from './components/BookModal';
import DeleteModal from './components/DeleteModal';
import Toast from './components/Toast';
import {
  getBooks,
  createBook,
  updateBook,
  deleteBook as deleteBookApi,
  toggleRead,
  getStats,
} from './api/bookApi';

export default function App() {
  const [books, setBooks] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Filters
  const [search, setSearch] = useState('');
  const [genre, setGenre] = useState('All');
  const [sort, setSort] = useState('newest');

  // Modals
  const [isBookModalOpen, setIsBookModalOpen] = useState(false);
  const [editingBook, setEditingBook] = useState(null);
  const [deleteId, setDeleteId] = useState(null);

  // Toast
  const [toast, setToast] = useState({ message: '', type: 'success', visible: false });

  const showToast = useCallback((message, type = 'success') => {
    setToast({ message, type, visible: true });
    setTimeout(() => setToast((t) => ({ ...t, visible: false })), 3000);
  }, []);

  const fetchBooks = useCallback(async () => {
    try {
      setLoading(true);
      const params = {};
      if (search) params.search = search;
      if (genre !== 'All') params.genre = genre;
      params.sort = sort;

      const data = await getBooks(params);
      setBooks(data.data);
      setError(null);
    } catch (err) {
      setError(err.message);
      showToast('Failed to load books', 'error');
    } finally {
      setLoading(false);
    }
  }, [search, genre, sort, showToast]);

  const fetchStats = useCallback(async () => {
    try {
      const data = await getStats();
      setStats(data);
    } catch {
      // Stats are non-critical, silently fail
    }
  }, []);

  useEffect(() => {
    fetchBooks();
    fetchStats();
  }, [fetchBooks, fetchStats]);

  // Debounced search
  useEffect(() => {
    const timer = setTimeout(fetchBooks, 300);
    return () => clearTimeout(timer);
  }, [search]); // eslint-disable-line react-hooks/exhaustive-deps

  const handleAddBook = async (bookData) => {
    try {
      await createBook(bookData);
      showToast('Book added successfully!');
      setIsBookModalOpen(false);
      fetchBooks();
      fetchStats();
    } catch (err) {
      showToast(err.message || 'Failed to add book', 'error');
    }
  };

  const handleUpdateBook = async (bookData) => {
    try {
      await updateBook(editingBook._id, bookData);
      showToast('Book updated successfully!');
      setIsBookModalOpen(false);
      setEditingBook(null);
      fetchBooks();
      fetchStats();
    } catch (err) {
      showToast(err.message || 'Failed to update book', 'error');
    }
  };

  const handleDeleteBook = async () => {
    try {
      await deleteBookApi(deleteId);
      showToast('Book deleted');
      setDeleteId(null);
      fetchBooks();
      fetchStats();
    } catch (err) {
      showToast(err.message || 'Failed to delete book', 'error');
    }
  };

  const handleToggleRead = async (id) => {
    try {
      await toggleRead(id);
      fetchBooks();
      fetchStats();
    } catch (err) {
      showToast(err.message || 'Failed to toggle status', 'error');
    }
  };

  const openEdit = (book) => {
    setEditingBook(book);
    setIsBookModalOpen(true);
  };

  const openAdd = () => {
    setEditingBook(null);
    setIsBookModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-bg-main relative font-sans text-text-primary">
      {/* Background Dots */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.02)_1px,transparent_1px)] bg-[size:100px_100px] pointer-events-none" />

      {/* Header */}
      <Header bookCount={books.length} />

      {/* Main Content Area */}
      <main className="pt-20 pb-20 relative z-10 px-4 max-w-7xl mx-auto sm:px-6 lg:px-8">

        {/* New Hero Section */}
        <Hero onAddClick={openAdd} stats={stats} />

        {/* Filters & Actions */}
        <div className="sticky top-20 z-20 pb-4 bg-bg-main/95 backdrop-blur-sm -mx-4 px-4 sm:mx-0 sm:px-0 sm:bg-transparent sm:backdrop-blur-none transition-all duration-300">
          <FilterBar
            search={search}
            onSearchChange={setSearch}
            genre={genre}
            onGenreChange={setGenre}
            sort={sort}
            onSortChange={setSort}
          />
        </div>

        {/* Loading State */}
        {loading && (
          <div className="flex flex-col items-center justify-center py-24 animate-pulse">
            <div className="w-12 h-12 border-4 border-brand-200 border-t-brand-600 rounded-full animate-spin mb-4" />
            <p className="text-text-secondary font-medium">Loading your library...</p>
          </div>
        )}

        {/* Error State */}
        {error && !loading && (
          <div className="flex justify-center py-12">
            <div className="bg-red-50 border border-red-200 text-red-700 px-6 py-4 rounded-xl max-w-md w-full text-center shadow-sm">
              <svg className="w-10 h-10 mx-auto mb-2 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
              <p className="font-semibold mb-1">Unable to load books</p>
              <p className="text-sm opacity-90">{error}</p>
              <button
                onClick={fetchBooks}
                className="mt-4 px-4 py-2 bg-white border border-red-200 rounded-lg text-sm font-medium hover:bg-red-50 transition-colors"
              >
                Try Again
              </button>
            </div>
          </div>
        )}

        {/* Empty State */}
        {!loading && !error && books.length === 0 && (
          <div className="flex flex-col items-center justify-center py-32 text-center max-w-md mx-auto">
            <div className="w-20 h-20 bg-bg-surface rounded-full flex items-center justify-center mb-6 shadow-sm border border-border-subtle">
              <svg className="w-10 h-10 text-text-tertiary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-text-primary mb-2">Your library is empty</h3>
            <p className="text-text-secondary mb-8">
              {search || genre !== 'All'
                ? "We couldn't find any books matching your filters. Try clearing them to see all books."
                : "Start building your collection by adding your first book."}
            </p>
            {search || genre !== 'All' ? (
              <button
                onClick={() => { setSearch(''); setGenre('All'); }}
                className="text-brand-600 font-medium hover:text-brand-700 underline underline-offset-4"
              >
                Clear all filters
              </button>
            ) : (
              <button
                onClick={openAdd}
                className="px-6 py-3 bg-brand-600 text-white rounded-lg shadow-md hover:bg-brand-700 hover:shadow-lg transition-all font-medium"
              >
                Add Your First Book
              </button>
            )}
          </div>
        )}

        {/* Grid Layout */}
        {!loading && !error && books.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 animate-[fadeIn_0.5s_ease-out]">
            {books.map((book) => (
              <BookCard
                key={book._id}
                book={book}
                onEdit={openEdit}
                onDelete={setDeleteId}
                onToggleRead={handleToggleRead}
              />
            ))}
          </div>
        )}
      </main>

      {/* Modals & Portals */}
      <BookModal
        isOpen={isBookModalOpen}
        onClose={() => {
          setIsBookModalOpen(false);
          setEditingBook(null);
        }}
        onSubmit={editingBook ? handleUpdateBook : handleAddBook}
        editBook={editingBook}
      />

      <DeleteModal
        isOpen={!!deleteId}
        onClose={() => setDeleteId(null)}
        onConfirm={handleDeleteBook}
      />

      <Toast
        message={toast.message}
        type={toast.type}
        isVisible={toast.visible}
      />
    </div>
  );
}
