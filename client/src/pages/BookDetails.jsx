import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useBooks } from '../context/BookContext';
import { useToast } from '../context/ToastContext';
import { ArrowLeft, BookOpen, Brain, Sparkles, Trash2, Save } from 'lucide-react';
import axios from 'axios';

const BookDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { books, updateBook, deleteBook } = useBooks();
    const { addToast } = useToast();

    const book = books.find(b => b.id === id);
    const [loading, setLoading] = useState(false);
    const [aiOutput, setAiOutput] = useState(null);
    const [notes, setNotes] = useState(book?.notes || '');
    const [isEditingNotes, setIsEditingNotes] = useState(false);

    if (!book) {
        return <div className="p-10 text-center">Book not found.</div>;
    }

    const handleDelete = () => {
        if (window.confirm("Are you sure you want to delete this book?")) {
            deleteBook(id);
            addToast('Book deleted.', 'info');
            navigate('/library');
        }
    };

    const handleSaveNotes = () => {
        updateBook(id, { notes });
        setIsEditingNotes(false);
        addToast('Notes saved!');
    };

    const generateAIContent = async (type) => {
        setLoading(true);
        setAiOutput(null);
        try {
            const prompts = {
                summary: `Write a 5-6 line summary of the book "${book.title}" by ${book.author}.`,
                audience: `Who should read "${book.title}" by ${book.author}" and why? Keep it short.`,
                similar: `Suggest 3 books similar to "${book.title}" by ${book.author}" with a one-line reason for each.`,
                tips: `Give me 3 tips for reading "${book.title}" by ${book.author}" effectively.`,
                explain: `Explain the core concept of "${book.title}" by ${book.author}" like I'm 12 years old.`
            };

            const response = await axios.post('http://localhost:5000/ai/generate', {
                prompt: prompts[type],
                context: { title: book.title, author: book.author, genre: book.genre }
            });

            setAiOutput({ type, content: response.data.result });
        } catch (error) {
            console.error("AI Error:", error);
            setAiOutput({ type, content: "Sorry, I couldn't connect to the AI brain right now. Please try again later!" });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-500">
            <button onClick={() => navigate(-1)} className="flex items-center text-gray-500 hover:text-blue-600 transition-colors">
                <ArrowLeft className="w-4 h-4 mr-1" /> Back
            </button>

            {/* Header Section */}
            <div className="flex flex-col md:flex-row gap-8">
                <div className="w-full md:w-1/3">
                    <div className="aspect-[2/3] bg-gray-200 dark:bg-gray-700 rounded-xl flex items-center justify-center shadow-md">
                        <BookOpen className="w-20 h-20 text-gray-400" />
                    </div>
                </div>

                <div className="w-full md:w-2/3 space-y-4">
                    <div>
                        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">{book.title}</h1>
                        <p className="text-xl text-gray-600 dark:text-gray-300">{book.author}</p>
                    </div>

                    <div className="flex flex-wrap gap-2">
                        <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300 rounded-full text-sm font-medium">
                            {book.genre || 'Uncategorized'}
                        </span>

                        <div className="relative group">
                            <select
                                value={book.status}
                                onChange={(e) => {
                                    updateBook(book.id, { status: e.target.value });
                                    addToast(`Status updated to ${e.target.value}`, 'success');
                                }}
                                className="appearance-none pl-3 pr-8 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-full text-sm font-medium cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
                            >
                                <option value="Reading">Reading</option>
                                <option value="Read">Read</option>
                                <option value="Wishlist">Wishlist</option>
                            </select>
                            <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none">
                                <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                            </div>
                        </div>

                        {book.rating > 0 && (
                            <span className="px-3 py-1 bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-300 rounded-full text-sm font-medium">
                                {'⭐'.repeat(book.rating)}
                            </span>
                        )}
                    </div>

                    <div className="pt-4 border-t border-gray-100 dark:border-gray-700">
                        <div className="flex justify-between items-center mb-2">
                            <h3 className="font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                                My Notes <EditButton onClick={() => setIsEditingNotes(!isEditingNotes)} isEditing={isEditingNotes} />
                            </h3>
                        </div>
                        {isEditingNotes ? (
                            <div className="space-y-2">
                                <textarea
                                    className="w-full p-3 rounded-lg border dark:bg-gray-800 dark:border-gray-700 min-h-[100px]"
                                    value={notes}
                                    onChange={(e) => setNotes(e.target.value)}
                                    placeholder="Write your thoughts..."
                                />
                                <button onClick={handleSaveNotes} className="flex items-center gap-1 text-sm bg-blue-600 text-white px-3 py-1 rounded-md hover:bg-blue-700">
                                    <Save className="w-3 h-3" /> Save
                                </button>
                            </div>
                        ) : (
                            <p className="text-gray-600 dark:text-gray-400 italic">
                                {book.notes || "No notes yet..."}
                            </p>
                        )}
                    </div>

                    <div className="pt-4">
                        <button onClick={handleDelete} className="text-red-500 hover:text-red-700 text-sm flex items-center gap-1">
                            <Trash2 className="w-4 h-4" /> Delete Book
                        </button>
                    </div>
                </div>
            </div>

            {/* AI Features Section */}
            <div className="bg-gradient-to-br from-blue-50 to-sky-50 dark:from-gray-800 dark:to-gray-800/50 p-6 md:p-8 rounded-2xl border border-blue-100 dark:border-gray-700">
                <div className="flex items-center gap-2 mb-6">
                    <Sparkles className="w-6 h-6 text-blue-600 dark:text-amber-500" />
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white">AI Companion</h2>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mb-6">
                    <AIButton label="Summary" onClick={() => generateAIContent('summary')} />
                    <AIButton label="Who's this for?" onClick={() => generateAIContent('audience')} />
                    <AIButton label="Similar Books" onClick={() => generateAIContent('similar')} />
                    <AIButton label="Reading Tips" onClick={() => generateAIContent('tips')} />
                    <AIButton label="Explain like I'm 12" onClick={() => generateAIContent('explain')} />
                </div>

                <div className="min-h-[150px] bg-white dark:bg-gray-900 rounded-xl p-6 shadow-sm border border-gray-100 dark:border-gray-700 relative">
                    {loading ? (
                        <div className="absolute inset-0 flex items-center justify-center">
                            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                        </div>
                    ) : aiOutput ? (
                        <div className="animate-in fade-in slide-in-from-bottom-2 duration-300">
                            <h3 className="font-semibold text-blue-600 dark:text-blue-400 mb-2 capitalize">
                                {aiOutput.type.replace(/([A-Z])/g, ' $1').trim()}
                            </h3>
                            <p className="text-gray-700 dark:text-gray-300 whitespace-pre-line leading-relaxed">
                                {aiOutput.content}
                            </p>
                        </div>
                    ) : (
                        <div className="h-full flex flex-col items-center justify-center text-gray-400">
                            <Brain className="w-10 h-10 mb-2 opacity-50" />
                            <p>Select an option above to generate insights!</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

const AIButton = ({ label, onClick }) => (
    <button
        onClick={onClick}
        className="px-3 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-600 rounded-lg text-sm font-medium hover:border-blue-500 hover:text-blue-600 dark:hover:text-blue-400 transition-all shadow-sm hover:shadow"
    >
        {label}
    </button>
);

const EditButton = ({ onClick, isEditing }) => (
    <button onClick={onClick} className="text-xs text-blue-500 hover:underline ml-2">
        {isEditing ? 'Cancel' : 'Edit'}
    </button>
);

export default BookDetails;
