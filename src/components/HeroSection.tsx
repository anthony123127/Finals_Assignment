const HeroSection = () => {
  return (
    <section className="hero-section" style={{ 
      padding: '5rem 2rem', 
      textAlign: 'center', 
      background: 'linear-gradient(135deg, #646cff 0%, #42b883 100%)',
      color: '#fff'
    }}>
      <h1 style={{ fontSize: '3.5rem', marginBottom: '1rem' }}>Welcome to My Portfolio</h1>
      <p style={{ fontSize: '1.5rem' }}>Innovative solutions for modern problems.</p>
    </section>
  );
};

export default HeroSection;
