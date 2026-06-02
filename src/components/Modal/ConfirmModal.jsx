import Modal from './Modal.jsx';
import PrimaryButton from '../Buttons/PrimaryButton.jsx';
import OutlineButton from '../Buttons/OutlineButton.jsx';

export default function ConfirmModal({ open, title, message, confirmLabel, onConfirm, onClose, danger }) {
  return (
    <Modal open={open} onClose={onClose} title={title} subtitle={message}>
      <div className="flex justify-end gap-3 pt-2">
        <OutlineButton onClick={onClose}>Cancel</OutlineButton>
        <PrimaryButton
          onClick={onConfirm}
          className={danger ? 'bg-[#dc2626] hover:bg-[#b91c1c]' : ''}
        >
          {confirmLabel}
        </PrimaryButton>
      </div>
    </Modal>
  );
}
