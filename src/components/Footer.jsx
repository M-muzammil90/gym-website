import React from 'react';

const Footer = () => {
    return (
        <footer style={{ background: 'var(--bg-dark)', padding: '80px 0 40px', borderTop: '1px solid var(--border-glass)' }}>
            <div className="container">
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '40px', marginBottom: '60px' }}>

                    {/* Brand */}
                    <div>
                        <a href="#" style={{
                            fontSize: '2rem',
                            fontWeight: 900,
                            color: '#fff',
                            textDecoration: 'none',
                            fontFamily: 'var(--font-display)',
                            fontStyle: 'italic',
                            display: 'block',
                            marginBottom: '20px'
                        }}>
                            IRON<span style={{ color: 'var(--primary)' }}>GYM</span>
                        </a>
                        <p style={{ color: 'var(--text-gray)', marginBottom: '20px' }}>
                            Forging elite physics since 2024. Join the revolution.
                        </p>
                        <div style={{ display: 'flex', gap: '15px' }}>
                            {['Ig', 'Fb', 'Yt', 'X'].map(social => (
                                <a key={social} href="#" style={{
                                    width: '40px',
                                    height: '40px',
                                    borderRadius: '50%',
                                    background: 'var(--bg-card)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    color: '#fff',
                                    border: '1px solid var(--border-glass)',
                                    transition: 'all 0.3s'
                                }}
                                    onMouseEnter={(e) => {
                                        e.target.style.background = 'var(--primary)';
                                        e.target.style.color = '#000';
                                    }}
                                    onMouseLeave={(e) => {
                                        e.target.style.background = 'var(--bg-card)';
                                        e.target.style.color = '#fff';
                                    }}
                                >
                                    {social}
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Links */}
                    <div>
                        <h4 style={{ color: '#fff', marginBottom: '20px' }}>Quick Links</h4>
                        <ul style={{ listStyle: 'none' }}>
                            {['About Us', 'Classes', 'Trainers', 'Pricing', 'Contact'].map(item => (
                                <li key={item} style={{ marginBottom: '10px' }}>
                                    <a href="#" style={{ color: 'var(--text-gray)', transition: 'color 0.3s' }}
                                        onMouseEnter={(e) => e.target.style.color = 'var(--primary)'}
                                        onMouseLeave={(e) => e.target.style.color = 'var(--text-gray)'}
                                    >
                                        {item}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Newsletter */}
                    <div>
                        <h4 style={{ color: '#fff', marginBottom: '20px' }}>Newsletter</h4>
                        <p style={{ color: 'var(--text-gray)', marginBottom: '20px' }}>
                            Subscribe for workout tips and exclusive offers.
                        </p>
                        <div style={{ display: 'flex' }}>
                            <input type="email" placeholder="Enter your email" style={{
                                flex: 1,
                                padding: '12px',
                                background: 'var(--bg-card)',
                                border: '1px solid var(--border-glass)',
                                color: '#fff',
                                borderRight: 'none',
                                outline: 'none'
                            }} />
                            <button className="btn btn-primary" style={{ padding: '12px 20px', minWidth: 'auto', clipPath: 'none' }}>
                                GO
                            </button>
                        </div>
                    </div>

                </div>

                <div style={{
                    textAlign: 'center',
                    paddingTop: '40px',
                    borderTop: '1px solid var(--border-glass)',
                    color: 'var(--text-gray)',
                    fontSize: '0.9rem'
                }}>
                    &copy; 2024 Iron Gym. All rights reserved. <span style={{ color: 'var(--primary)' }}>Designed by Antigravity.</span>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
