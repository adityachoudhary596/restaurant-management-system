import { useNavigate } from "react-router-dom";

export default function Dining() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center px-4">
      <h2 className="text-3xl font-semibold mb-10">
        Choose your eating location
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-4xl">
        
        {/* Eat In */}
        <div
          onClick={() => navigate("/menu")}
          className="cursor-pointer bg-white rounded-xl shadow-md p-10 flex flex-col items-center hover:shadow-xl transition"
        >
          <div className="text-6xl mb-4">🍽️</div>
          <h3 className="text-xl font-medium">Eat In</h3>
        </div>

        {/* Take Out */}
        <div
          onClick={() => navigate("/menu")}
          className="cursor-pointer bg-white rounded-xl shadow-md p-10 flex flex-col items-center hover:shadow-xl transition"
        >
          <div className="text-6xl mb-4">🥡</div>
          <h3 className="text-xl font-medium">Take Out</h3>
        </div>

      </div>
    </div>
  );
}
