import React, { useState } from 'react';
import { useBooks } from '../context/BookContext';
import axios from 'axios';
import { Sparkles, Clock, Smile, Book } from 'lucide-react';

const AIFeatures = () => {
    const { books } = useBooks();
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState(null);
    const [activeFeature, setActiveFeature] = useState(null);

    const handleGenerate = async (feature, prompt) => {
        setLoading(true);
        setActiveFeature(feature);
        setResult(null);
        try {
            const context = {
                userBooks: books.map(b => b.title),
                count: books.length
            };

            const response = await axios.post('http://localhost:5000/ai/generate', {
                prompt,
                context
            });
            setResult(response.data.result);
        } catch (error) {
            console.error(error);
            setResult("Could not connect to AI service.");
        } finally {
            setLoading(false);
        }
    };

    const features = [
        {
            id: 'next-read',
            title: 'What Should I Read Next?',
            icon: Book,
            description: "Based on your current library, get a personalized recommendation.",
            prompt: "Based on the list of books I have, suggest one book I should read next and explain why in 2 sentences.",
            color: "bg-blue-500"
        },
        {
            id: 'mood',
            title: 'Mood Matcher',
            icon: Smile,
            description: "Feeling happy, sad, or adventurous? Find a book to match.",
            prompt: "Suggest a book for someone who is feeling adventurous and wants to explore new worlds. Provide 2 options.",
            color: "bg-pink-500"
        },
        {
            id: 'estimator',
            title: 'Reading Time Estimator',
            icon: Clock,
            description: "Estimate how long it will take to finish your current read.",
            prompt: "Estimate how long it takes to read an average 300-page book for a beginner reader, and give 3 tips to read faster.",
            color: "bg-amber-500"
        },
    ];

    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            <div className="text-center max-w-2xl mx-auto">
                <h1 className="text-4xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-blue-500 to-sky-600">AI Studio</h1>
                <p className="text-gray-600 dark:text-gray-300">
                    Unlock the power of AI to enhance your reading journey. Select a tool below to get started.
                </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
                {features.map(feature => (
                    <button
                        key={feature.id}
                        onClick={() => handleGenerate(feature.id, feature.prompt)}
                        className={`text-left p-6 rounded-2xl border transition-all duration-300 group
                            ${activeFeature === feature.id
                                ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/30 ring-1 ring-blue-500'
                                : 'border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 hover:border-blue-300 dark:hover:border-blue-700 hover:shadow-lg'
                            }`}
                    >
                        <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 text-white ${feature.color} shadow-lg group-hover:scale-110 transition-transform`}>
                            <feature.icon className="w-6 h-6" />
                        </div>
                        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">{feature.title}</h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400">{feature.description}</p>
                    </button>
                ))}
            </div>

            {/* Results Area */}
            <div className="max-w-3xl mx-auto">
                <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 border border-gray-100 dark:border-gray-700 shadow-xl min-h-[200px] relative overflow-hidden">
                    {/* Decorative background elements */}
                    <div className="absolute top-0 right-0 p-10 opacity-5">
                        <Sparkles className="w-32 h-32" />
                    </div>

                    {loading ? (
                        <div className="flex flex-col items-center justify-center h-full py-10">
                            <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-600 mb-4"></div>
                            <p className="text-gray-500 animate-pulse">Consulting the digital oracle...</p>
                        </div>
                    ) : result ? (
                        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 relative z-10">
                            <h3 className="text-lg font-semibold text-blue-600 dark:text-blue-400 mb-4 flex items-center gap-2">
                                <Sparkles className="w-5 h-5" /> AI Suggestion
                            </h3>
                            <div className="prose dark:prose-invert max-w-none">
                                <p className="text-lg leading-relaxed whitespace-pre-line">{result}</p>
                            </div>
                        </div>
                    ) : (
                        <div className="flex flex-col items-center justify-center h-full py-10 text-gray-400 text-center">
                            <Sparkles className="w-12 h-12 mb-3 opacity-20" />
                            <p>Select a feature above to see magic happen!</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default AIFeatures;
