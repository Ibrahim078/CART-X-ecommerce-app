import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { clearCart } from '../features/cart/cartSlice';
import { placeOrder } from '../features/orders/orderSlice';

const CheckOut = () => {
  const dispatch = useDispatch();

  const cartItems = useSelector((state) => state.cart.cartItems);
  const user = useSelector((state) => state.auth.user);

  const [step, setStep] = useState(1);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [shippingMethod, setShippingMethod] = useState('Standard');

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    cardNumber: '',
    expiryDate: '',
    cvv: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const tax = subtotal * 0.1;
  const shipping =
    shippingMethod === 'Standard' ? (subtotal > 100 ? 0 : 10) : 15;
  const total = subtotal + tax + shipping;

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (step < 3) {
      setStep(step + 1);
      return;
    }

    // 🔥 FIX: ensure user exists
    if (!user || !user.id) {
      alert("User not logged in");
      return;
    }

    const orderData = {
      userId: user.id,
      totalAmount: total,
      items: cartItems.map((item) => ({
        name: item.name,
        quantity: item.quantity, // ✅ FIXED
        price: item.price,
      })),
    };

    try {
      await dispatch(placeOrder(orderData)).unwrap();
      dispatch(clearCart());
      setOrderPlaced(true);
    } catch (err) {
      console.error("Order failed:", err);
      alert("Order failed! Check backend.");
    }
  };

  // EMPTY CART
  if (cartItems.length === 0 && !orderPlaced) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center bg-white p-8 rounded-lg shadow-md">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">
            Your cart is empty
          </h2>
          <Link
            to="/products"
            className="bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  // SUCCESS PAGE
  if (orderPlaced) {
    return (
      <div className="min-h-screen bg-gray-50 py-12 px-6">
        <div className="max-w-2xl mx-auto bg-white rounded-lg shadow-md p-8 text-center">
          <div className="text-6xl mb-4">✓</div>
          <h1 className="text-3xl font-bold mb-4">
            Order Placed Successfully!
          </h1>
          <p className="text-gray-600 mb-6">Thank you for your purchase.</p>

          <div className="bg-gray-50 p-4 rounded-lg text-left mb-6">
            <p><strong>Date:</strong> {new Date().toLocaleDateString()}</p>
            <p><strong>Total:</strong> ₹{total.toFixed(2)}</p>
            <p><strong>Status:</strong> Processing</p>
          </div>

          <div className="flex gap-4 justify-center">
            <Link
              to="/products"
              className="bg-purple-600 text-white px-6 py-3 rounded-lg"
            >
              Continue Shopping
            </Link>
            <Link
              to="/orders"
              className="bg-gray-200 px-6 py-3 rounded-lg"
            >
              View Orders
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // MAIN UI
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-6">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-8">Checkout</h1>

        <div className="grid lg:grid-cols-3 gap-8">

          {/* FORM */}
          <div className="lg:col-span-2">
            <div className="bg-white p-8 rounded-lg shadow-md">
              <form onSubmit={handleSubmit}>

                {step === 1 && (
                  <>
                    <h2 className="text-2xl font-bold mb-6">Shipping Address</h2>
                    <input name="firstName" placeholder="First Name" required onChange={handleChange} className="border p-2 w-full mb-3" />
                    <input name="lastName" placeholder="Last Name" required onChange={handleChange} className="border p-2 w-full mb-3" />
                    <input name="email" type="email" placeholder="Email" required onChange={handleChange} className="border p-2 w-full mb-3" />
                    <input name="phone" placeholder="Phone" required onChange={handleChange} className="border p-2 w-full mb-3" />
                    <input name="address" placeholder="Address" required onChange={handleChange} className="border p-2 w-full mb-3" />
                    <input name="city" placeholder="City" required onChange={handleChange} className="border p-2 w-full mb-3" />
                    <input name="state" placeholder="State" required onChange={handleChange} className="border p-2 w-full mb-3" />
                    <input name="zipCode" placeholder="Zip" required onChange={handleChange} className="border p-2 w-full mb-3" />
                  </>
                )}

                {step === 2 && (
                  <>
                    <h2 className="text-2xl font-bold mb-6">Shipping Method</h2>
                    <select
                      value={shippingMethod}
                      onChange={(e) => setShippingMethod(e.target.value)}
                      className="border p-2 w-full"
                    >
                      <option value="Standard">Standard</option>
                      <option value="Express">Express</option>
                    </select>
                  </>
                )}

                {step === 3 && (
                  <>
                    <h2 className="text-2xl font-bold mb-6">Payment</h2>
                    <input name="cardNumber" placeholder="Card Number" required className="border p-2 w-full mb-3" />
                    <input name="expiryDate" placeholder="MM/YY" required className="border p-2 w-full mb-3" />
                    <input name="cvv" placeholder="CVV" required className="border p-2 w-full mb-3" />
                  </>
                )}

                <div className="flex gap-4 mt-6">
                  {step > 1 && (
                    <button type="button" onClick={() => setStep(step - 1)} className="border px-4 py-2">
                      Back
                    </button>
                  )}
                  <button type="submit" className="bg-purple-600 text-white px-4 py-2">
                    {step === 3 ? "Place Order" : "Next"}
                  </button>
                </div>

              </form>
            </div>
          </div>

          {/* SUMMARY */}
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-bold mb-4">Summary</h2>

            {cartItems.map((item) => (
              <div key={item.id} className="flex justify-between">
                <span>{item.name} x {item.quantity}</span>
                <span>₹{item.price * item.quantity}</span>
              </div>
            ))}

            <hr className="my-3" />

            <p>Subtotal: ₹{subtotal.toFixed(2)}</p>
            <p>Tax: ₹{tax.toFixed(2)}</p>
            <p>Shipping: ₹{shipping}</p>

            <h3 className="font-bold mt-3">Total: ₹{total.toFixed(2)}</h3>
          </div>

        </div>
      </div>
    </div>
  );
};

export default CheckOut;