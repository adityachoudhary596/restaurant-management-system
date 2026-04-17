import { motion, AnimatePresence } from "framer-motion";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";

export default function CartDrawer({ open, onClose }) {
  const { cart, increase, decrease, total } = useContext(CartContext);

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.4 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black z-40"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 300 }}
            className="fixed top-0 right-0 h-full w-[380px] bg-white z-50 p-6 flex flex-col"
          >
            <h2 className="text-2xl font-bold mb-6">
              Your Cart
            </h2>

            {cart.length === 0 ? (
              <p className="text-gray-500">Cart is empty</p>
            ) : (
              <div className="flex-1 overflow-y-auto">
                {cart.map(item => (
                  <div
                    key={item.id}
                    className="flex justify-between items-center mb-4"
                  >
                    <div>
                      <p className="font-semibold">{item.name}</p>
                      <p className="text-sm text-gray-500">
                        ₹{item.price}
                      </p>
                    </div>

                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => decrease(item.id)}
                        className="px-2 bg-gray-200"
                      >
                        −
                      </button>
                      <span>{item.quantity}</span>
                      <button
                        onClick={() => increase(item.id)}
                        className="px-2 bg-gray-200"
                      >
                        +
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div className="border-t pt-4 mt-4">
              <p className="text-lg font-bold mb-4">
                Total: ₹{total}
              </p>

              <button
                onClick={onClose}
                className="w-full bg-primary text-white py-3 rounded-xl"
              >
                Close
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
