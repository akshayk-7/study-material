const Header = () => {
    return (
        <header className="app-header">
            <div className="header-content">
                <div className="logo">
                    <h2>30 Days Of Python</h2>
                </div>
                <nav className="nav-links">
                    <a href="#home">
                        <i className="fa-solid fa-house"></i>
                        <span>Home</span>
                    </a>
                    <a href="#challenges">
                        <i className="fa-solid fa-bolt"></i>
                        <span>Challenges</span>
                    </a>
                    <a href="#flashcards" className="active">
                        <i className="fa-solid fa-book-open"></i>
                        <span>Flashcards</span>
                    </a>
                    <a href="#about">
                        <i className="fa-solid fa-circle-info"></i>
                        <span>About</span>
                    </a>
                </nav>
            </div>
        </header>
    );
};

export default Header;
