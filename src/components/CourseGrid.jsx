import React from 'react';
import { courses } from '../data/courses';
import { BookOpen, Award, Atom, Target, ExternalLink, ArrowUpRight, GraduationCap } from 'lucide-react';
import { motion } from 'framer-motion';

const iconMap = {
    GraduationCap,
    BookOpen,
    Award,
    Atom,
    Target
};

const CourseGrid = () => {
    return (
        <section id="courses" className="py-24 bg-white dark:bg-navy-800 transition-colors duration-300 relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold text-slate-900 dark:text-white mb-4">Our Premium Courses</h2>
                    <p className="text-slate-600 dark:text-gray-400 max-w-2xl mx-auto">
                        Structured learning paths designed for academic excellence and competitive success.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {courses.map((course, index) => {
                        const Icon = iconMap[course.icon] || BookOpen;
                        return (
                            <motion.div
                                key={course.id}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="relative bg-slate-50 dark:bg-navy-700/50 backdrop-blur-sm border border-slate-200 dark:border-white/10 rounded-2xl p-6 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group overflow-hidden"
                            >
                                {/* Hover Gradient Overlay */}
                                <div className="absolute inset-0 bg-gradient-to-br from-math-teal/0 to-math-teal/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

                                <div className="h-12 w-12 bg-math-teal/10 dark:bg-math-teal/20 rounded-xl flex items-center justify-center text-math-teal mb-6 group-hover:scale-110 transition-transform">
                                    <Icon className="h-6 w-6" />
                                </div>

                                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">{course.title}</h3>
                                <p className="text-slate-500 dark:text-gray-400 text-sm mb-4 min-h-[40px] leading-relaxed">{course.description}</p>

                                <div className="space-y-2 mb-8 text-sm text-slate-600 dark:text-gray-300">
                                    {course.features.map((feature, idx) => (
                                        <div key={idx} className="flex items-center gap-2">
                                            <div className="w-1.5 h-1.5 rounded-full bg-accent-gold" />
                                            {feature}
                                        </div>
                                    ))}
                                </div>

                                <div className="flex items-center justify-between mt-auto">
                                    <span className="text-2xl font-bold text-slate-900 dark:text-white">{course.price}</span>
                                    <a
                                        href={course.buyLink}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center gap-2 px-4 py-2 bg-slate-900 dark:bg-math-teal hover:bg-slate-800 dark:hover:bg-teal-600 text-white rounded-lg text-sm font-medium transition-all shadow-md hover:shadow-lg"
                                    >
                                        Buy Notes
                                        <ArrowUpRight className="h-4 w-4" />
                                    </a>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default CourseGrid;
