import Layout from '../components/Layout';
import HeroSection from '../components/HeroSection';
import FeatureList from '../components/FeatureList';
import Header from '../components/Header';

const Home = () => {
  return (
    <Layout>
      <Header title="Home" />
      <HeroSection />
      <FeatureList />
    </Layout>
  );
};

export default Home;
