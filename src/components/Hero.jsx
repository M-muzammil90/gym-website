import React from 'react';

const Hero = () => {
    const heroStyles = {
        height: '100vh',
        width: '100%',
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.8)), url("https://images.unsplash.com/photo-1534438327276-14e5300c3a48?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        textAlign: 'center',
        paddingTop: '60px' // For navbar offset
    };

    const overlayGradient = {
        position: 'absolute',
        bottom: 0,
        left: 0,
        width: '100%',
        height: '150px',
        background: 'linear-gradient(to top, var(--bg-dark), transparent)',
        zIndex: 1
    };

    return (
        <section id="home" style={heroStyles}>
            <div className="container" style={{ position: 'relative', zIndex: 2 }}>
                <h2 style={{
                    color: 'var(--primary)',
                    fontSize: '1.2rem',
                    marginBottom: '20px',
                    letterSpacing: '3px'
                }}>
                    NEW ERA OF FITNESS
                </h2>

                <h1 style={{
                    fontSize: 'clamp(3rem, 8vw, 6rem)',
                    lineHeight: '1',
                    marginBottom: '30px',
                    textShadow: '0 0 20px rgba(0,0,0,0.5)'
                }}>
                    SCULPT YOUR <br />
                    <span style={{
                        color: 'transparent',
                        WebkitTextStroke: '2px #fff',
                        fontStyle: 'italic'
                    }}>PERFECT</span> BODY
                </h1>

                <p style={{
                    fontSize: '1.1rem',
                    color: 'var(--text-gray)',
                    maxWidth: '600px',
                    margin: '0 auto 40px',
                }}>
                    Experience the ultimate fitness flow with premium equipment, elite trainers,
                    and an atmosphere designed to push your limits.
                </p>

                <div style={{ display: 'flex', gap: '20px', justifyContent: 'center' }}>
                    <a href="#join" className="btn btn-primary">Start Free Trial</a>
                    <a href="#about" className="btn" style={{
                        border: '1px solid #fff',
                        color: '#fff',
                        background: 'rgba(255,255,255,0.05)'
                    }}>
                        Learn More
                    </a>
                </div>
            </div>
            <div style={overlayGradient}></div>
        </section>
    );
};

export default Hero;
