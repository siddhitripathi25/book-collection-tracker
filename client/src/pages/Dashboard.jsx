import React from 'react';
import { useBooks } from '../context/BookContext';
import { Link } from 'react-router-dom';
import { BookOpen, CheckCircle, Clock, Heart, Plus } from 'lucide-react';

const Dashboard = () => {
    const { books, getStats, user } = useBooks();
    const stats = getStats();
    const recentBooks = [...books].sort((a, b) => new Date(b.dateAdded) - new Date(a.dateAdded)).slice(0, 3);
    const progress = user.readingGoal > 0 ? Math.min((stats.read / user.readingGoal) * 100, 100) : 0;

    if (books.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh] text-center space-y-6 animate-in fade-in duration-500">
                <div className="bg-blue-50 dark:bg-blue-900/20 p-6 rounded-full">
                    <BookOpen className="w-16 h-16 text-blue-600 dark:text-blue-400" />
                </div>
                <div>
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Welcome to BookNest, {user.name}!</h1>
                    <p className="text-xl text-gray-600 dark:text-gray-300 max-w-md mx-auto">
                        Your library is waiting to be filled. Start tracking your reading journey today.
                    </p>
                </div>
                <Link
                    to="/library"
                    className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-semibold text-lg flex items-center gap-2 transition-transform hover:scale-105 shadow-lg shadow-blue-200 dark:shadow-none"
                >
                    <Plus className="w-6 h-6" /> Add Your First Book
                </Link>
            </div>
        );
    }

    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            {/* Welcome Section */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                        Hello, {user.name} 👋
                    </h1>
                    <p className="text-gray-500 dark:text-gray-400 mt-1">
                        Here's your reading overview for today.
                    </p>
                </div>
                <Link
                    to="/library"
                    className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium flex items-center gap-2 transition-colors"
                >
                    <Plus className="w-4 h-4" /> Add Book
                </Link>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <StatCard icon={BookOpen} label="Total Books" value={stats.total} color="bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400" />
                <StatCard icon={CheckCircle} label="Read" value={stats.read} color="bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400" />
                <StatCard icon={Clock} label="Reading" value={stats.reading} color="bg-amber-100 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400" />
                <StatCard icon={Heart} label="Wishlist" value={stats.wishlist} color="bg-pink-100 text-pink-600 dark:bg-pink-900/30 dark:text-pink-400" />
            </div>

            {/* Goal Progress */}
            <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl border border-gray-100 dark:border-gray-700 shadow-sm">
                <div className="flex justify-between items-end mb-2">
                    <div>
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Monthly Goal</h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400">You've read {stats.read} out of {user.readingGoal} books</p>
                    </div>
                    <span className="text-2xl font-bold text-blue-600 dark:text-blue-400">{Math.round(progress)}%</span>
                </div>
                <div className="w-full bg-gray-100 dark:bg-gray-700 rounded-full h-3 overflow-hidden">
                    <div
                        className="bg-blue-600 h-full rounded-full transition-all duration-1000 ease-out"
                        style={{ width: `${progress}%` }}
                    />
                </div>
            </div>

            {/* Recent Books */}
            <div>
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-xl font-bold text-gray-900 dark:text-white">Recently Added</h2>
                    <Link to="/library" className="text-blue-600 dark:text-blue-400 hover:underline text-sm custom-link">View All</Link>
                </div>

                <div className="grid md:grid-cols-3 gap-6">
                    {recentBooks.map(book => (
                        <Link key={book.id} to={`/book/${book.id}`} className="block group">
                            <div className="bg-white dark:bg-gray-800 p-4 rounded-xl border border-gray-100 dark:border-gray-700 shadow-sm hover:shadow-md transition-all group-hover:-translate-y-1">
                                <div className="h-40 bg-gray-100 dark:bg-gray-700 rounded-lg mb-4 flex items-center justify-center overflow-hidden">
                                    <BookOpen className="w-12 h-12 text-gray-300 dark:text-gray-600" />
                                </div>
                                <h3 className="font-semibold text-gray-900 dark:text-white truncate">{book.title}</h3>
                                <p className="text-sm text-gray-500 dark:text-gray-400 truncate">{book.author}</p>
                                <div className="mt-3 flex items-center gap-2">
                                    <span className={`text-xs px-2 py-1 rounded-full font-medium
                                ${book.status === 'Read' ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' :
                                            book.status === 'Reading' ? 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400' :
                                                'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300'}`}
                                    >
                                        {book.status}
                                    </span>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    );
};

const StatCard = ({ icon: Icon, label, value, color }) => (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl border border-gray-100 dark:border-gray-700 shadow-sm">
        <div className={`w-10 h-10 rounded-lg flex items-center justify-center mb-4 ${color}`}>
            <Icon className="w-5 h-5" />
        </div>
        <div className="text-2xl font-bold text-gray-900 dark:text-white mb-1">{value}</div>
        <div className="text-sm text-gray-500 dark:text-gray-400">{label}</div>
    </div>
);

export default Dashboard;
