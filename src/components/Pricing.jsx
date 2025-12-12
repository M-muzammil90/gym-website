import React from 'react';

const plans = [
    {
        name: "Basic",
        price: "$29",
        features: ["Access to Gym Floor", "Locker Room Access", "Free WiFi"],
        highlight: false
    },
    {
        name: "Pro",
        price: "$59",
        features: ["All Basic Features", "Group Classes Included", "1 Personal Training Session", "Sauna Access"],
        highlight: true
    },
    {
        name: "Elite",
        price: "$99",
        features: ["All Pro Features", "Unlimited Personal Training", "Nutrition Plan", "Private Locker"],
        highlight: false
    }
];

const Pricing = () => {
    return (
        <section id="pricing" style={{ padding: 'var(--section-padding)', background: '#000' }}>
            <div className="container">
                <h2 className="section-title">MEMBERSHIP <span className="highlight">PLANS</span></h2>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                    gap: '30px',
                    alignItems: 'center'
                }}>
                    {plans.map((plan, index) => (
                        <div key={index} style={{
                            background: plan.highlight ? 'linear-gradient(145deg, var(--bg-card), #222)' : 'var(--bg-card)',
                            padding: '40px',
                            borderRadius: '20px',
                            border: plan.highlight ? '2px solid var(--primary)' : '1px solid var(--border-glass)',
                            textAlign: 'center',
                            transform: plan.highlight ? 'scale(1.05)' : 'scale(1)',
                            position: 'relative',
                            boxShadow: plan.highlight ? '0 0 30px rgba(204, 255, 0, 0.1)' : 'none'
                        }}>
                            {plan.highlight && (
                                <div style={{
                                    position: 'absolute',
                                    top: '-15px',
                                    left: '50%',
                                    transform: 'translateX(-50%)',
                                    background: 'var(--primary)',
                                    color: '#000',
                                    padding: '5px 15px',
                                    borderRadius: '20px',
                                    fontWeight: 'bold',
                                    fontSize: '0.8rem',
                                    textTransform: 'uppercase'
                                }}>Most Popular</div>
                            )}

                            <h3 style={{ fontSize: '1.5rem', marginBottom: '10px' }}>{plan.name}</h3>
                            <div style={{ fontSize: '3rem', fontWeight: '900', color: plan.highlight ? 'var(--primary)' : '#fff', marginBottom: '30px' }}>
                                {plan.price}<span style={{ fontSize: '1rem', color: 'var(--text-gray)', fontWeight: '400' }}>/mo</span>
                            </div>

                            <ul style={{ listStyle: 'none', marginBottom: '30px', textAlign: 'left' }}>
                                {plan.features.map((feature, i) => (
                                    <li key={i} style={{ marginBottom: '15px', display: 'flex', alignItems: 'center', color: '#ddd' }}>
                                        <span style={{ color: 'var(--primary)', marginRight: '10px' }}>✓</span> {feature}
                                    </li>
                                ))}
                            </ul>

                            <a href="#" className={`btn ${plan.highlight ? 'btn-primary' : ''}`} style={{
                                width: '100%',
                                background: plan.highlight ? 'var(--primary)' : 'transparent',
                                border: plan.highlight ? 'none' : '1px solid #fff',
                                color: plan.highlight ? '#000' : '#fff'
                            }}>
                                Choose Plan
                            </a>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Pricing;
