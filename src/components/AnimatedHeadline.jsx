import React, { useState, useEffect } from 'react';

const PHRASES = [
    'FullStack Students',
    'Data Science Students',
    ' DevOps Students',
    ' Python Students',
    'Data Analatics Students'
];

const AnimatedHeadline = () => {
    // index tracks which phrase from the PHRASES array is currently active
    const [index, setIndex] = useState(0);

    /**
     * Animation Logic:
     * - Every 3000ms (3s), the index is incremented to show the next phrase.
     * - The transition duration is set to 300ms in Tailwind (duration-300).
     * - The phrases are absolutely positioned within a relative container to prevent layout jumps.
     * - 'will-change' is used to optimize the transform/opacity transitions for a smoother feel.
     */
    useEffect(() => {
        const timer = setInterval(() => {
            setIndex((prevIndex) => (prevIndex + 1) % PHRASES.length);
        }, 3000);

        return () => clearInterval(timer);
    }, []);

    return (
        <h1 className="text-[56px] md:text-[72px] font-extrabold text-white leading-[1.05] tracking-tight z-10 relative">
            <span className="block mb-4 opacity-90">The Interactive Learning Platform For </span>
            <div className="relative h-[1.25em] overflow-hidden">
                {PHRASES.map((phrase, i) => (
                    <span
                        key={phrase}
                        className={`
                            absolute left-0 top-0 w-full text-[#3B82F6] transition-all duration-300 ease-[cubic-bezier(0.2,0,0,1)] will-change-[transform,opacity]
                            ${i === index
                                ? 'opacity-100 translate-y-0'
                                : 'opacity-0 translate-y-8 pointer-events-none'
                            }
                        `}
                    >
                        {phrase}
                    </span>
                ))}
            </div>
        </h1>
    );
};

export default AnimatedHeadline;
