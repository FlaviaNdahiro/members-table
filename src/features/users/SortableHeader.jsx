
export default function SortableHeader({
  label,
  sortKey,
  sortBy,
  order,
  onSort,
}) {
  const isActive = sortBy === sortKey;

  function handleClick() {
    const nextOrder =
      isActive && order === "asc" ? "desc" : "asc";

    onSort(sortKey, nextOrder);
  }

  return (
    <th aria-sort={
      isActive
        ? order === "asc"
          ? "ascending"
          : "descending"
        : "none"
    }>
      <button
        type="button"
        onClick={handleClick}
        aria-label={`Sort by ${label}`}
      >
        {label}
        {isActive && (order === "asc" ? " ▲" : " ▼")}
      </button>
    </th>
  );
}
