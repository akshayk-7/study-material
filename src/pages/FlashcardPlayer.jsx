import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import Flashcard from '../components/Flashcard';
import flashcardsData from '../data/flashcards.json';

const FlashcardPlayer = () => {
    const { topic } = useParams();
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isFlipped, setIsFlipped] = useState(false);
    const [soundEnabled, setSoundEnabled] = useState(true);

    // Filter flashcards by topic if data supports it, 
    // currently we use the same sample data for any topic as a placeholder
    const flashcards = flashcardsData;

    const handleNext = () => {
        if (currentIndex < flashcards.length - 1) {
            setCurrentIndex(currentIndex + 1);
            setIsFlipped(false);
        }
    };

    const handlePrev = () => {
        if (currentIndex > 0) {
            setCurrentIndex(currentIndex - 1);
            setIsFlipped(false);
        }
    };

    const handleFlip = () => {
        if (soundEnabled) {
            const audio = new Audio('data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmwhBSuBzvLZiTYIGGS57OihUBELTKXh8bllHAU2jdXvz3oqBSh+zPDckUALElyx6OyrWBUIQ5zd8sFuJAUuhM/z24k2Bhdjt+rpo1QTDEyn4/K4Yx0GN4/W8s16LAYnfMzv3Y9ACxNcr+ftrVoWCEGa3PLEcSYGLIHO8tiJOAcZY7fr6aRUEwxMp+PyvmwhBTiP1vLNeSsFKHzM8N2RQAsUXrTp66hVFApGnt/ywHAmBSuBzvLZiTYIGGS56+mjUhEMTKXh8bllHAU2jdXvz3oqBSh+zPDckUALElyx6OyrWBUIQ5zd8sFuJAUuhM/z24k2Bhdjt+rpo1QTDEyn4/K4Yx0GN4/W8s16LAYnfMzv3Y9ACxNcr+ftrVoWCEGa3PLEcSYGLIHO8tiJOAcZY7fr6aRUEwxMp+PyvmwhBTiP1vLNeSsFKHzM8N2RQAsUXrTp66hVFApGnt/ywHAmBSuBzvLZiTYIGGS56+mjUhEMTKXh8bllHAU2jdXvz3oqBSh+zPDckUALElyx6OyrWBUIQ5zd8sFuJAUuhM/z24k2Bhdjt+rpo1QTDEyn4/K4Yx0GN4/W8s16LAYnfMzv3Y9ACxNcr+ftrVoWCEGa3PLEcSYGLIHO8tiJOAcZY7fr6aRUEwxMp+PyvmwhBTiP1vLNeSsFKHzM8N2RQAsUXrTp66hVFApGnt/ywHAmBSuBzvLZiTYIGGS56+mjUhEMTKXh8bllHAU2jdXvz3oqBSh+zPDckUALElyx6OyrWBUIQ5zd8sFuJAUuhM/z24k2Bhdjt+rpo1QTDEyn4/K4Yx0GN4/W8s16LAYnfMzv3Y9ACxNcr+ftrVoWCEGa3PLEcSYGLIHO8tiJOAcZY7fr6aRUEwxMp+PyvmwhBTiP1vLNeSsFKHzM8N2RQAsUXrTp66hVFApGnt/ywHAmBSuBzvLZiTYIGGS56+mjUhEMTKXh8bllHAU2jdXvz3oqBSh+zPDckUALElyx6OyrWBUIQ5zd8sFuJAUuhM/z24k2Bhdjt+rpo1QTDEyn4/K4Yx0GN4/W8s16LAYnfMzv3Y9ACxNcr+ftrVoWCEGa3PLEcSYGLIHO8tiJOAcZY7fr6aRUEwxMp+PyvmwhBTiP1vLNeSsFKHzM8N2RQAsUXrTp66hVFApGnt/ywHAmBSuBzvLZiTYIGGS56+mjUhEMTKXh8bllHAU2jdXvz3oqBSh+zPDckUALElyx6OyrWBUIQ5zd8sFuJAUuhM/z24k2Bhdjt+rpo1QTDEyn4/K4Yx0GN4/W8s16LAYnfMzv3Y9ACxNcr+ftrVoWCEGa3PLEcSYGLIHO8tiJOAcZY7fr6aRUEwxMp+PyvmwhBTiP1vLNeSsFKHzM8N2RQAsUXrTp66hVFApGnt/ywHAmBSuBzvLZiTYIGGS56+mjUhEMTKXh8bllHAU2jdXvz3oqBSh+zPDckUALElyx6OyrWBUIQ5zd8sFuJAUuhM/z24k2Bhdjt+rpo1QTDEyn4/K4Yx0GN4/W8s16LAYnfMzv3Y9ACxNcr+ftrVoWCEGa3PLEcSYGLIHO8tiJOAcZY7fr6Q==');
            audio.currentTime = 0;
            audio.play().catch(() => { });
        }
        setIsFlipped(!isFlipped);
    };


    // Keyboard controls
    useEffect(() => {
        const handleKeyDown = (event) => {
            if (event.code === 'Space') {
                event.preventDefault();
                handleFlip();
            } else if (event.code === 'ArrowRight') {
                event.preventDefault();
                handleNext();
            } else if (event.code === 'ArrowLeft') {
                event.preventDefault();
                handlePrev();
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [currentIndex, isFlipped, soundEnabled]);

    const currentCard = flashcards[currentIndex];
    const progress = ((currentIndex + 1) / flashcards.length) * 100;

    return (
        <div className="player-page">
            <section className="flashcard-section">
                {/* Top Controls - Absolute Positioned */}
                <div className="progress-badge">
                    {currentIndex + 1} of {flashcards.length}
                </div>
                <div className="icon-buttons">
                    <Link to="/flashcards" className="icon-btn" aria-label="Go back to topics">
                        <i className="fa-solid fa-house"></i>
                    </Link>
                    <button
                        className={`icon-btn ${soundEnabled ? 'active' : ''}`}
                        onClick={() => setSoundEnabled(!soundEnabled)}
                        aria-label="Toggle sound"
                    >
                        <i className={`fa-solid ${soundEnabled ? 'fa-volume-high' : 'fa-volume-xmark'}`}></i>
                    </button>
                </div>

                <div className="flashcard-section-content">

                    <div className="flashcard-wrapper">
                        <Flashcard key={currentCard.id} flashcard={currentCard} onFlip={handleFlip} isFlipped={isFlipped} />
                    </div>

                    <div className="progress-bar-container">
                        <div className="progress-bar">
                            <div className="progress-bar-fill" style={{ width: `${progress}%` }}></div>
                        </div>
                    </div>

                    <div className="nav-controls">
                        <button className="nav-btn-large prev" onClick={handlePrev} disabled={currentIndex === 0}>
                            ← Previous
                        </button>
                        <button className="nav-btn-large flip" onClick={handleFlip}>
                            Flip Card
                        </button>
                        <button className="nav-btn-large next" onClick={handleNext} disabled={currentIndex === flashcards.length - 1}>
                            Next →
                        </button>
                    </div>

                    <p className="keyboard-hints">
                        Use <strong>Space</strong> to flip, <strong>Left/Right Arrows</strong> to navigate
                    </p>
                </div>
            </section>
        </div>
    );
};

export default FlashcardPlayer;
