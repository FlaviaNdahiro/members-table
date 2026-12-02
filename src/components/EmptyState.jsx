
export default function EmptyState({ onClear }) {
  return (
    <div className="empty-state">
      <h3>No members found</h3>

      <p>
        Try changing your search or filter to find members.
      </p>

      <button type="button" onClick={onClear}>
        Clear search and filters
      </button>
    </div>
  );
}
