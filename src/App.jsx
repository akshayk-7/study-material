import { useState, useEffect } from 'react';
import Header from './components/Header';
import FlashcardSection from './components/FlashcardSection';
import flashcards from './data/flashcards.json';
import './styles.css';

function App() {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isFlipped, setIsFlipped] = useState(false);

    const handleNext = () => {
        if (currentIndex < flashcards.length - 1) {
            setCurrentIndex(currentIndex + 1);
            setIsFlipped(false); // Reset flip state on navigation
        }
    };

    const handlePrev = () => {
        if (currentIndex > 0) {
            setCurrentIndex(currentIndex - 1);
            setIsFlipped(false); // Reset flip state on navigation
        }
    };

    const handleFlip = () => {
        setIsFlipped(!isFlipped);
    };

    // Keyboard controls
    useEffect(() => {
        const handleKeyDown = (event) => {
            if (event.code === 'Space') {
                event.preventDefault(); // Prevent page scroll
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
    }, [currentIndex, isFlipped]); // Dependencies to ensure latest state

    return (
        <div className="app">
            <Header />
            <FlashcardSection
                flashcards={flashcards}
                currentIndex={currentIndex}
                onNext={handleNext}
                onPrev={handlePrev}
                onFlip={handleFlip}
                isFlipped={isFlipped}
            />
        </div>
    );
}

export default App;
