import { format } from "date-fns";

export const formatDate = (date) => {
  if (!date) return "N/A";
  return format(new Date(date), "dd MMM yyyy");
};

export const formatSalary = (salary) => {
  if (!salary) return "Not specified";
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(salary);
};

export const getStatusColor = (status) => {
  switch (status) {
    case "Applied":
      return "bg-blue-100 text-blue-700";
    case "Interviewing":
      return "bg-yellow-100 text-yellow-700";
    case "Offer":
      return "bg-green-100 text-green-700";
    case "Rejected":
      return "bg-red-100 text-red-700";
    default:
      return "bg-gray-100 text-gray-700";
  }
};

export const generateId = () => crypto.randomUUID();