const tabs = ["All", "Applied", "Interviewing", "Offer", "Rejected"];

const PipelineTabs = ({ activeTab, onTabChange }) => {
  return (
    <div className="flex gap-2 flex-wrap">
      {tabs.map((tab) => (
        <button
          key={tab}
          onClick={() => onTabChange(tab)}
          className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200
            ${activeTab === tab
              ? "bg-blue-600 text-white shadow-sm"
              : "bg-white text-gray-500 border border-gray-200 hover:bg-blue-50 hover:text-blue-600"
            }`}
        >
          {tab}
        </button>
      ))}
    </div>
  );
};

export default PipelineTabs;