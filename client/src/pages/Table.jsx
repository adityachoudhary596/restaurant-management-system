import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Table() {
  const [table, setTable] = useState("");
  const navigate = useNavigate();

  const handlePay = () => {
    if (table === "") {
      alert("Please enter table number");
      return;
    }
    navigate("/success", { state: { table } });
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="bg-white p-10 rounded-2xl shadow-lg w-[400px]">

        <h1 className="text-3xl font-bold text-center mb-6">
          Enter Table Number
        </h1>

        <input
          type="number"
          value={table}
          onChange={(e) => setTable(e.target.value)}
          placeholder="Table No."
          className="w-full border p-4 text-xl rounded-lg mb-8 text-center"
        />

        <button
          onClick={handlePay}
          className="w-full bg-primary text-white py-4 text-xl rounded-xl"
        >
          Pay & Place Order
        </button>

      </div>
    </div>
  );
}
