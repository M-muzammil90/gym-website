import React from 'react';

const testimonials = [
    {
        name: "Marcus T.",
        role: "Member since 2023",
        quote: "Iron Gym isn't just a place to workout, it's a sanctuary. The equipment and atmosphere are unmatched in the city.",
        rating: 5
    },
    {
        name: "Elena R.",
        role: "Pro Athlete",
        quote: "I've trained at elite facilities all over the world, and this stands with the best of them. 10/10 recommendation.",
        rating: 5
    },
    {
        name: "David K.",
        role: "Bodybuilder",
        quote: "The lighting, the machines, the community. Everything here screams 'premium'. It pushes you to lift heavier.",
        rating: 5
    }
];

const Testimonials = () => {
    return (
        <section id="testimonials" style={{ padding: 'var(--section-padding)', background: 'var(--bg-dark)' }}>
            <div className="container">
                <h2 className="section-title">SUCCESS <span className="highlight">STORIES</span></h2>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                    gap: '30px',
                    marginTop: '50px'
                }}>
                    {testimonials.map((item, index) => (
                        <div key={index} style={{
                            background: 'var(--bg-card)',
                            padding: '40px',
                            borderRadius: '20px',
                            border: '1px solid var(--border-glass)',
                            position: 'relative'
                        }}>
                            <div style={{ color: 'var(--primary)', fontSize: '4rem', lineHeight: '1', marginBottom: '-20px', opacity: '0.3', fontFamily: 'serif' }}>"</div>
                            <p style={{ fontSize: '1.1rem', fontStyle: 'italic', marginBottom: '30px', position: 'relative', zIndex: '1' }}>
                                {item.quote}
                            </p>

                            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                                <div>
                                    <h4 style={{ marginBottom: '5px' }}>{item.name}</h4>
                                    <p style={{ color: 'var(--text-gray)', fontSize: '0.9rem' }}>{item.role}</p>
                                </div>
                                <div style={{ color: 'var(--primary)' }}>
                                    {"★".repeat(item.rating)}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
