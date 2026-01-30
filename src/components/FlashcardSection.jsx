import { useState, useEffect } from 'react';
import Flashcard from '../Flashcard';

const FlashcardSection = ({
    flashcards,
    currentIndex,
    onNext,
    onPrev,
    onFlip,
    isFlipped
}) => {
    const [soundEnabled, setSoundEnabled] = useState(true);
    const [audio] = useState(() => {
        // Create a simple beep sound using data URL
        // In production, replace with actual page-turn.mp3
        const audio = new Audio();
        // Using a short silent audio as placeholder - you can replace with actual sound file
        audio.src = 'data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmwhBSuBzvLZiTYIGGS57OihUBELTKXh8bllHAU2jdXvz3oqBSh+zPDckUALElyx6OyrWBUIQ5zd8sFuJAUuhM/z24k2Bhdjt+rpo1QTDEyn4/K4Yx0GN4/W8s16LAYnfMzv3Y9ACxNcr+ftrVoWCEGa3PLEcSYGLIHO8tiJOAcZY7fr6aRUEwxMp+PyvmwhBTiP1vLNeSsFKHzM8N2RQAsUXrTp66hVFApGnt/ywHAmBSuBzvLZiTYIGGS56+mjUhEMTKXh8bllHAU2jdXvz3oqBSh+zPDckUALElyx6OyrWBUIQ5zd8sFuJAUuhM/z24k2Bhdjt+rpo1QTDEyn4/K4Yx0GN4/W8s16LAYnfMzv3Y9ACxNcr+ftrVoWCEGa3PLEcSYGLIHO8tiJOAcZY7fr6aRUEwxMp+PyvmwhBTiP1vLNeSsFKHzM8N2RQAsUXrTp66hVFApGnt/ywHAmBSuBzvLZiTYIGGS56+mjUhEMTKXh8bllHAU2jdXvz3oqBSh+zPDckUALElyx6OyrWBUIQ5zd8sFuJAUuhM/z24k2Bhdjt+rpo1QTDEyn4/K4Yx0GN4/W8s16LAYnfMzv3Y9ACxNcr+ftrVoWCEGa3PLEcSYGLIHO8tiJOAcZY7fr6aRUEwxMp+PyvmwhBTiP1vLNeSsFKHzM8N2RQAsUXrTp66hVFApGnt/ywHAmBSuBzvLZiTYIGGS56+mjUhEMTKXh8bllHAU2jdXvz3oqBSh+zPDckUALElyx6OyrWBUIQ5zd8sFuJAUuhM/z24k2Bhdjt+rpo1QTDEyn4/K4Yx0GN4/W8s16LAYnfMzv3Y9ACxNcr+ftrVoWCEGa3PLEcSYGLIHO8tiJOAcZY7fr6aRUEwxMp+PyvmwhBTiP1vLNeSsFKHzM8N2RQAsUXrTp66hVFApGnt/ywHAmBSuBzvLZiTYIGGS56+mjUhEMTKXh8bllHAU2jdXvz3oqBSh+zPDckUALElyx6OyrWBUIQ5zd8sFuJAUuhM/z24k2Bhdjt+rpo1QTDEyn4/K4Yx0GN4/W8s16LAYnfMzv3Y9ACxNcr+ftrVoWCEGa3PLEcSYGLIHO8tiJOAcZY7fr6aRUEwxMp+PyvmwhBTiP1vLNeSsFKHzM8N2RQAsUXrTp66hVFApGnt/ywHAmBSuBzvLZiTYIGGS56+mjUhEMTKXh8bllHAU2jdXvz3oqBSh+zPDckUALElyx6OyrWBUIQ5zd8sFuJAUuhM/z24k2Bhdjt+rpo1QTDEyn4/K4Yx0GN4/W8s16LAYnfMzv3Y9ACxNcr+ftrVoWCEGa3PLEcSYGLIHO8tiJOAcZY7fr6Q==';
        return audio;
    });

    const handleFlip = () => {
        if (soundEnabled && audio) {
            audio.currentTime = 0; // Reset to prevent overlap
            audio.play().catch(err => console.log('Audio play failed:', err));
        }
        onFlip();
    };

    const toggleSound = () => {
        setSoundEnabled(!soundEnabled);
    };

    const currentCard = flashcards[currentIndex];
    const progress = ((currentIndex + 1) / flashcards.length) * 100;

    return (
        <section className="flashcard-section">
            <div className="flashcard-section-content">
                {/* Top Controls */}
                <div className="top-controls">
                    <div className="progress-badge">
                        {currentIndex + 1} of {flashcards.length}
                    </div>
                    <div className="icon-buttons">
                        <button className="icon-btn" aria-label="Home">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
                                <polyline points="9 22 9 12 15 12 15 22"></polyline>
                            </svg>
                        </button>
                        <button
                            className={`icon-btn ${soundEnabled ? 'active' : ''}`}
                            onClick={toggleSound}
                            aria-label="Toggle sound"
                        >
                            {soundEnabled ? (
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
                                    <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"></path>
                                </svg>
                            ) : (
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
                                    <line x1="23" y1="9" x2="17" y2="15"></line>
                                    <line x1="17" y1="9" x2="23" y2="15"></line>
                                </svg>
                            )}
                        </button>
                    </div>
                </div>

                {/* Flashcard */}
                <div className="flashcard-wrapper">
                    <Flashcard
                        key={currentCard.id}
                        flashcard={currentCard}
                        onFlip={handleFlip}
                        isFlipped={isFlipped}
                    />
                </div>

                {/* Progress Bar */}
                <div className="progress-bar-container">
                    <div className="progress-bar">
                        <div className="progress-bar-fill" style={{ width: `${progress}%` }}></div>
                    </div>
                </div>

                {/* Navigation Buttons */}
                <div className="nav-controls">
                    <button
                        className="nav-btn-large prev"
                        onClick={onPrev}
                        disabled={currentIndex === 0}
                    >
                        ← Previous
                    </button>

                    <button
                        className="nav-btn-large flip"
                        onClick={handleFlip}
                    >
                        Flip Card
                    </button>

                    <button
                        className="nav-btn-large next"
                        onClick={onNext}
                        disabled={currentIndex === flashcards.length - 1}
                    >
                        Next →
                    </button>
                </div>
            </div>
        </section>
    );
};

export default FlashcardSection;
