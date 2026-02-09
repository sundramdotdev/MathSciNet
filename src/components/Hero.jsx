import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Download } from 'lucide-react';

const Particle = ({ delay, x, y, symbol }) => (
    <motion.div
        initial={{ opacity: 0, scale: 0, x, y }}
        animate={{
            opacity: [0, 0.4, 0],
            scale: [0.5, 1.2, 0.5],
            y: y - 100
        }}
        transition={{
            duration: Math.random() * 5 + 5,
            repeat: Infinity,
            delay,
            ease: "linear"
        }}
        className="absolute text-slate-300 dark:text-slate-600 font-serif text-2xl md:text-4xl pointer-events-none select-none z-0"
    >
        {symbol}
    </motion.div>
);

const Hero = () => {
    const particles = useMemo(() => {
        const symbols = ['π', '∑', '∫', '∆', '∞', 'θ', '√', 'λ', 'Ω', 'μ'];
        return Array.from({ length: 20 }).map((_, i) => ({
            id: i,
            symbol: symbols[Math.floor(Math.random() * symbols.length)],
            delay: Math.random() * 5,
            x: Math.random() * 100 + '%', // Random horizontal position 0-100%
            y: Math.random() * 500 + 200, // Start from lower down
        }));
    }, []);

    return (
        <div className="relative min-h-screen flex items-center justify-center pt-24 pb-12 overflow-hidden bg-slate-50 dark:bg-math-dark transition-colors duration-300">

            {/* Background Math Grid */}
            <div className="absolute inset-0 z-0">
                <div className="absolute inset-0 opacity-10 dark:opacity-20 math-pattern" />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-slate-50/50 dark:via-math-dark/50 to-slate-50 dark:to-math-dark" />
            </div>

            {/* Floating Particles */}
            {particles.map((p) => (
                <Particle key={p.id} {...p} />
            ))}

            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <span className="inline-block py-1 px-3 rounded-full bg-math-teal/10 dark:bg-math-teal/20 text-math-teal border border-math-teal/20 text-sm font-semibold tracking-wide mb-6">
                        Admissions Open for 2026-27
                    </span>
                    <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-slate-900 dark:text-white mb-6 tracking-tight">
                        Master Concepts for <br className="hidden md:block" />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-math-teal to-accent-gold">JEE, NEET & Boards</span>
                    </h1>
                    <p className="text-lg md:text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto mb-10">
                        Experience the perfect blend of Offline discipline and Online flexibility.
                        Join the "Next-Gen" of learning at MathSciNet.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <button className="w-full sm:w-auto px-8 py-4 bg-accent-gold hover:bg-yellow-500 text-slate-900 font-bold rounded-xl transition-all shadow-lg hover:shadow-accent-gold/20 flex items-center justify-center gap-2 group">
                            Join Offline Batch
                            <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                        </button>
                        <button className="w-full sm:w-auto px-8 py-4 bg-white/50 dark:bg-white/10 hover:bg-white/80 dark:hover:bg-white/20 text-slate-900 dark:text-white font-semibold rounded-xl backdrop-blur-sm transition-all flex items-center justify-center gap-2 border border-slate-200 dark:border-white/10 shadow-sm">
                            <Download className="h-5 w-5" />
                            Download Modules
                        </button>
                    </div>
                </motion.div>

                {/* Abstract Glow Effect */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5, duration: 1 }}
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -z-10 w-full h-full max-w-4xl max-h-4xl pointer-events-none"
                >
                    <div className="absolute top-0 right-0 w-64 h-64 bg-math-teal/10 dark:bg-math-teal/20 rounded-full blur-3xl mix-blend-screen animate-pulse" />
                    <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent-gold/10 dark:bg-accent-gold/20 rounded-full blur-3xl mix-blend-screen" />
                </motion.div>
            </div>
        </div>
    );
};

export default Hero;
