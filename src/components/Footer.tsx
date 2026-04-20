const Footer = () => {
    return (
      <footer className="footer" style={{ 
        padding: '3rem 2rem', 
        textAlign: 'center', 
        background: 'rgba(0,0,0,0.1)',
        backdropFilter: 'var(--glass-blur)',
        borderTop: '1px solid var(--border-color)',
        marginTop: 'auto',
        color: 'var(--text-muted)',
        fontSize: '0.9rem'
      }}>
        <p style={{ letterSpacing: '0.05em' }}>
          &copy; {new Date().getFullYear()} <span style={{ color: 'var(--primary-color)', fontWeight: '600' }}>RAMOS</span> | Finals Activity Submission
        </p>
        <p style={{ marginTop: '0.5rem', opacity: 0.6, fontSize: '0.8rem' }}>
          Built with React, TypeScript & .NET Core
        </p>
      </footer>
    );
  };
  
  export default Footer;
