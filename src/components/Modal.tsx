import './Modal.css';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  sender: string;
  message: string;
}

const Modal = ({ isOpen, onClose, sender, message }: ModalProps) => {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h2>Message Received!</h2>
        <div className="modal-body">
          <p><strong>From:</strong> {sender}</p>
          <p><strong>Message:</strong> {message}</p>
        </div>
        <button onClick={onClose} className="modal-close-btn">Close</button>
      </div>
    </div>
  );
};

export default Modal;
