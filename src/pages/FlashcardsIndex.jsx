import { Link } from 'react-router-dom';

const topics = [
    {
        id: 'python',
        title: 'Python',
        description: 'Learn Python basics, data types, functions, and more.',
        icon: 'fa-brands fa-python',
        color: '#306998'
    },
    {
        id: 'javascript',
        title: 'JavaScript',
        description: 'Master the language of the web, from variables to async/await.',
        icon: 'fa-brands fa-js',
        color: '#f7df1e'
    },
    {
        id: 'typescript',
        title: 'TypeScript',
        description: 'Level up with static typing and advanced TS features.',
        icon: 'fa-solid fa-code',
        color: '#007acc'
    }
];

const FlashcardsIndex = () => {
    return (
        <main className="index-page">
            <header className="index-header">
                <h1>Tech Flashcards</h1>
                <p>Interactive flashcards to help you learn and retain information more effectively.</p>

                <div className="search-filter">
                    <div className="search-bar">
                        <i className="fa-solid fa-magnifying-glass"></i>
                        <input type="text" placeholder="Search topics..." />
                    </div>
                    <select className="filter-dropdown">
                        <option value="all">All levels</option>
                        <option value="beginner">Beginner</option>
                        <option value="advanced">Advanced</option>
                    </select>
                </div>
            </header>

            <div className="topic-grid">
                {topics.map(topic => (
                    <div key={topic.id} className="topic-card">
                        <div className="topic-header" style={{ color: topic.color }}>
                            <i className={topic.icon}></i>
                        </div>
                        <h3>{topic.title}</h3>
                        <p>{topic.description}</p>
                        <Link to={`/flashcards/${topic.id}`} className="practice-link">
                            Start practicing <i className="fa-solid fa-arrow-right"></i>
                        </Link>
                    </div>
                ))}
            </div>
        </main>
    );
};

export default FlashcardsIndex;
