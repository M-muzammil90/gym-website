import React from 'react';

const trainers = [
    {
        name: "Alex 'The Rock'",
        specialty: "Bodybuilding",
        image: "https://images.unsplash.com/photo-1567013127542-490d757e51fc?ixlib=rb-1.2.1&auto=format&fit=crop&w=634&q=80"
    },
    {
        name: "Sarah Fit",
        specialty: "Crossfit & HIIT",
        image: "https://images.unsplash.com/photo-1548690312-e3b507d8c110?ixlib=rb-1.2.1&auto=format&fit=crop&w=634&q=80"
    },
    {
        name: "Mike Power",
        specialty: "Strength & Conditioning",
        image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?ixlib=rb-1.2.1&auto=format&fit=crop&w=634&q=80"
    }
];

const Trainers = () => {
    return (
        <section id="trainers" style={{ padding: 'var(--section-padding)', background: 'var(--bg-dark)' }}>
            <div className="container">
                <h2 className="section-title">MEET THE <span className="highlight">ELITE</span></h2>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                    gap: '40px',
                    marginTop: '50px'
                }}>
                    {trainers.map((trainer, index) => (
                        <div key={index} style={{
                            textAlign: 'center',
                            background: 'var(--bg-card)',
                            borderRadius: '20px',
                            overflow: 'hidden',
                            border: '1px solid var(--border-glass)',
                            transition: 'transform 0.3s ease'
                        }}
                            onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-10px)'}
                            onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
                        >
                            <div style={{ height: '350px', overflow: 'hidden' }}>
                                <img src={trainer.image} alt={trainer.name} style={{
                                    width: '100%',
                                    height: '100%',
                                    objectFit: 'cover',
                                    filter: 'grayscale(100%)',
                                    transition: 'filter 0.3s ease'
                                }}
                                    onMouseEnter={(e) => e.target.style.filter = 'grayscale(0%)'}
                                    onMouseLeave={(e) => e.target.style.filter = 'grayscale(100%)'}
                                />
                            </div>

                            <div style={{ padding: '20px' }}>
                                <h3 style={{ fontSize: '1.4rem', marginBottom: '5px' }}>{trainer.name}</h3>
                                <p style={{ color: 'var(--primary)', fontWeight: '600' }}>{trainer.specialty}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Trainers;
