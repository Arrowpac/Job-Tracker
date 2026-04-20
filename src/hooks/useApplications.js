import { useApplicationContext } from "../context/ApplicationContext";

const useApplications = () => {
  const {
    applications,
    addApplication,
    updateApplication,
    deleteApplication,
    toggleBookmark,
  } = useApplicationContext();

  const getApplicationById = (id) => {
    return applications.find((app) => app.id === id);
  };

  const getBookmarked = () => {
    return applications.filter((app) => app.bookmarked);
  };

  const getByStatus = (status) => {
    return applications.filter((app) => app.status === status);
  };

  const getStats = () => {
    return {
      total: applications.length,
      applied: applications.filter((a) => a.status === "Applied").length,
      interviewing: applications.filter((a) => a.status === "Interviewing").length,
      offers: applications.filter((a) => a.status === "Offer").length,
      rejected: applications.filter((a) => a.status === "Rejected").length,
    };
  };

  return {
    applications,
    addApplication,
    updateApplication,
    deleteApplication,
    toggleBookmark,
    getApplicationById,
    getBookmarked,
    getByStatus,
    getStats,
  };
};

export default useApplications;