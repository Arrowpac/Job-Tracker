import { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import useApplications from "../hooks/useApplications";
import useDebounce from "../hooks/useDebounce";
import SearchBar from "../components/SearchBar";
import Filters from "../components/Filters";
import PipelineTabs from "../components/PipelineTabs";
import JobCard from "../components/JobCard";
import Spinner from "../components/Spinner";
import ConfirmModal from "../components/ConfirmModal";

const Applications = () => {
  const { applications, deleteApplication, toggleBookmark } = useApplications();
  const navigate = useNavigate();

  const [showModal, setShowModal] = useState(false);
  const [selectedId, setSelectedId] = useState(null);

  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState("All");
  const [filters, setFilters] = useState({
    status: "All",
    platform: "All",
    location: "All",
  });
  const [sortBy, setSortBy] = useState("appliedDate");
  const [loading] = useState(false);

  const debouncedSearch = useDebounce(searchQuery, 500);

  const filteredApps = useMemo(() => {
    let result = [...applications];

    // Tab filter
    if (activeTab !== "All") {
      result = result.filter((app) => app.status === activeTab);
    }

    // Search filter
    if (debouncedSearch) {
      result = result.filter(
        (app) =>
          app.company.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
          app.role.toLowerCase().includes(debouncedSearch.toLowerCase()),
      );
    }

    // Status filter
    if (filters.status !== "All") {
      result = result.filter((app) => app.status === filters.status);
    }

    // Platform filter
    if (filters.platform !== "All") {
      result = result.filter((app) => app.platform === filters.platform);
    }

    // Location filter
    if (filters.location !== "All") {
      result = result.filter((app) => app.location === filters.location);
    }

    // Sorting
    result.sort((a, b) => {
      if (sortBy === "appliedDate") {
        return new Date(b.appliedDate) - new Date(a.appliedDate);
      }
      if (sortBy === "salary") {
        return b.salary - a.salary;
      }
      if (sortBy === "company") {
        return a.company.localeCompare(b.company);
      }
      return 0;
    });

    return result;
  }, [applications, activeTab, debouncedSearch, filters, sortBy]);

  const handleDeleteClick = (id) => {
  setSelectedId(id);
  setShowModal(true);
};

const handleConfirmDelete = () => {
  deleteApplication(selectedId);
  toast.success("Application deleted!");
  setShowModal(false);
  setSelectedId(null);
};

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-800">Applications</h1>
        <button
          onClick={() => navigate("/applications/new")}
          className="bg-blue-600 text-white px-4 py-2 rounded-xl text-sm font-medium hover:bg-blue-700 transition"
        >
          + Add New
        </button>
      </div>

      {/* Pipeline Tabs */}
      <PipelineTabs activeTab={activeTab} onTabChange={setActiveTab} />

      {/* Search, Filter, Sort */}
      <div className="flex flex-wrap gap-4 items-center justify-between">
        <SearchBar value={searchQuery} onChange={setSearchQuery} />
        <Filters filters={filters} onChange={setFilters} />
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="text-sm border border-gray-200 rounded-xl px-4 py-2 bg-white shadow-sm outline-none text-gray-700"
        >
          <option value="appliedDate">Sort by Date</option>
          <option value="salary">Sort by Salary</option>
          <option value="company">Sort by Company</option>
        </select>
      </div>

      {/* Results */}
      {loading ? (
        <Spinner />
      ) : filteredApps.length === 0 ? (
        <div className="text-center py-20 text-gray-400">
          <p className="text-4xl mb-3">📭</p>
          <p className="text-lg font-medium">No applications found</p>
          <p className="text-sm">
            Try adjusting your filters or add a new application
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredApps.map((app) => (
            <JobCard
              key={app.id}
              app={app}
              onDelete={handleDeleteClick}
              onBookmark={toggleBookmark}
            />
          ))}
        </div>
      )}
      <ConfirmModal
        isOpen={showModal}
        onConfirm={handleConfirmDelete}
        onCancel={() => setShowModal(false)}
      />
    </div>
  );
};

export default Applications;
