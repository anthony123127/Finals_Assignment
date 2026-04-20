const SkillSection = () => {
  const skills = ['JavaScript', 'TypeScript', 'React', 'Node.js', '.NET', 'SQL'];
  return (
    <section className="skill-section" style={{ padding: '3rem 2rem', background: '#333', color: '#fff' }}>
      <h2 style={{ textAlign: 'center' }}>My Skills</h2>
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', 
        gap: '1rem', 
        marginTop: '2rem' 
      }}>
        {skills.map(skill => (
          <div key={skill} style={{ 
            padding: '1rem', 
            border: '1px solid #555', 
            textAlign: 'center',
            borderRadius: '5px'
          }}>
            {skill}
          </div>
        ))}
      </div>
    </section>
  );
};

export default SkillSection;
