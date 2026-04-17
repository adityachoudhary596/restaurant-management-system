import { motion } from "framer-motion";

export default function MenuCard({ item, onAdd }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0 }}
      className="bg-white rounded-2xl shadow-lg p-6 flex flex-col"
    >
      <img
        src={item.image}
        alt={item.name}
        className="h-48 w-full object-cover rounded-xl mb-4"
      />

      <h3 className="text-xl font-semibold mb-1">
        {item.name}
      </h3>

      <p className="text-gray-600 mb-4">
        ₹{item.price}
      </p>

      <button
        onClick={() => onAdd(item)}
        className="mt-auto bg-primary text-white py-3 rounded-xl hover:scale-105 transition"
      >
        Add to Cart
      </button>
    </motion.div>
  );
}
