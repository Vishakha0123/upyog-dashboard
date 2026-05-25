import { useNavigate } from "react-router-dom";

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-slate-900 text-white flex flex-col justify-center items-center px-6">

      <h1 className="text-5xl font-bold mb-6 text-center">
        UPYOG Property Tax Analytics
      </h1>

      <p className="text-lg text-gray-300 max-w-2xl text-center mb-8">
        Multi-tenant property tax analytics dashboard for 10 Indian cities.
        View KPIs, collections, approval status, charts, and AI-powered insights.
      </p>

      <button
        onClick={() => navigate("/dashboard")}
        className="bg-blue-500 hover:bg-blue-600 px-8 py-3 rounded-xl text-lg font-semibold transition"
      >
        Open Dashboard
      </button>

    </div>
  );
}