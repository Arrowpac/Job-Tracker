import axios from "axios";

const API_BASE = "https://dummyjson.com";

export const fetchDummyJobs = async () => {
  const response = await axios.get(`${API_BASE}/products?limit=10`);
  return response.data.products;
};

export const getCompanyLogo = (company) => {
  return `https://ui-avatars.com/api/?name=${encodeURIComponent(company)}&background=random&color=fff&size=40`;
};