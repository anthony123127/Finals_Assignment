import { useState } from 'react';
import { useForm } from 'react-hook-form';
import type { SubmitHandler } from 'react-hook-form';
import Modal from './Modal';

type ContactValues = {
  sender: string;
  message: string;
};

const ContactSection = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [submittedData, setSubmittedData] = useState<ContactValues | null>(null);

  const { 
    register, 
    handleSubmit, 
    reset,
    formState: { errors } 
  } = useForm<ContactValues>();

  const onSubmit: SubmitHandler<ContactValues> = (data) => {
    setSubmittedData(data);
    setIsModalOpen(true);
    reset();
  };

  return (
    <section className="contact-section" style={{ padding: '3rem 2rem', maxWidth: '600px', margin: '0 auto' }}>
      <h2 style={{ textAlign: 'center', marginBottom: '2rem' }}>Send me a Message</h2>
      
      <form onSubmit={handleSubmit(onSubmit)} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        <div className="form-group">
          <label htmlFor="sender" style={{ display: 'block', marginBottom: '0.5rem' }}>Sender Name</label>
          <input
            id="sender"
            {...register('sender', { required: 'Name is required' })}
            style={{ 
              width: '100%', 
              padding: '0.8rem', 
              borderRadius: '5px', 
              border: '1px solid var(--primary-color)',
              background: 'var(--surface-color)',
              color: 'var(--text-color)'
            }}
            placeholder="Your Name"
          />
          {errors.sender && <span style={{ color: 'red', fontSize: '0.8rem' }}>{errors.sender.message}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="message" style={{ display: 'block', marginBottom: '0.5rem' }}>Message</label>
          <textarea
            id="message"
            {...register('message', { required: 'Message is required' })}
            rows={5}
            style={{ 
              width: '100%', 
              padding: '0.8rem', 
              borderRadius: '5px', 
              border: '1px solid var(--primary-color)',
              background: 'var(--surface-color)',
              color: 'var(--text-color)',
              resize: 'vertical'
            }}
            placeholder="How can I help you?"
          />
          {errors.message && <span style={{ color: 'red', fontSize: '0.8rem' }}>{errors.message.message}</span>}
        </div>

        <button 
          type="submit" 
          style={{ 
            padding: '1rem', 
            background: 'var(--primary-color)', 
            color: '#fff', 
            border: 'none', 
            borderRadius: '5px', 
            cursor: 'pointer',
            fontWeight: 'bold',
            fontSize: '1rem'
          }}
        >
          Send Message
        </button>
      </form>

      {submittedData && (
        <Modal 
          isOpen={isModalOpen} 
          onClose={() => setIsModalOpen(false)} 
          sender={submittedData.sender} 
          message={submittedData.message} 
        />
      )}
    </section>
  );
};

export default ContactSection;
