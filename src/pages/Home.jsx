import { Link } from 'react-router-dom';

const Home = () => {
    return (
        <main className="home-page">
            <section className="hero">
                <h1>Interactive Learning Tools</h1>
                <p>Enhance your skills with our curated study materials and interactive exercises.</p>
            </section>

            <div className="card-grid">
                <div className="feature-card">
                    <div className="card-icon">
                        <i className="fa-solid fa-book-open"></i>
                    </div>
                    <h3>Study Materials</h3>
                    <p>Master Python, JavaScript, and more through interactive 3D flashcards designed for rapid recall and deep understanding.</p>
                    <Link to="/flashcards" className="primary-btn">
                        View flashcards
                    </Link>
                </div>
            </div>
        </main>
    );
};

export default Home;
