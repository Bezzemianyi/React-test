import { useDispatch, useSelector } from "react-redux";
import s from "./SortSelect.module.css";
import { setSortBy } from "../../redux/filterSlice";

const SortSelect = () => {
  const dispatch = useDispatch();
  const sortBy = useSelector((state) => state.filters.sortBy);

  const handleChange = (e) => {
    dispatch(setSortBy(e.target.value));
  };

  return (
    <select className={s.sortedBar} value={sortBy} onChange={handleChange}>
      <option value="name">Sort by name (A-Z)</option>
      <option value="count">Sort by count (ascending)</option>
    </select>
  );
};

export default SortSelect;
