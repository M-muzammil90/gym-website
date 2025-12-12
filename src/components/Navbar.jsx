import React, { useState, useEffect } from 'react';

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navStyles = {
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        zIndex: 1000,
        transition: 'all 0.3s ease',
        background: scrolled ? 'rgba(10, 10, 10, 0.8)' : 'transparent',
        backdropFilter: scrolled ? 'blur(10px)' : 'none',
        borderBottom: scrolled ? '1px solid var(--border-glass)' : 'none',
        padding: scrolled ? '15px 0' : '25px 0',
    };

    const linkStyles = {
        color: 'var(--text-light)',
        textDecoration: 'none',
        fontFamily: 'var(--font-display)',
        fontWeight: 600,
        fontSize: '0.9rem',
        textTransform: 'uppercase',
        marginLeft: '30px',
        transition: 'color 0.3s',
        letterSpacing: '1px',
        padding: '5px 0',
        position: 'relative',
    };

    return (
        <nav style={navStyles}>
            <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <a href="#" style={{
                    fontSize: '1.8rem',
                    fontWeight: 900,
                    color: '#fff',
                    textDecoration: 'none',
                    fontFamily: 'var(--font-display)',
                    letterSpacing: '2px',
                    fontStyle: 'italic'
                }}>
                    IRON<span style={{ color: 'var(--primary)' }}>GYM</span>
                </a>

                {/* Desktop Menu */}
                <div className="desktop-menu" style={{ display: window.innerWidth > 768 ? 'flex' : 'none', alignItems: 'center' }}>
                    {['Home', 'About', 'Classes', 'Trainers', 'Pricing'].map((item) => (
                        <a key={item} href={`#${item.toLowerCase()}`} className="nav-link" style={linkStyles}
                            onMouseEnter={(e) => e.target.style.color = 'var(--primary)'}
                            onMouseLeave={(e) => e.target.style.color = 'var(--text-light)'}>
                            {item}
                        </a>
                    ))}
                    <a href="#join" className="btn btn-primary" style={{ marginLeft: '30px', padding: '10px 24px', fontSize: '0.9rem' }}>
                        Join Now
                    </a>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
