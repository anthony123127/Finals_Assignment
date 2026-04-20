import Layout from '../components/Layout';
import Header from '../components/Header';
import ContactSection from '../components/ContactSection';
import SocialLinks from '../components/SocialLinks';

const Contact = () => {
  return (
    <Layout>
      <Header title="Contact Me" />
      <ContactSection />
      <SocialLinks />
    </Layout>
  );
};

export default Contact;
