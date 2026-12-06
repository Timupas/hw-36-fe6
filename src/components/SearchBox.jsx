import { useDispatch, useSelector } from "react-redux";
import { changeFilter } from "../redux/filterSlice";
import { selectFilter } from "../redux/selectors";

export default function SearchBox() {
  const dispatch = useDispatch();
  const filter = useSelector(selectFilter);

  return (
    <div className="search">
      <input
        type="text"
        aria-label="Search contacts by name"
        placeholder="Find someone..."
        value={filter}
        onChange={(e) => dispatch(changeFilter(e.target.value))}
      />
    </div>
  );
}
