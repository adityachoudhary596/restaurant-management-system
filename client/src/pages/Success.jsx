import { useLocation, useNavigate } from "react-router-dom";

export default function Success() {
  const location = useLocation();
  const navigate = useNavigate();

  const table = location.state?.table || "N/A";
  const orderNumber = Math.floor(Math.random() * 1000);

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="bg-white p-10 rounded-2xl shadow-lg w-[450px] text-center">

        <h1 className="text-3xl font-bold mb-4">
          🎉 Order Placed!
        </h1>

        <p className="text-lg mb-4">
          We’re preparing your order
        </p>

        <p className="text-xl mb-2">
          Table Number: <strong>{table}</strong>
        </p>

        <p className="text-xl mb-8">
          Order No: <strong>{orderNumber}</strong>
        </p>

        <button
          onClick={() => navigate("/")}
          className="bg-primary text-white px-8 py-4 text-xl rounded-xl"
        >
          Close
        </button>

      </div>
    </div>
  );
}
