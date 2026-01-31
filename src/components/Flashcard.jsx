import { useState } from 'react';

const Flashcard = ({ flashcard, onFlip, isFlipped }) => {
    const [localFlip, setLocalFlip] = useState(false);

    // Use controlled flip state if provided, otherwise use local state
    const flip = isFlipped !== undefined ? isFlipped : localFlip;

    const handleClick = () => {
        if (onFlip) {
            onFlip();
        } else {
            setLocalFlip(!localFlip);
        }
    };

    return (
        <div className="flashcard-container" onClick={handleClick}>
            <div className={`flashcard ${flip ? 'flipped' : ''}`}>
                <div className="card-face card-front">
                    {flashcard.question}
                </div>
                <div className="card-face card-back">
                    {flashcard.answer}
                </div>
            </div>
        </div>
    );
};

export default Flashcard;
