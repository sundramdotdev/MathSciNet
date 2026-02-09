import React from 'react';
import { VerticalTimeline, VerticalTimelineElement } from 'react-vertical-timeline-component';
import 'react-vertical-timeline-component/style.min.css';
import { BookOpen, FlaskConical, Target, Trophy } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const StudentRoadmap = () => {
    const { theme } = useTheme();

    // Dynamic styles based on theme
    const contentStyle = theme === 'dark'
        ? { background: 'rgba(30, 41, 59, 0.5)', color: '#fff', border: '1px solid rgba(255,255,255,0.1)' }
        : { background: '#fff', color: '#0f172a', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' };

    const contentArrowStyle = { borderRight: theme === 'dark' ? '7px solid rgba(30, 41, 59, 0.5)' : '7px solid #fff' };

    return (
        <section id="roadmap" className="py-20 bg-slate-50 dark:bg-math-dark transition-colors duration-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16 text-center">
                <h2 className="text-3xl md:text-5xl font-bold text-slate-900 dark:text-white mb-4">Your Journey to Success</h2>
                <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
                    A structured roadmap designed to take you from foundational understanding to competitive excellence.
                </p>
            </div>

            <VerticalTimeline lineColor={theme === 'dark' ? '#334155' : '#cbd5e1'}>
                <VerticalTimelineElement
                    className="vertical-timeline-element--work"
                    contentStyle={contentStyle}
                    contentArrowStyle={contentArrowStyle}
                    date="Year 1-2"
                    iconStyle={{ background: '#0d9488', color: '#fff' }}
                    icon={<BookOpen />}
                >
                    <h3 className="vertical-timeline-element-title text-xl font-bold">Foundation</h3>
                    <h4 className="vertical-timeline-element-subtitle text-math-teal mt-1">Class 9th & 10th</h4>
                    <p className="text-sm opacity-80 mt-2">
                        Building strong fundamentals in Math & Science. Early exposure to competitive patterns.
                    </p>
                </VerticalTimelineElement>

                <VerticalTimelineElement
                    className="vertical-timeline-element--work"
                    contentStyle={contentStyle}
                    contentArrowStyle={contentArrowStyle}
                    date="Year 3"
                    iconStyle={{ background: '#f59e0b', color: '#fff' }}
                    icon={<FlaskConical />}
                >
                    <h3 className="vertical-timeline-element-title text-xl font-bold">Concept Building</h3>
                    <h4 className="vertical-timeline-element-subtitle text-accent-gold mt-1">Class 11th - JEE/NEET</h4>
                    <p className="text-sm opacity-80 mt-2">
                        Deep dive into core concepts. Problem-solving workshops and specialized modules.
                    </p>
                </VerticalTimelineElement>

                <VerticalTimelineElement
                    className="vertical-timeline-element--work"
                    contentStyle={contentStyle}
                    contentArrowStyle={contentArrowStyle}
                    date="Year 4"
                    iconStyle={{ background: '#0d9488', color: '#fff' }}
                    icon={<Target />}
                >
                    <h3 className="vertical-timeline-element-title text-xl font-bold">Target Practice</h3>
                    <h4 className="vertical-timeline-element-subtitle text-math-teal mt-1">Class 12th - Final Lap</h4>
                    <p className="text-sm opacity-80 mt-2">
                        Crash courses, All India Test Series, and Board Exam rigor combined with competitive focus.
                    </p>
                </VerticalTimelineElement>

                <VerticalTimelineElement
                    className="vertical-timeline-element--work"
                    contentStyle={{ ...contentStyle, background: 'linear-gradient(135deg, #0d9488 0%, #0f172a 100%)', color: '#fff' }}
                    contentArrowStyle={{ borderRight: '7px solid #0d9488' }}
                    date="Goal Reached"
                    iconStyle={{ background: '#22c55e', color: '#fff' }}
                    icon={<Trophy />}
                >
                    <h3 className="vertical-timeline-element-title text-xl font-bold">Success</h3>
                    <h4 className="vertical-timeline-element-subtitle text-yellow-300 mt-1">Dream College</h4>
                    <p className="text-sm opacity-90 mt-2">
                        Achieving top ranks in JEE, NEET, and Boards. Alumni network induction.
                    </p>
                </VerticalTimelineElement>
            </VerticalTimeline>
        </section>
    );
};

export default StudentRoadmap;
