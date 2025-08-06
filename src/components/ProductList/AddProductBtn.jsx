import s from "./ProductList.module.css";

const AddProductBtn = ({ onClick }) => {
  return (
    <button className={s.addNewProductBtn} onClick={onClick}>
      {" "}
      Add new product
    </button>
  );
};

export default AddProductBtn;
