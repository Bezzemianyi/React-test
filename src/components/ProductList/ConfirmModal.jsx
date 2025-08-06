import s from "./ProductList.module.css";

const ConfirmModal = ({ onClose, onConfirm }) => {
  return (
    <div className={s.modalBackdrop} onClick={onClose}>
      <div className={s.modalContent} onClick={(e) => e.stopPropagation()}>
        <h2 className={s.confirmModalTitle}>Remove product?</h2>
        <p>Are you sure you want to delete this item?</p>
        <div className={s.confirmDeleteBtnContainer}>
          <button
            className={`${s.productBtn} ${s.productBtnAcc}`}
            onClick={onConfirm}
          >
            Yes
          </button>
          <button
            className={`${s.productBtn} ${s.productBtnDecl}`}
            onClick={onClose}
          >
            No
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmModal;
