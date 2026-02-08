import React, { useState } from 'react';
import { useBooks } from '../context/BookContext';
import { useToast } from '../context/ToastContext';
import { Save, User, Trash2 } from 'lucide-react';

const Settings = () => {
    const { user, updateUser, books, toggleTheme } = useBooks();
    const { addToast } = useToast();
    const [name, setName] = useState(user.name);
    const [goal, setGoal] = useState(user.readingGoal);

    const handleSave = () => {
        updateUser({ name, readingGoal: Number(goal) });
        addToast('Settings saved successfully!');
    };

    const handleClearData = () => {
        if (window.confirm("DANGER: This will delete all your books and reset your data. Are you sure?")) {
            localStorage.clear();
            window.location.reload();
        }
    };

    return (
        <div className="max-w-2xl mx-auto space-y-8 animate-in fade-in duration-500">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Settings</h1>

            {/* Profile Section */}
            <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl border border-gray-100 dark:border-gray-700 shadow-sm">
                <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
                        <User className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                    </div>
                    <h2 className="text-xl font-bold">Profile & Goals</h2>
                </div>

                <div className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium mb-1">Display Name</label>
                        <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="w-full p-3 rounded-lg border dark:bg-gray-700 dark:border-gray-600"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-1">Annual Reading Goal (Books)</label>
                        <input
                            type="number"
                            value={goal}
                            onChange={(e) => setGoal(e.target.value)}
                            className="w-full p-3 rounded-lg border dark:bg-gray-700 dark:border-gray-600"
                        />
                    </div>
                    <button
                        onClick={handleSave}
                        className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium flex items-center gap-2 transition-colors"
                    >
                        <Save className="w-4 h-4" /> Save Changes
                    </button>
                </div>
            </div>

            {/* Danger Zone */}
            <div className="bg-red-50 dark:bg-red-900/20 p-6 rounded-2xl border border-red-100 dark:border-red-900/50">
                <h2 className="text-xl font-bold text-red-700 dark:text-red-400 mb-2">Danger Zone</h2>
                <p className="text-sm text-red-600 dark:text-red-300 mb-4">
                    Once you delete your data, there is no going back. Please be certain.
                </p>
                <button
                    onClick={handleClearData}
                    className="px-4 py-2 bg-white border border-red-200 text-red-600 hover:bg-red-50 rounded-lg font-medium flex items-center gap-2 transition-colors"
                >
                    <Trash2 className="w-4 h-4" /> Clear All Data
                </button>
            </div>
        </div>
    );
};

export default Settings;
