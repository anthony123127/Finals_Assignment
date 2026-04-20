import { Link } from 'react-router-dom';
import Layout from '../components/Layout';

const NotFound = () => {
  return (
    <Layout>
      <section style={{ padding: '5rem 2rem', textAlign: 'center' }}>
        <h1 style={{ fontSize: '5rem', color: '#646cff' }}>404</h1>
        <h2>Oops! Page Not Found</h2>
        <p style={{ marginTop: '1rem', fontSize: '1.2rem' }}>
          The page you are looking for doesn't exist or has been moved.
        </p>
        <Link to="/" style={{ 
          display: 'inline-block', 
          marginTop: '2rem', 
          padding: '1rem 2rem', 
          background: '#646cff', 
          color: '#fff', 
          textDecoration: 'none',
          borderRadius: '5px'
        }}>
          Go Back Home
        </Link>
      </section>
    </Layout>
  );
};

export default NotFound;
