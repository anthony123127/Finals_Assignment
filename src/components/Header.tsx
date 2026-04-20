const Header = ({ title }: { title: string }) => {
  return (
    <header className="page-header" style={{ 
      padding: '2rem', 
      textAlign: 'center', 
      borderBottom: '1px solid #333'
    }}>
      <h1>{title}</h1>
    </header>
  );
};

export default Header;
