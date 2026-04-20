import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import { useEffect } from "react";
import useApplications from "../hooks/useApplications";

const schema = yup.object().shape({
  company: yup.string().required("Company name is required"),
  role: yup.string().required("Job role is required"),
  location: yup.string().required("Location is required"),
  salary: yup.number().typeError("Salary must be a number").min(0),
  platform: yup.string().required("Platform is required"),
  status: yup.string().required("Status is required"),
  appliedDate: yup.string().required("Applied date is required"),
  interviewDate: yup.string(),
  notes: yup.string(),
});

const EditApplication = () => {
  const { id } = useParams();
  const { getApplicationById, updateApplication } = useApplications();
  const navigate = useNavigate();
  const app = getApplicationById(id);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });

  useEffect(() => {
    if (app) {
      reset(app);
    } else {
      navigate("/applications");
    }
  }, [app, reset, navigate]);

  const onSubmit = (data) => {
    updateApplication(id, data);
    toast.success("Application updated successfully!");
    navigate("/applications");
  };

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Edit Application</h1>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-white rounded-2xl shadow-sm p-8 space-y-5"
      >
        {/* Company Name */}
        <div>
          <label className="text-sm font-medium text-gray-700">Company Name</label>
          <input
            {...register("company")}
            className="mt-1 w-full border border-gray-200 rounded-xl px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-300"
          />
          {errors.company && (
            <p className="text-red-500 text-xs mt-1">{errors.company.message}</p>
          )}
        </div>

        {/* Job Role */}
        <div>
          <label className="text-sm font-medium text-gray-700">Job Role</label>
          <input
            {...register("role")}
            className="mt-1 w-full border border-gray-200 rounded-xl px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-300"
          />
          {errors.role && (
            <p className="text-red-500 text-xs mt-1">{errors.role.message}</p>
          )}
        </div>

        {/* Location */}
        <div>
          <label className="text-sm font-medium text-gray-700">Location</label>
          <select
            {...register("location")}
            className="mt-1 w-full border border-gray-200 rounded-xl px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-300"
          >
            <option value="Remote">Remote</option>
            <option value="On-site">On-site</option>
            <option value="Hybrid">Hybrid</option>
          </select>
        </div>

        {/* Salary */}
        <div>
          <label className="text-sm font-medium text-gray-700">Salary (INR)</label>
          <input
            {...register("salary")}
            type="number"
            className="mt-1 w-full border border-gray-200 rounded-xl px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-300"
          />
          {errors.salary && (
            <p className="text-red-500 text-xs mt-1">{errors.salary.message}</p>
          )}
        </div>

        {/* Platform */}
        <div>
          <label className="text-sm font-medium text-gray-700">Platform</label>
          <select
            {...register("platform")}
            className="mt-1 w-full border border-gray-200 rounded-xl px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-300"
          >
            <option value="LinkedIn">LinkedIn</option>
            <option value="Indeed">Indeed</option>
            <option value="Company Website">Company Website</option>
            <option value="Referral">Referral</option>
            <option value="Other">Other</option>
          </select>
        </div>

        {/* Status */}
        <div>
          <label className="text-sm font-medium text-gray-700">Status</label>
          <select
            {...register("status")}
            className="mt-1 w-full border border-gray-200 rounded-xl px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-300"
          >
            <option value="Applied">Applied</option>
            <option value="Interviewing">Interviewing</option>
            <option value="Offer">Offer</option>
            <option value="Rejected">Rejected</option>
          </select>
        </div>

        {/* Applied Date */}
        <div>
          <label className="text-sm font-medium text-gray-700">Applied Date</label>
          <input
            {...register("appliedDate")}
            type="date"
            className="mt-1 w-full border border-gray-200 rounded-xl px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-300"
          />
          {errors.appliedDate && (
            <p className="text-red-500 text-xs mt-1">{errors.appliedDate.message}</p>
          )}
        </div>

        {/* Interview Date */}
        <div>
          <label className="text-sm font-medium text-gray-700">
            Interview Date{" "}
            <span className="text-gray-400 font-normal">(optional)</span>
          </label>
          <input
            {...register("interviewDate")}
            type="date"
            className="mt-1 w-full border border-gray-200 rounded-xl px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-300"
          />
        </div>

        {/* Notes */}
        <div>
          <label className="text-sm font-medium text-gray-700">
            Notes{" "}
            <span className="text-gray-400 font-normal">(optional)</span>
          </label>
          <textarea
            {...register("notes")}
            rows={3}
            className="mt-1 w-full border border-gray-200 rounded-xl px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-300 resize-none"
          />
        </div>

        {/* Buttons */}
        <div className="flex gap-3 pt-2">
          <button
            type="submit"
            className="bg-blue-600 text-white px-6 py-2 rounded-xl text-sm font-medium hover:bg-blue-700 transition"
          >
            Save Changes
          </button>
          <button
            type="button"
            onClick={() => navigate("/applications")}
            className="bg-gray-100 text-gray-600 px-6 py-2 rounded-xl text-sm font-medium hover:bg-gray-200 transition"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default EditApplication;