const HeroSection = () => {
  return (
    <section className="hero-section" style={{ 
      minHeight: '80vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center',
      paddingTop: '100px'
    }}>
      <div className="hero-badge" style={{
        background: 'rgba(79, 70, 229, 0.1)', color: 'var(--primary-color)', padding: '0.5rem 1.5rem', borderRadius: '30px', 
        fontSize: '0.85rem', fontWeight: '600', marginBottom: '2rem', border: '1px solid var(--primary-color)',
        animation: 'pulse 2s infinite'
      }}>
        FULL STACK DEVELOPER
      </div>
      <h1 style={{ fontSize: '4.5rem', maxWidth: '800px', lineHeight: '1.1' }}>
        Crafting <span style={{ color: 'var(--primary-color)' }}>Digital Experiences</span> through Code.
      </h1>
      <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem', maxWidth: '600px', marginTop: '2rem' }}>
        Modular technical expertise specializing in React, TypeScript, and .NET Core integration.
      </p>
      <div style={{ marginTop: '3rem', display: 'flex', gap: '1.5rem' }}>
        <button className="btn-primary">View Projects</button>
        <button style={{ 
          background: 'transparent', border: '1px solid var(--border-color)', color: 'var(--text-color)', 
          padding: '0.8rem 1.5rem', borderRadius: '8px', cursor: 'pointer', fontWeight: '600'
        }}>Contact Me</button>
      </div>
    </section>
  );
};

export default HeroSection;
