import Layout from '../components/Layout';
import Header from '../components/Header';
import BioContent from '../components/BioContent';
import SkillSection from '../components/SkillSection';

const About = () => {
  return (
    <Layout>
      <Header title="About Me" />
      <BioContent />
      <SkillSection />
    </Layout>
  );
};

export default About;
