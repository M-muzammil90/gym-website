import React from 'react';

const features = [
    {
        title: "State of Art Equipment",
        desc: "Train with the best. Our gym is equipped with the latest Technogym and Hammer Strength machines.",
        icon: "⚡"
    },
    {
        title: "Expert Trainers",
        desc: "Push your limits with guidance from certified professionals who specialize in results.",
        icon: "💪"
    },
    {
        title: "Flexible Hours",
        desc: "Training on your schedule. Open 24/7 for members so you never miss a session.",
        icon: "⏰"
    },
    {
        title: "Recovery Zone",
        desc: "Post-workout recovery with sauna, steam rooms, and cryotherapy sessions.",
        icon: "🧘"
    }
];

const Features = () => {
    return (
        <section id="features" style={{ padding: 'var(--section-padding)', background: 'var(--bg-dark)' }}>
            <div className="container">
                <h2 className="section-title">WHY <span className="highlight">CHOOSE US</span></h2>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                    gap: '30px',
                    marginTop: '50px'
                }}>
                    {features.map((feature, index) => (
                        <div key={index} className="feature-card" style={{
                            background: 'var(--bg-card)',
                            padding: '40px 30px',
                            borderRadius: '20px',
                            border: '1px solid var(--border-glass)',
                            transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                            cursor: 'pointer',
                            position: 'relative',
                            overflow: 'hidden'
                        }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.transform = 'translateY(-10px)';
                                e.currentTarget.style.boxShadow = '0 10px 30px rgba(0,0,0,0.5)';
                                e.currentTarget.querySelector('.icon').style.transform = 'scale(1.2) rotate(5deg)';
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.transform = 'translateY(0)';
                                e.currentTarget.style.boxShadow = 'none';
                                e.currentTarget.querySelector('.icon').style.transform = 'scale(1) rotate(0)';
                            }}
                        >
                            <div className="icon" style={{
                                fontSize: '3rem',
                                marginBottom: '20px',
                                color: 'var(--primary)',
                                transition: 'transform 0.3s ease'
                            }}>{feature.icon}</div>

                            <h3 style={{ marginBottom: '15px', fontSize: '1.4rem' }}>{feature.title}</h3>
                            <p style={{ color: 'var(--text-gray)' }}>{feature.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Features;
