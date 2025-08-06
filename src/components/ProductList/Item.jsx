import s from "./ProductList.module.css";

const Item = ({ id, name, count, weight, comments, onDelete }) => {
  return (
    <div className={s.productCard}>
      <h2 className={s.productCardTitle}>{name}</h2>
      <p className={s.productCardCategory}>Count: {count}</p>
      <p className={s.productCardCategory}>Weight: {weight}</p>
      <p className={s.productCardCategory}>
        Comments:{" "}
        {Array.isArray(comments) ? comments.join(", ") : "No comments"}
      </p>
      <button
        onClick={() => {
          onDelete(id);
        }}
        className={s.deleteProductBtn}
      >
        Delete
      </button>
    </div>
  );
};

export default Item;
