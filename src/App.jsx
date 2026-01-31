import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
// import Header from './components/Header';
import Home from './pages/Home';
import FlashcardsIndex from './pages/FlashcardsIndex';
import FlashcardPlayer from './pages/FlashcardPlayer';
import Navbar from './components/Navbar';
import './index.css';

function App() {
    return (
        <Router>
            <div className="min-h-screen bg-[#f8f9fc] app">
                <Navbar />
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/flashcards" element={<FlashcardsIndex />} />
                    <Route path="/flashcards/:topic" element={<FlashcardPlayer />} />
                </Routes>
            </div>
        </Router>
    );
}

export default App;
