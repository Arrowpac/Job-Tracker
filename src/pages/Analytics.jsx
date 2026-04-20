import { useMemo } from "react";
import { format } from "date-fns";
import useApplications from "../hooks/useApplications";
import ApplicationPieChart from "../components/PieChart";
import ApplicationBarChart from "../components/BarChart";

const Analytics = () => {
  const { applications, getStats } = useApplications();
  const stats = getStats();

  // Pie chart data
  const pieData = [
    { name: "Applied", value: stats.applied },
    { name: "Interviewing", value: stats.interviewing },
    { name: "Offer", value: stats.offers },
    { name: "Rejected", value: stats.rejected },
  ].filter((item) => item.value > 0);

  // Bar chart data — group by month
  const barData = useMemo(() => {
    const monthMap = {};

    applications.forEach((app) => {
      if (!app.appliedDate) return;
      const month = format(new Date(app.appliedDate), "MMM yyyy");
      monthMap[month] = (monthMap[month] || 0) + 1;
    });

    return Object.entries(monthMap).map(([month, applications]) => ({
      month,
      applications,
    }));
  }, [applications]);

  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-bold text-gray-800">Analytics</h1>

      {applications.length === 0 ? (
        <div className="text-center py-20 text-gray-400">
          <p className="text-4xl mb-3">📊</p>
          <p className="text-lg font-medium">No data yet</p>
          <p className="text-sm">Add some applications to see analytics</p>
        </div>
      ) : (
        <>
          {/* Stats Summary */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { label: "Total", value: stats.total, color: "text-blue-600" },
              { label: "Interviewing", value: stats.interviewing, color: "text-yellow-600" },
              { label: "Offers", value: stats.offers, color: "text-green-600" },
              { label: "Rejected", value: stats.rejected, color: "text-red-600" },
            ].map((stat) => (
              <div key={stat.label} className="bg-white rounded-2xl shadow-sm p-4 text-center">
                <p className="text-sm text-gray-500">{stat.label}</p>
                <p className={`text-3xl font-bold ${stat.color}`}>{stat.value}</p>
              </div>
            ))}
          </div>

          {/* Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Pie Chart */}
            <div className="bg-white rounded-2xl shadow-sm p-6">
              <h2 className="text-lg font-semibold text-gray-800 mb-4">
                Application Stages
              </h2>
              <ApplicationPieChart data={pieData} />
            </div>

            {/* Bar Chart */}
            <div className="bg-white rounded-2xl shadow-sm p-6">
              <h2 className="text-lg font-semibold text-gray-800 mb-4">
                Monthly Applications
              </h2>
              {barData.length === 0 ? (
                <p className="text-gray-400 text-sm">No date data available</p>
              ) : (
                <ApplicationBarChart data={barData} />
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default Analytics;