import React, { useState } from 'react';
import { useBooks } from '../context/BookContext';
import { Link } from 'react-router-dom';
import { Search, Plus, Filter, X, BookOpen, Pencil } from 'lucide-react';

const Library = () => {
    const { books, addBook, updateBook, deleteBook } = useBooks();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [filter, setFilter] = useState('All');
    const [search, setSearch] = useState('');
    const [editingId, setEditingId] = useState(null);

    // New Book Form State
    const [formData, setFormData] = useState({
        title: '', author: '', genre: '', status: 'Reading', rating: 0, notes: ''
    });

    const filteredBooks = books.filter(book => {
        const matchesFilter = filter === 'All' || book.status === filter;
        const matchesSearch = book.title.toLowerCase().includes(search.toLowerCase()) ||
            book.author.toLowerCase().includes(search.toLowerCase());
        return matchesFilter && matchesSearch;
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        if (editingId) {
            updateBook(editingId, formData);
        } else {
            addBook(formData);
        }
        closeModal();
    };

    const openEditModal = (book) => {
        setFormData(book);
        setEditingId(book.id);
        setIsModalOpen(true);
    };

    const closeModal = () => {
        setIsModalOpen(false);
        setEditingId(null);
        setFormData({ title: '', author: '', genre: '', status: 'Reading', rating: 0, notes: '' });
    };

    return (
        <div className="space-y-6">
            {/* Header and Actions */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white">My Library</h1>
                <button
                    onClick={() => setIsModalOpen(true)}
                    className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium flex items-center gap-2 transition-colors shadow-sm hover:shadow"
                >
                    <Plus className="w-4 h-4" /> Add Book
                </button>
            </div>

            {/* Search and Filters */}
            <div className="flex flex-col md:flex-row gap-4 bg-white dark:bg-gray-800 p-4 rounded-xl border border-gray-100 dark:border-gray-700 shadow-sm">
                <div className="relative flex-grow">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                        type="text"
                        placeholder="Search by title or author..."
                        className="w-full pl-10 pr-4 py-2 rounded-lg bg-gray-50 dark:bg-gray-700/50 border border-gray-200 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>
                <div className="flex gap-2">
                    {['All', 'Reading', 'Read', 'Wishlist'].map(status => (
                        <button
                            key={status}
                            onClick={() => setFilter(status)}
                            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors border
                        ${filter === status
                                    ? 'bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 border-blue-200 dark:border-blue-800'
                                    : 'bg-transparent text-gray-600 dark:text-gray-400 border-transparent hover:bg-gray-100 dark:hover:bg-gray-700'}`}
                        >
                            {status}
                        </button>
                    ))}
                </div>
            </div>

            {/* Book Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredBooks.length > 0 ? (
                    filteredBooks.map(book => (
                        <div key={book.id} className="group relative">
                            <Link to={`/book/${book.id}`}>
                                <div className="bg-white dark:bg-gray-800 p-5 rounded-xl border border-gray-100 dark:border-gray-700 shadow-sm hover:shadow-md transition-all h-full flex flex-col">
                                    <div className="flex justify-between items-start mb-4">
                                        <div className="w-12 h-16 bg-gray-100 dark:bg-gray-700 rounded-md flex items-center justify-center shrink-0">
                                            <BookOpen className="w-6 h-6 text-gray-400" />
                                        </div>
                                        <span className={`text-xs px-2 py-1 rounded-full font-medium
                                    ${book.status === 'Read' ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' :
                                                book.status === 'Reading' ? 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400' :
                                                    'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300'}`}
                                        >
                                            {book.status}
                                        </span>
                                    </div>
                                    <h3 className="font-bold text-lg text-gray-900 dark:text-white mb-1 line-clamp-1">{book.title}</h3>
                                    <p className="text-gray-500 dark:text-gray-400 text-sm mb-4 line-clamp-1">{book.author}</p>

                                    <div className="mt-auto pt-4 border-t border-gray-100 dark:border-gray-700 flex justify-between items-center text-sm text-gray-500">
                                        <span>{book.genre || 'Uncategorized'}</span>
                                        <span>{book.rating > 0 ? '⭐ ' + book.rating : 'No rating'}</span>
                                    </div>
                                </div>
                            </Link>

                            <div className="absolute bottom-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity z-10">
                                <button
                                    onClick={(e) => {
                                        e.preventDefault();
                                        openEditModal(book);
                                    }}
                                    className="p-2 bg-white dark:bg-gray-800 text-blue-600 dark:text-blue-400 rounded-full shadow-md hover:bg-blue-50 dark:hover:bg-gray-700 transition-colors border border-gray-100 dark:border-gray-700"
                                    title="Edit Book"
                                >
                                    <Pencil className="w-4 h-4" />
                                </button>
                                <button
                                    onClick={(e) => {
                                        e.preventDefault();
                                        if (window.confirm('Delete this book?')) deleteBook(book.id);
                                    }}
                                    className="p-2 bg-white dark:bg-gray-800 text-red-600 dark:text-red-400 rounded-full shadow-md hover:bg-red-50 dark:hover:bg-gray-700 transition-colors border border-gray-100 dark:border-gray-700"
                                    title="Delete Book"
                                >
                                    <X className="w-4 h-4" />
                                </button>
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="col-span-full text-center py-20">
                        <p className="text-gray-500">No books found matching your criteria.</p>
                    </div>
                )}
            </div>

            {/* Add/Edit Book Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
                    <div className="bg-white dark:bg-gray-800 rounded-2xl w-full max-w-md shadow-xl overflow-hidden animate-in fade-in zoom-in duration-200">
                        <div className="p-6 border-b border-gray-100 dark:border-gray-700 flex justify-between items-center">
                            <h2 className="text-xl font-bold">{editingId ? 'Edit Book' : 'Add New Book'}</h2>
                            <button onClick={closeModal}><X className="w-5 h-5 text-gray-500" /></button>
                        </div>
                        <form onSubmit={handleSubmit} className="p-6 space-y-4">
                            <div>
                                <label className="block text-sm font-medium mb-1">Title</label>
                                <input required type="text" className="w-full p-2 rounded-lg border dark:bg-gray-700 dark:border-gray-600"
                                    value={formData.title} onChange={e => setFormData({ ...formData, title: e.target.value })} />
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1">Author</label>
                                <input required type="text" className="w-full p-2 rounded-lg border dark:bg-gray-700 dark:border-gray-600"
                                    value={formData.author} onChange={e => setFormData({ ...formData, author: e.target.value })} />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium mb-1">Status</label>
                                    <select className="w-full p-2 rounded-lg border dark:bg-gray-700 dark:border-gray-600"
                                        value={formData.status} onChange={e => setFormData({ ...formData, status: e.target.value })}>
                                        <option>Reading</option>
                                        <option>Read</option>
                                        <option>Wishlist</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1">Genre</label>
                                    <input type="text" className="w-full p-2 rounded-lg border dark:bg-gray-700 dark:border-gray-600"
                                        value={formData.genre} onChange={e => setFormData({ ...formData, genre: e.target.value })} />
                                </div>
                            </div>
                            <button type="submit" className="w-full py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-colors">
                                {editingId ? 'Update Book' : 'Add Book'}
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Library;
