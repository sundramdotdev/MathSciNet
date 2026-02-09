import React from 'react';
import { Play, Youtube } from 'lucide-react';
import { motion } from 'framer-motion';

const videos = [
    {
        id: 1,
        title: "Class 10th Math - Trigonometry One Shot",
        thumbnail: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&q=80&w=600",
        link: "https://www.youtube.com/"
    },
    {
        id: 2,
        title: "Physics - Laws of Motion Explained",
        thumbnail: "https://images.unsplash.com/photo-1636466497217-26a8cbeaf0aa?auto=format&fit=crop&q=80&w=600",
        link: "https://www.youtube.com/"
    },
    {
        id: 3,
        title: "Chemistry - Periodic Table Tricks",
        thumbnail: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&q=80&w=600",
        link: "https://www.youtube.com/"
    },
    {
        id: 4,
        title: "Biology - Life Processes Part 1",
        thumbnail: "https://images.unsplash.com/photo-1530210124550-912dc1381cb8?auto=format&fit=crop&q=80&w=600",
        link: "https://www.youtube.com/"
    }
];

const YouTubeShowcase = () => {
    return (
        <section className="py-24 bg-slate-100 dark:bg-math-blue transition-colors duration-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between mb-12">
                    <div>
                        <h2 className="text-3xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                            <Youtube className="h-8 w-8 text-red-500" />
                            Learn for Free
                        </h2>
                        <p className="text-slate-600 dark:text-gray-400 mt-2">High-quality lectures available on YouTube</p>
                    </div>
                    <a
                        href="https://www.youtube.com/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hidden sm:block text-math-teal hover:text-teal-600 dark:hover:text-teal-400 font-medium transition-colors"
                    >
                        Visit Channel →
                    </a>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {videos.map((video, index) => (
                        <motion.a
                            key={video.id}
                            href={video.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            whileHover={{ y: -5 }}
                            transition={{ delay: index * 0.1 }}
                            className="block group"
                        >
                            <div className="relative aspect-video rounded-xl overflow-hidden mb-4 bg-slate-200 dark:bg-gray-800 shadow-md">
                                <img
                                    src={video.thumbnail}
                                    alt={video.title}
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                />
                                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                                    <div className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center pl-1 group-hover:scale-110 transition-transform shadow-lg">
                                        <Play className="h-6 w-6 text-white" fill="currentColor" />
                                    </div>
                                </div>
                            </div>
                            <h3 className="text-slate-800 dark:text-white font-medium line-clamp-2 group-hover:text-math-teal transition-colors">
                                {video.title}
                            </h3>
                        </motion.a>
                    ))}
                </div>

                <div className="mt-8 text-center sm:hidden">
                    <a
                        href="https://www.youtube.com/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-math-teal font-medium"
                    >
                        Visit Channel →
                    </a>
                </div>
            </div>
        </section>
    );
};

export default YouTubeShowcase;
