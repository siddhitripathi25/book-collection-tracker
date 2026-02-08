import React, { createContext, useContext, useState, useEffect } from 'react';

const BookContext = createContext();

export const useBooks = () => useContext(BookContext);

export const BookProvider = ({ children }) => {
    // Load initial state from localStorage
    const [books, setBooks] = useState(() => {
        const saved = localStorage.getItem('booknest_books');
        if (saved) return JSON.parse(saved);

        // Seed Data for new users
        return [
            { id: '1', title: 'Atomic Habits', author: 'James Clear', genre: 'Self-Help', status: 'Read', rating: 5, dateAdded: new Date().toISOString(), notes: 'Build good habits, break bad ones.' },
            { id: '2', title: 'The Great Gatsby', author: 'F. Scott Fitzgerald', genre: 'Fiction', status: 'Reading', rating: 0, dateAdded: new Date().toISOString(), notes: 'Classic American novel.' },
            { id: '3', title: 'Deep Work', author: 'Cal Newport', genre: 'Productivity', status: 'Wishlist', rating: 0, dateAdded: new Date().toISOString(), notes: 'Rules for focused success.' },
            { id: '4', title: 'Project Hail Mary', author: 'Andy Weir', genre: 'Sci-Fi', status: 'Read', rating: 5, dateAdded: new Date().toISOString(), notes: 'Amazing space survival story!' }
        ];
    });

    const [user, setUser] = useState(() => {
        const saved = localStorage.getItem('booknest_user');
        return saved ? JSON.parse(saved) : { name: 'Reader', readingGoal: 12, theme: 'light' };
    });

    // Save to localStorage whenever state changes
    useEffect(() => {
        localStorage.setItem('booknest_books', JSON.stringify(books));
    }, [books]);

    useEffect(() => {
        localStorage.setItem('booknest_user', JSON.stringify(user));
        // Apply theme
        if (user.theme === 'dark') {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    }, [user]);

    // Book Actions
    const addBook = (book) => {
        setBooks(prev => [...prev, { ...book, id: Date.now().toString(), dateAdded: new Date().toISOString() }]);
    };

    const updateBook = (id, updatedFields) => {
        setBooks(prev => prev.map(book => book.id === id ? { ...book, ...updatedFields } : book));
    };

    const deleteBook = (id) => {
        setBooks(prev => prev.filter(book => book.id !== id));
    };

    // User Actions
    const updateUser = (updates) => {
        setUser(prev => ({ ...prev, ...updates }));
    };

    const toggleTheme = () => {
        updateUser({ theme: user.theme === 'light' ? 'dark' : 'light' });
    };

    // Stats Calculation
    const getStats = () => {
        const total = books.length;
        const read = books.filter(b => b.status === 'Read').length;
        const reading = books.filter(b => b.status === 'Reading').length;
        const wishlist = books.filter(b => b.status === 'Wishlist').length;
        return { total, read, reading, wishlist };
    };

    return (
        <BookContext.Provider value={{
            books,
            user,
            addBook,
            updateBook,
            deleteBook,
            updateUser,
            toggleTheme,
            getStats
        }}>
            {children}
        </BookContext.Provider>
    );
};
