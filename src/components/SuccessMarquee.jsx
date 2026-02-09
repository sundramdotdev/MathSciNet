import React from 'react';
import Marquee from 'react-fast-marquee';
import { Trophy, Star } from 'lucide-react';

const achievements = [
    "Amit Kumar: 99.8%ile in JEE Mains 2025",
    "Priya Singh: AIR 450 in NEET 2025",
    "Rahul Verma: 98% in CBSE Class 12 Boards",
    "Sneha Gupta: Qualified for KVPY SA Stream",
    "Rohan Das: 100/100 in Mathematics (Class 10)",
    "New Batch for Class 11 (JEE/NEET) Starting Soon!",
];

const SuccessMarquee = () => {
    return (
        <div className="fixed top-0 w-full z-50 bg-math-teal text-white h-8 flex items-center overflow-hidden shadow-sm">
            <Marquee gradient={false} speed={40} pauseOnHover={true}>
                {achievements.map((item, index) => (
                    <div key={index} className="flex items-center mx-8 text-xs font-semibold tracking-wide">
                        {index % 2 === 0 ? <Trophy className="w-3 h-3 mr-2 text-yellow-300" /> : <Star className="w-3 h-3 mr-2 text-accent-gold" />}
                        {item}
                    </div>
                ))}
            </Marquee>
        </div>
    );
};

export default SuccessMarquee;
