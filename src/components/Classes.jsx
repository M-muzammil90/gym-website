import React from 'react';

const classes = [
    {
        name: "HIIT BURN",
        time: "45 Min",
        intensity: "High",
        image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80"
    },
    {
        name: "POWER YOGA",
        time: "60 Min",
        intensity: "Medium",
        image: "https://images.unsplash.com/photo-1518310383802-640c2de311b2?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80"
    },
    {
        name: "H E A V Y LIFTING",
        time: "90 Min",
        intensity: "Extreme",
        image: "https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80"
    }
];

const Classes = () => {
    return (
        <section id="classes" style={{ padding: 'var(--section-padding)', background: '#000' }}>
            <div className="container">
                <h2 className="section-title">FEATURED <span className="highlight">CLASSES</span></h2>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                    gap: '20px'
                }}>
                    {classes.map((cls, index) => (
                        <div key={index} style={{
                            position: 'relative',
                            height: '400px',
                            borderRadius: '10px',
                            overflow: 'hidden',
                            group: 'class-card'
                        }}>
                            <div style={{
                                position: 'absolute',
                                top: 0,
                                left: 0,
                                width: '100%',
                                height: '100%',
                                backgroundImage: `url(${cls.image})`,
                                backgroundSize: 'cover',
                                backgroundPosition: 'center',
                                transition: 'transform 0.5s ease'
                            }}
                                onMouseEnter={(e) => e.target.style.transform = 'scale(1.1)'}
                                onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
                            />

                            <div style={{
                                position: 'absolute',
                                bottom: 0,
                                left: 0,
                                width: '100%',
                                padding: '30px',
                                background: 'linear-gradient(to top, #000, transparent)',
                                pointerEvents: 'none'
                            }}>
                                <h3 style={{ fontSize: '1.8rem', fontStyle: 'italic', marginBottom: '5px' }}>{cls.name}</h3>
                                <div style={{ display: 'flex', gap: '15px', color: 'var(--primary)', fontWeight: '600' }}>
                                    <span>{cls.time}</span>
                                    <span>•</span>
                                    <span>{cls.intensity} Intensity</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Classes;
