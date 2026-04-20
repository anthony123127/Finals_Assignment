import { useState } from 'react';
import { useForm } from 'react-hook-form';
import type { SubmitHandler } from 'react-hook-form';

interface IFormInput {
  name: string;
  email: string;
  message: string;
}

const ContactSection = () => {
  const { register, handleSubmit, reset, formState: { errors } } = useForm<IFormInput>();
  const [showModal, setShowModal] = useState(false);
  const [submittedName, setSubmittedName] = useState('');

  const onSubmit: SubmitHandler<IFormInput> = (data) => {
    setSubmittedName(data.name);
    setShowModal(true);
    reset();
  };

  return (
    <section className="contact-section" style={{ padding: '8rem 2rem', maxWidth: '800px', margin: '0 auto' }}>
      <div className="glass-card fadeIn" style={{ padding: '4rem' }}>
        <h2 style={{ fontSize: '2.5rem', marginBottom: '1.5rem', textAlign: 'center' }}>Get in Touch</h2>
        <p style={{ textAlign: 'center', color: 'var(--text-muted)', marginBottom: '3rem' }}>
          Available for collaborations and technical consultations.
        </p>
        
        <form onSubmit={handleSubmit(onSubmit)} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div className="form-group">
            <label style={{ display: 'block', fontSize: '0.9rem', marginBottom: '0.5rem', color: 'var(--text-muted)' }}>Full Name</label>
            <input 
              {...register("name", { required: "Name is required" })} 
              className="glass-input"
              placeholder="Ramos"
              style={{ 
                width: '100%', padding: '1rem', borderRadius: '10px', border: '1px solid var(--border-color)', 
                background: 'rgba(255,255,255,0.02)', color: 'var(--text-color)', outline: 'none'
              }}
            />
            {errors.name && <span className="form-error" style={{ color: '#e74c3c', fontSize: '0.8rem', marginTop: '0.3rem' }}>{errors.name.message}</span>}
          </div>

          <div className="form-group">
            <label style={{ display: 'block', fontSize: '0.9rem', marginBottom: '0.5rem', color: 'var(--text-muted)' }}>Email Address</label>
            <input 
              {...register("email", { 
                required: "Email is required",
                pattern: { value: /^\S+@\S+$/i, message: "Invalid email format" }
              })} 
              className="glass-input"
              placeholder="ramos@example.com"
              style={{ 
                width: '100%', padding: '1rem', borderRadius: '10px', border: '1px solid var(--border-color)', 
                background: 'rgba(255,255,255,0.02)', color: 'var(--text-color)', outline: 'none'
              }}
            />
            {errors.email && <span className="form-error" style={{ color: '#e74c3c', fontSize: '0.8rem', marginTop: '0.3rem' }}>{errors.email.message}</span>}
          </div>

          <div className="form-group">
            <label style={{ display: 'block', fontSize: '0.9rem', marginBottom: '0.5rem', color: 'var(--text-muted)' }}>Message</label>
            <textarea 
              {...register("message", { required: "Message is required" })} 
              className="glass-input"
              placeholder="How can I help you?"
              style={{ 
                width: '100%', padding: '1rem', borderRadius: '10px', border: '1px solid var(--border-color)', 
                background: 'rgba(255,255,255,0.02)', color: 'var(--text-color)', outline: 'none', minHeight: '150px'
              }}
            />
            {errors.message && <span className="form-error" style={{ color: '#e74c3c', fontSize: '0.8rem', marginTop: '0.3rem' }}>{errors.message.message}</span>}
          </div>

          <button type="submit" className="btn-primary" style={{ marginTop: '1rem' }}>Send Message</button>
        </form>
      </div>

      {showModal && (
        <div className="modal-overlay" style={{
          position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
          background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(10px)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1100
        }}>
          <div className="modal-content glass-card fadeIn" style={{ padding: '3rem', textAlign: 'center', maxWidth: '400px' }}>
            <div style={{ 
              width: '60px', height: '60px', background: 'var(--primary-color)', borderRadius: '50%', margin: '0 auto 1.5rem',
              display: 'flex', justifyContent: 'center', alignItems: 'center', color: '#fff', fontSize: '1.5rem'
            }}>✓</div>
            <h3 style={{ fontSize: '1.5rem' }}>Message Received!</h3>
            <p style={{ color: 'var(--text-muted)', marginTop: '1rem', marginBottom: '2rem' }}>
              Thank you, <strong>{submittedName}</strong>. I will get back to you shortly.
            </p>
            <button onClick={() => setShowModal(false)} className="btn-primary" style={{ width: '100%' }}>Close</button>
          </div>
        </div>
      )}
    </section>
  );
};

export default ContactSection;
