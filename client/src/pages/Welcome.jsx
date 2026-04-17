import { useNavigate } from "react-router-dom";

export default function Welcome() {
  const navigate = useNavigate();

  return (
    <div className="h-screen flex flex-col items-center justify-center bg-gray-100">
      <h1 className="text-5xl font-bold mb-4">
        Casa Valle
      </h1>

      <p className="text-gray-500 mb-10">
        Restaurant Ordering System
      </p>

      <button
        onClick={() => navigate("/dining")}
        className="bg-primary text-white px-12 py-4 text-xl rounded-xl"
      >
        Touch to Start
      </button>
    </div>
  );
}
