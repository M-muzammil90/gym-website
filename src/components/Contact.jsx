import React from 'react';

const Contact = () => {
    return (
        <section id="contact" style={{ padding: 'var(--section-padding)', background: '#000' }}>
            <div className="container">
                <h2 className="section-title">GET IN <span className="highlight">TOUCH</span></h2>

                <div style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '60px',
                    marginTop: '50px'
                }}>
                    {/* Info Side */}
                    <div style={{ flex: '1 1 400px' }}>
                        <h3 style={{ fontSize: '2rem', marginBottom: '20px' }}>VISIT US TODAY</h3>
                        <p style={{ color: 'var(--text-gray)', marginBottom: '40px', fontSize: '1.1rem' }}>
                            Come see why we are the top-rated facility in the region.
                            Your first session is on us.
                        </p>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
                            {[
                                { label: 'Location', val: '123 Iron Street, Muscle City, CA 90210' },
                                { label: 'Phone', val: '+1 (555) 123-4567' },
                                { label: 'Email', val: 'info@irongym.com' }
                            ].map((item, i) => (
                                <div key={i} style={{ paddingLeft: '20px', borderLeft: '3px solid var(--primary)' }}>
                                    <h5 style={{ color: 'var(--primary)', marginBottom: '5px' }}>{item.label}</h5>
                                    <p>{item.val}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Form Side */}
                    <div style={{ flex: '1 1 400px', background: 'var(--bg-card)', padding: '40px', borderRadius: '20px', border: '1px solid var(--border-glass)' }}>
                        <form onSubmit={(e) => e.preventDefault()}>
                            <div style={{ marginBottom: '20px' }}>
                                <label style={{ display: 'block', marginBottom: '10px', fontWeight: '600' }}>NAME</label>
                                <input type="text" style={{ width: '100%', padding: '15px', background: 'transparent', border: '1px solid var(--border-glass)', color: '#fff', outline: 'none' }} placeholder="John Doe" />
                            </div>
                            <div style={{ marginBottom: '20px' }}>
                                <label style={{ display: 'block', marginBottom: '10px', fontWeight: '600' }}>EMAIL</label>
                                <input type="email" style={{ width: '100%', padding: '15px', background: 'transparent', border: '1px solid var(--border-glass)', color: '#fff', outline: 'none' }} placeholder="john@example.com" />
                            </div>
                            <div style={{ marginBottom: '30px' }}>
                                <label style={{ display: 'block', marginBottom: '10px', fontWeight: '600' }}>MESSAGE</label>
                                <textarea rows="4" style={{ width: '100%', padding: '15px', background: 'transparent', border: '1px solid var(--border-glass)', color: '#fff', outline: 'none', resize: 'none' }} placeholder="I want to join..."></textarea>
                            </div>
                            <button className="btn btn-primary" style={{ width: '100%' }}>SEND MESSAGE</button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
