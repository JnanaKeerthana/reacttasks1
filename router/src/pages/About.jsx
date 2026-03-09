const About = () => {
    return (
        <div className="page-container" style={{ maxWidth: '800px', margin: '0 auto', paddingTop: '4rem' }}>
            <h1 style={{ fontSize: '3rem', marginBottom: '1.5rem', color: 'var(--accent-color)' }}>About QuantumShop</h1>
            <p style={{ fontSize: '1.1rem', color: 'var(--text-secondary)', marginBottom: '1.5rem', lineHeight: '1.8' }}>
                QuantumShop was founded with a singular mission: to provide gamers and professionals with the most advanced, high-performance gear available in the universe.
            </p>
            <p style={{ fontSize: '1.1rem', color: 'var(--text-secondary)', marginBottom: '1.5rem', lineHeight: '1.8' }}>
                Our products are meticulously engineered using cutting-edge materials and quantum technology to assure zero-latency input, unmatched durability, and interstellar aesthetics. We believe that your tools should never hold you back.
            </p>
            <div style={{ marginTop: '3rem', padding: '2rem', backgroundColor: 'var(--card-bg)', borderRadius: '12px', border: '1px solid var(--border-color)' }}>
                <h2 style={{ marginBottom: '1rem' }}>Why Choose Us?</h2>
                <ul style={{ listStylePosition: 'inside', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                    <li>🚀 Zero-latency quantum switches</li>
                    <li>🌌 Interstellar, dark-mode first designs</li>
                    <li>🛡️ 5-year universal warranty</li>
                    <li>🌍 Worldwide hyper-space shipping</li>
                </ul>
            </div>
        </div>
    );
};

export default About;
