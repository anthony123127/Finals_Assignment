const SocialLinks = () => {
  const social = [
    { name: 'GitHub', url: 'https://github.com' },
    { name: 'LinkedIn', url: 'https://linkedin.com' },
    { name: 'Twitter', url: 'https://twitter.com' }
  ];
  return (
    <section className="social-links" style={{ padding: '2rem', textAlign: 'center', background: '#f9f9f9', color: '#333' }}>
      <h3>Connect with me:</h3>
      <ul style={{ listStyle: 'none', display: 'flex', justifyContent: 'center', gap: '1.5rem', marginTop: '1rem' }}>
        {social.map(s => (
          <li key={s.name}>
            <a href={s.url} target="_blank" rel="noopener noreferrer" style={{ color: '#646cff', fontWeight: 'bold' }}>
              {s.name}
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default SocialLinks;
