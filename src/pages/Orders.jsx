import { useEffect, useState } from "react";
import { useSelector } from "react-redux";

const getStatusBadge = (status) => {
  switch (status) {
    case "Delivered":
      return "bg-green-100 text-green-700";
    case "Shipped":
      return "bg-blue-100 text-blue-700";
    case "Processing":
      return "bg-yellow-100 text-yellow-700";
    case "Cancelled":
      return "bg-red-100 text-red-700";
    default:
      return "bg-gray-100 text-gray-700";
  }
};

const Orders = () => {
  const user = useSelector((state) => state.auth.user);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    if (!user?.id) return;

    setLoading(true);
    fetch(`http://localhost:8080/api/orders/user/${user.id}`)
      .then((res) => res.json())
      .then((data) => {
        setOrders(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [user]);

  const filteredOrders =
    filter === "All"
      ? orders
      : orders.filter((o) => o.status === filter);

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4 md:px-10">
      
      {/* Title */}
      <h1 className="text-3xl font-bold text-center mb-6">
        My Orders
      </h1>

      {/* Filters */}
      <div className="flex justify-center gap-3 mb-8 flex-wrap">
        {["All", "Processing", "Shipped", "Delivered", "Cancelled"].map(
          (f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition 
                ${
                  filter === f
                    ? "bg-purple-600 text-white"
                    : "bg-white border hover:bg-gray-100"
                }`}
            >
              {f}
            </button>
          )
        )}
      </div>

      {/* Loading Skeleton */}
      {loading ? (
        <div className="space-y-6 max-w-4xl mx-auto">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="bg-white p-6 rounded-xl shadow animate-pulse"
            >
              <div className="h-4 bg-gray-200 w-1/3 mb-4"></div>
              <div className="h-3 bg-gray-200 w-1/4 mb-6"></div>

              <div className="space-y-3">
                <div className="h-3 bg-gray-200"></div>
                <div className="h-3 bg-gray-200"></div>
              </div>
            </div>
          ))}
        </div>
      ) : filteredOrders.length === 0 ? (
        <div className="text-center text-gray-500 text-lg">
          No orders found 😕
        </div>
      ) : (
        <div className="space-y-6 max-w-4xl mx-auto">
          {filteredOrders.map((order) => (
            <div
              key={order.id}
              className="bg-white shadow-md rounded-xl p-6 border transition hover:shadow-xl hover:-translate-y-1"
            >
              {/* Header */}
              <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-4">
                <div>
                  <h3 className="font-semibold text-lg">
                    Order #{order.id}
                  </h3>
                  <p className="text-gray-500 text-sm">
                    Total: ₹{order.totalAmount}
                  </p>
                </div>

                <span
                  className={`mt-2 md:mt-0 px-3 py-1 text-sm font-medium rounded-full ${getStatusBadge(
                    order.status
                  )}`}
                >
                  {order.status}
                </span>
              </div>

              {/* Items */}
              <div className="divide-y">
                {(order.items || []).map((item) => (
                  <div
                    key={item.id}
                    className="flex justify-between items-center py-3"
                  >
                    <div>
                      <p className="font-medium">{item.name}</p>
                      <p className="text-sm text-gray-500">
                        Qty: {item.qty}
                      </p>
                    </div>

                    <p className="font-semibold text-gray-700">
                      ₹{item.price * item.qty}
                    </p>
                  </div>
                ))}
              </div>

              {/* Footer actions */}
              <div className="flex justify-end mt-4 gap-3">
                <button className="text-sm px-4 py-2 border rounded-lg hover:bg-gray-100 transition">
                  View Details
                </button>

                {order.status === "Delivered" && (
                  <button className="text-sm px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition">
                    Rate Order ⭐
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Orders;