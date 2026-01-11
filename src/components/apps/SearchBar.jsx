export const SearchBar = ({ value, onChange }) => {
  return (
    <div className="flex-1 max-w-sm">
      <input
        type="text"
        placeholder="Search apps..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
    </div>
  );
};