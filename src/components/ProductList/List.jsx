import { useDispatch, useSelector } from "react-redux";
import Item from "./Item";
import s from "./ProductList.module.css";
import { removeProduct } from "../../redux/productSlice";
import { useState } from "react";
import ConfirmModal from "./ConfirmModal";

const List = () => {
  const dispatch = useDispatch();
  const sortBy = useSelector((state) => state.filters.sortBy);
  const products = useSelector((state) => state.products.items);
  const [selectedId, setSelectedId] = useState(null);

  const handleDelete = (id) => {
    setSelectedId(id);
  };

  const sortedProducts = [...products].sort((a, b) => {
    if (sortBy === "name") {
      return a.name.localeCompare(b.name);
    } else if (sortBy === "count") {
      return a.count - b.count;
    }
    return 0;
  });

  const confirmDelete = (id) => {
    dispatch(removeProduct(selectedId));
    setSelectedId(null);
  };

  const cancelDelete = () => setSelectedId(null);

  return (
    <>
      <ul className={s.productList}>
        {sortedProducts.map((item) => (
          <Item
            {...item}
            key={item.id}
            onDelete={() => {
              handleDelete(item.id);
            }}
          />
        ))}
      </ul>
      {selectedId && (
        <ConfirmModal onClose={cancelDelete} onConfirm={confirmDelete} />
      )}
    </>
  );
};

export default List;
