export default function SearchFilters({ search, onSearchChange, filters, onFiltersChange }) {
  return (
    <div className="card p-4">
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="flex-1">
          <input
            type="text"
            placeholder="Search by title, company, or skill..."
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            className="input-field"
          />
        </div>
        <div className="sm:w-40">
          <select
            value={filters.type}
            onChange={(e) => onFiltersChange((prev) => ({ ...prev, type: e.target.value }))}
            className="input-field"
          >
            <option value="">All Types</option>
            <option value="Full-time">Full-time</option>
            <option value="Part-time">Part-time</option>
            <option value="Contract">Contract</option>
            <option value="Internship">Internship</option>
          </select>
        </div>
        <div className="sm:w-48">
          <input
            type="text"
            placeholder="Location..."
            value={filters.location}
            onChange={(e) => onFiltersChange((prev) => ({ ...prev, location: e.target.value }))}
            className="input-field"
          />
        </div>
      </div>
    </div>
  );
}
