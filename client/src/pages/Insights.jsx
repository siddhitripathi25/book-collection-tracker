import React from 'react';
import { useBooks } from '../context/BookContext';
import { PieChart, TrendingUp, Award, Calendar } from 'lucide-react';
import { Link } from 'react-router-dom';

const Insights = () => {
    const { books, getStats } = useBooks();
    const stats = getStats();

    // Calculate Genre Distribution
    const genreCounts = books.reduce((acc, book) => {
        const genre = book.genre || 'Uncategorized';
        acc[genre] = (acc[genre] || 0) + 1;
        return acc;
    }, {});

    const topGenres = Object.entries(genreCounts)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 3);

    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Reading Insights</h1>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {/* Reading DNA Card */}
                <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl border border-gray-100 dark:border-gray-700 shadow-sm col-span-1 lg:col-span-2">
                    <div className="flex items-center gap-2 mb-6">
                        <PieChart className="w-5 h-5 text-blue-600" />
                        <h2 className="text-xl font-bold">Your Reading DNA</h2>
                    </div>

                    {books.length > 0 ? (
                        <div className="space-y-4">
                            {topGenres.map(([genre, count], index) => {
                                const percentage = Math.round((count / books.length) * 100);
                                return (
                                    <div key={genre}>
                                        <div className="flex justify-between text-sm mb-1">
                                            <span className="font-medium text-gray-700 dark:text-gray-300">{genre}</span>
                                            <span className="text-gray-500">{count} books ({percentage}%)</span>
                                        </div>
                                        <div className="w-full bg-gray-100 dark:bg-gray-700 rounded-full h-2.5">
                                            <div
                                                className={`h-2.5 rounded-full ${['bg-blue-500', 'bg-sky-500', 'bg-pink-500'][index % 3]}`}
                                                style={{ width: `${percentage}%` }}
                                            ></div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    ) : (
                        <p className="text-gray-500">Add books to see your genre breakdown.</p>
                    )}
                </div>

                {/* Quick Stats */}
                <div className="space-y-6">
                    <div className="bg-gradient-to-br from-green-50 to-emerald-50 dark:from-gray-800 dark:to-gray-800 p-6 rounded-2xl border border-green-100 dark:border-gray-700">
                        <div className="flex items-center gap-3 mb-2">
                            <Award className="w-8 h-8 text-green-600 dark:text-green-400" />
                            <h3 className="font-semibold text-green-900 dark:text-green-100">Completion Rate</h3>
                        </div>
                        <p className="text-3xl font-bold text-green-700 dark:text-green-300">
                            {books.length ? Math.round((stats.read / books.length) * 100) : 0}%
                        </p>
                        <p className="text-sm text-green-600 dark:text-green-400 mt-1">of your library read</p>
                    </div>

                    <div className="bg-gradient-to-br from-amber-50 to-orange-50 dark:from-gray-800 dark:to-gray-800 p-6 rounded-2xl border border-amber-100 dark:border-gray-700">
                        <div className="flex items-center gap-3 mb-2">
                            <TrendingUp className="w-8 h-8 text-amber-600 dark:text-amber-400" />
                            <h3 className="font-semibold text-amber-900 dark:text-amber-100">Current Focus</h3>
                        </div>
                        <p className="text-3xl font-bold text-amber-700 dark:text-amber-300">
                            {stats.reading}
                        </p>
                        <p className="text-sm text-amber-600 dark:text-amber-400 mt-1">books in progress</p>
                    </div>
                </div>
            </div>

            {/* AI Analysis Mockup */}
            <div className="bg-blue-900 text-white rounded-2xl p-8 relative overflow-hidden">
                <div className="relative z-10">
                    <h2 className="text-2xl font-bold mb-4">AI Reading Coach</h2>
                    <p className="text-blue-200 mb-6 max-w-xl text-lg">
                        "You're doing great! Based on your reading history, you seem to enjoy {topGenres[0]?.[0] || 'books'}.
                        To reach your goal faster, try setting aside 20 minutes every morning for reading."
                    </p>
                    <Link to="/ai-features" className="px-6 py-3 bg-white text-blue-900 rounded-xl font-bold hover:bg-gray-100 transition-colors inline-block">
                        Get More Tips
                    </Link>
                </div>
                <div className="absolute top-0 right-0 -mt-10 -mr-10 opacity-20">
                    <TrendingUp className="w-64 h-64" />
                </div>
            </div>
        </div>
    );
};

export default Insights;
