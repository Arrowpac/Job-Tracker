import { FaSearch } from "react-icons/fa";

const SearchBar = ({ value, onChange }) => {
  return (
    <div className="flex items-center gap-2 bg-white border border-gray-200 rounded-xl px-4 py-2 shadow-sm w-full max-w-md">
      <FaSearch className="text-gray-400" />
      <input
        type="text"
        placeholder="Search by company or role..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="outline-none text-sm text-gray-700 w-full"
      />
    </div>
  );
};

export default SearchBar;