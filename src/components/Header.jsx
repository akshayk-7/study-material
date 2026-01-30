const Header = () => {
    return (
        <header className="app-header">
            <div className="header-content">
                <div className="logo">
                    <h2>30 Days Of Python</h2>
                </div>
                <nav className="nav-links">
                    <a href="#home">Home</a>
                    <a href="#challenges">Challenges</a>
                    <a href="#flashcards" className="active">Flashcards</a>
                    <a href="#about">About</a>
                </nav>
            </div>
        </header>
    );
};

export default Header;
