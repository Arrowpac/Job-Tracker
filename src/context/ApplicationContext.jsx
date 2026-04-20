import { createContext, useContext } from "react";
import useLocalStorage from "../hooks/useLocalStorage";
import { generateId } from "../utils/helpers";

const ApplicationContext = createContext();

export const ApplicationProvider = ({ children }) => {
  const [applications, setApplications] = useLocalStorage("applications", []);

  const addApplication = (data) => {
    const newApp = {
      ...data,
      id: generateId(),
      bookmarked: false,
    };
    setApplications([...applications, newApp]);
  };

  const updateApplication = (id, updatedData) => {
    setApplications(
      applications.map((app) =>
        app.id === id ? { ...app, ...updatedData } : app
      )
    );
  };

  const deleteApplication = (id) => {
    setApplications(applications.filter((app) => app.id !== id));
  };

  const toggleBookmark = (id) => {
    setApplications(
      applications.map((app) =>
        app.id === id ? { ...app, bookmarked: !app.bookmarked } : app
      )
    );
  };

  return (
    <ApplicationContext.Provider
      value={{
        applications,
        addApplication,
        updateApplication,
        deleteApplication,
        toggleBookmark,
      }}
    >
      {children}
    </ApplicationContext.Provider>
  );
};

export const useApplicationContext = () => {
  return useContext(ApplicationContext);
};