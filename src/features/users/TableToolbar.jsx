
export default function TableToolbar({
  search,
  gender,
  onSearchChange,
  onGenderChange,
}) {
  function handleGenderChange(event) {
    onSearchChange("");
    onGenderChange(event.target.value);
  }

  function handleClear() {
    onSearchChange("");
    onGenderChange("");
  }

  return (
    <div>
      <div className="table-toolbar">
        <div>
          <input
            type="search"
            placeholder="Search members..."
            value={search}
            onChange={(event) => onSearchChange(event.target.value)}
            aria-label="Search members"
          />

          {search && (
            <button type="button" onClick={handleClear}>
              ✕ Clear
            </button>
          )}
        </div>

        <select
          value={gender}
          onChange={handleGenderChange}
          aria-label="Filter by gender"
        >
          <option value="">All genders</option>
          <option value="male">Male</option>
          <option value="female">Female</option>
        </select>
      </div>

      <p className="filter-hint">
        Note: Search and gender filters cannot be combined.
        Changing the gender filter clears your search.
      </p>
    </div>
  );
}
