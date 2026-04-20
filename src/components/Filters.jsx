const Filters = ({ filters, onChange }) => {
  const statuses = ["All", "Applied", "Interviewing", "Offer", "Rejected"];
  const platforms = ["All", "LinkedIn", "Indeed", "Company Website", "Referral", "Other"];
  const locations = ["All", "Remote", "On-site", "Hybrid"];

  return (
    <div className="flex flex-wrap gap-4">
      {/* Status Filter */}
      <select
        value={filters.status}
        onChange={(e) => onChange({ ...filters, status: e.target.value })}
        className="text-sm border border-gray-200 rounded-xl px-4 py-2 bg-white shadow-sm outline-none text-gray-700"
      >
        {statuses.map((s) => (
          <option key={s} value={s}>{s === "All" ? "All Statuses" : s}</option>
        ))}
      </select>

      {/* Platform Filter */}
      <select
        value={filters.platform}
        onChange={(e) => onChange({ ...filters, platform: e.target.value })}
        className="text-sm border border-gray-200 rounded-xl px-4 py-2 bg-white shadow-sm outline-none text-gray-700"
      >
        {platforms.map((p) => (
          <option key={p} value={p}>{p === "All" ? "All Platforms" : p}</option>
        ))}
      </select>

      {/* Location Filter */}
      <select
        value={filters.location}
        onChange={(e) => onChange({ ...filters, location: e.target.value })}
        className="text-sm border border-gray-200 rounded-xl px-4 py-2 bg-white shadow-sm outline-none text-gray-700"
      >
        {locations.map((l) => (
          <option key={l} value={l}>{l === "All" ? "All Locations" : l}</option>
        ))}
      </select>
    </div>
  );
};

export default Filters;