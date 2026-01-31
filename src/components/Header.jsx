import { NavLink } from 'react-router-dom';

const Header = () => {
    return (
        <header className="app-header">
            <div className="header-content">
                <div className="logo">
                    <NavLink to="/">
                        <h2>30 Days Of Python</h2>
                    </NavLink>
                </div>
                <nav className="nav-links">
                    <NavLink to="/" end>
                        <i className="fa-solid fa-house"></i>
                        <span>Home</span>
                    </NavLink>
                    <NavLink to="/challenges">
                        <i className="fa-solid fa-bolt"></i>
                        <span>Challenges</span>
                    </NavLink>
                    <NavLink to="/flashcards">
                        <i className="fa-solid fa-book-open"></i>
                        <span>Flashcards</span>
                    </NavLink>
                    <NavLink to="/about">
                        <i className="fa-solid fa-circle-info"></i>
                        <span>About</span>
                    </NavLink>
                </nav>
            </div>
        </header>
    );
};

export default Header;
