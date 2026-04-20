import { MdWork, MdInterpreterMode, MdThumbUp, MdThumbDown } from "react-icons/md";
import StatsCard from "../components/StatsCard";
import useApplications from "../hooks/useApplications";

const Dashboard = () => {
  const { getStats, applications } = useApplications();
  const stats = getStats();

  const cards = [
    {
      title: "Total Applications",
      count: stats.total,
      icon: <MdWork />,
      color: "border-blue-500",
    },
    {
      title: "Interviewing",
      count: stats.interviewing,
      icon: <MdInterpreterMode />,
      color: "border-yellow-500",
    },
    {
      title: "Offers Received",
      count: stats.offers,
      icon: <MdThumbUp />,
      color: "border-green-500",
    },
    {
      title: "Rejected",
      count: stats.rejected,
      icon: <MdThumbDown />,
      color: "border-red-500",
    },
  ];

  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-bold text-gray-800">Dashboard</h1>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {cards.map((card) => (
          <StatsCard
            key={card.title}
            title={card.title}
            count={card.count}
            icon={card.icon}
            color={card.color}
          />
        ))}
      </div>

      {/* Recent Applications */}
      <div className="bg-white rounded-2xl shadow-sm p-6">
        <h2 className="text-lg font-semibold text-gray-800 mb-4">
          Recent Applications
        </h2>
        {applications.length === 0 ? (
          <p className="text-gray-400 text-sm">No applications added yet.</p>
        ) : (
          <ul className="divide-y divide-gray-100">
            {applications.slice(0, 5).map((app) => (
              <li key={app.id} className="py-3 flex items-center justify-between">
                <div>
                  <p className="font-medium text-gray-800">{app.company}</p>
                  <p className="text-sm text-gray-500">{app.role}</p>
                </div>
                <span
                  className={`text-xs font-semibold px-3 py-1 rounded-full
                    ${app.status === "Applied" ? "bg-blue-100 text-blue-700" : ""}
                    ${app.status === "Interviewing" ? "bg-yellow-100 text-yellow-700" : ""}
                    ${app.status === "Offer" ? "bg-green-100 text-green-700" : ""}
                    ${app.status === "Rejected" ? "bg-red-100 text-red-700" : ""}
                  `}
                >
                  {app.status}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default Dashboard;