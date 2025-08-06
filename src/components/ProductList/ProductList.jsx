import AddProductModal from "./AddProductModal";
import AddProductBtn from "./AddProductBtn";
import List from "./List";
import s from "./ProductList.module.css";
import { useState } from "react";
import SortSelect from "../UI/SortSelect";
const ProductList = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div>
      <AddProductBtn onClick={() => setIsModalOpen(true)} />
      {isModalOpen && <AddProductModal onClose={() => setIsModalOpen(false)} />}
      <SortSelect />
      <List />
    </div>
  );
};

export default ProductList;
