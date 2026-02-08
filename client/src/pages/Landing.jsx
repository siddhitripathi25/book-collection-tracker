import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Book, Sparkles, Brain } from 'lucide-react';
import { motion } from 'framer-motion';

const Landing = () => {
    return (
        <div className="flex flex-col items-center justify-center min-h-[80vh] text-center">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="max-w-3xl px-4"
            >
                <div className="mb-6 flex justify-center">
                    <div className="p-3 bg-blue-100 dark:bg-blue-900/50 rounded-2xl">
                        <Book className="w-12 h-12 text-blue-600 dark:text-blue-400" />
                    </div>
                </div>

                <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-sky-600 dark:from-blue-400 dark:to-sky-400">
                    Track books. Read smarter.
                </h1>

                <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-10 leading-relaxed">
                    Your personal AI-powered reading companion. Organize your library, get tailored recommendations, and discover your next favorite book.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center mb-20">
                    <Link
                        to="/dashboard"
                        className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-semibold text-lg flex items-center justify-center gap-2 transition-transform hover:scale-105"
                    >
                        Start Tracking <ArrowRight className="w-5 h-5" />
                    </Link>
                    <Link
                        to="/ai-features"
                        className="px-8 py-4 bg-white dark:bg-gray-800 text-gray-900 dark:text-white border border-gray-200 dark:border-gray-700 hover:border-blue-500 dark:hover:border-blue-500 rounded-xl font-semibold text-lg flex items-center justify-center gap-2 transition-all hover:shadow-lg"
                    >
                        <Sparkles className="w-5 h-5 text-amber-500" /> Explore AI Features
                    </Link>
                </div>

                {/* Feature Grid */}
                <div className="grid md:grid-cols-3 gap-8 text-left">
                    <FeatureCard
                        icon={<Book className="w-6 h-6 text-blue-500" />}
                        title="Smart Library"
                        description="Organize your collection effortlessly. Track what you've read and what's next."
                    />
                    <FeatureCard
                        icon={<Brain className="w-6 h-6 text-sky-500" />}
                        title="AI Insights"
                        description="Get personalized reading stats and habits analysis to become a better reader."
                    />
                    <FeatureCard
                        icon={<Sparkles className="w-6 h-6 text-amber-500" />}
                        title="Tailored Picks"
                        description="Never wonder what to read next. Let AI suggest books based on your mood."
                    />
                </div>
            </motion.div>
        </div>
    );
};

const FeatureCard = ({ icon, title, description }) => (
    <div className="p-6 bg-white dark:bg-gray-800/50 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm hover:shadow-md transition-shadow">
        <div className="mb-4">{icon}</div>
        <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-gray-100">{title}</h3>
        <p className="text-gray-600 dark:text-gray-400">{description}</p>
    </div>
);

export default Landing;
