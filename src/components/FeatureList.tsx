const FeatureList = () => {
  const features = ['React', 'TypeScript', 'Vite', 'React Router'];
  return (
    <section className="feature-list" style={{ padding: '3rem 2rem', background: '#f5f5f5', color: '#333' }}>
      <h2 style={{ textAlign: 'center' }}>Tech Stack</h2>
      <ul style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        gap: '2rem', 
        listStyle: 'none', 
        marginTop: '2rem',
        flexWrap: 'wrap'
      }}>
        {features.map(f => (
          <li key={f} style={{ 
            padding: '1rem 2rem', 
            background: '#fff', 
            borderRadius: '8px', 
            boxShadow: '0 2px 5px rgba(0,0,0,0.1)' 
          }}>
            {f}
          </li>
        ))}
      </ul>
    </section>
  );
};

export default FeatureList;
