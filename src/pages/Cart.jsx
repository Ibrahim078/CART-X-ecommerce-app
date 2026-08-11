import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import {
    removeFromCart,
    updateCartQuantity,
} from '../features/cart/cartSlice';

const Cart = () => {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.cartItems);
  const [promoCode, setPromoCode] = useState('');
  const [discount, setDiscount] = useState(0);

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const tax = subtotal * 0.1;
  const shipping = subtotal > 100 ? 0 : 10;
  const total = subtotal + tax + shipping - discount;

  const handlePromoCode = () => {
    if (promoCode === 'SAVE10') {
      setDiscount(subtotal * 0.1);
      alert('Promo code applied! 10% discount');
    } else {
      setDiscount(0);
      alert('Invalid promo code');
    }
  };

  const handleRemoveItem = (id) => {
    dispatch(removeFromCart(id));
  };

  const handleUpdateQuantity = (id, quantity) => {
    dispatch(updateCartQuantity({ id, quantity }));
  };

  if (cartItems.length === 0) {
    return (
      <div className='min-h-screen bg-gray-50 py-12 px-4 md:px-6'>
        <div className='max-w-4xl mx-auto text-center'>
          <h1 className='text-3xl md:text-4xl font-bold text-gray-800 mb-4'>
            Shopping Cart
          </h1>
          <p className='text-gray-600 text-base md:text-lg mb-8'>
            Your cart is empty
          </p>
          <Link
            to='/products'
            className='bg-purple-600 text-white px-6 md:px-8 py-2 md:py-3 rounded-lg hover:bg-purple-700 transition inline-block text-sm md:text-base'
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className='min-h-screen bg-gray-50 py-8 md:py-12 px-4 md:px-6'>
      <div className='max-w-6xl mx-auto'>
        <h1 className='text-3xl md:text-4xl font-bold text-gray-800 mb-6 md:mb-8'>
          Shopping Cart
        </h1>

        <div className='grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8'>
          {/* Cart Items */}
          <div className='lg:col-span-2'>
            <div className='bg-white rounded-lg shadow-md'>
              {cartItems.map((item) => (
                <div key={item.id} className='border-b last:border-b-0 p-4 md:p-6'>
                  <div className='flex flex-col md:flex-row gap-4'>
                    <div className='bg-gray-100 w-20 h-20 md:w-24 md:h-24 rounded-lg flex items-center justify-center text-3xl md:text-4xl flex-shrink-0'>
                      {item.image}
                    </div>
                    <div className='flex-1'>
                      <h3 className='text-base md:text-lg font-bold text-gray-800 mb-2'>
                        {item.name}
                      </h3>
                      <p className='text-gray-600 mb-4 text-sm md:text-base'>
                        Price: ${item.price}
                      </p>
                      <div className='flex flex-col md:flex-row gap-4 items-start md:items-center'>
                        <div className='flex items-center gap-2'>
                          <label className='text-gray-700 text-sm md:text-base'>
                            Quantity:
                          </label>
                          <input
                            type='number'
                            value={item.quantity}
                            onChange={(e) =>
                              handleUpdateQuantity(
                                item.id,
                                parseInt(e.target.value)
                              )
                            }
                            min='1'
                            className='w-16 px-2 py-1 border border-gray-300 rounded text-sm'
                          />
                        </div>
                        <button
                          onClick={() => handleRemoveItem(item.id)}
                          className='text-red-600 hover:text-red-700 font-semibold text-sm md:text-base'
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                    <div className='text-right md:text-right'>
                      <p className='text-lg md:text-2xl font-bold text-purple-600'>
                        ${(item.price * item.quantity).toFixed(2)}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Promo Code */}
            <div className='bg-white rounded-lg shadow-md p-4 md:p-6 mt-6'>
              <h3 className='text-base md:text-lg font-bold text-gray-800 mb-4'>
                Promo Code
              </h3>
              <div className='flex flex-col sm:flex-row gap-2'>
                <input
                  type='text'
                  placeholder='Enter promo code (SAVE10)'
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value)}
                  className='flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-sm md:text-base'
                />
                <button
                  onClick={handlePromoCode}
                  className='bg-purple-600 text-white px-4 md:px-6 py-2 rounded-lg hover:bg-purple-700 transition text-sm md:text-base font-semibold'
                >
                  Apply
                </button>
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div className='lg:col-span-1'>
            <div className='bg-white rounded-lg shadow-md p-4 md:p-6 sticky top-6'>
              <h2 className='text-lg md:text-2xl font-bold text-gray-800 mb-6'>
                Order Summary
              </h2>

              <div className='space-y-4 mb-6'>
                <div className='flex justify-between text-gray-700 text-sm md:text-base'>
                  <span>Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                {discount > 0 && (
                  <div className='flex justify-between text-green-600 font-semibold text-sm md:text-base'>
                    <span>Discount</span>
                    <span>-${discount.toFixed(2)}</span>
                  </div>
                )}
                <div className='flex justify-between text-gray-700 text-sm md:text-base'>
                  <span>Tax (10%)</span>
                  <span>${tax.toFixed(2)}</span>
                </div>
                <div className='flex justify-between text-gray-700 text-sm md:text-base'>
                  <span>
                    Shipping
                    {shipping === 0 && (
                      <span className='text-green-600'> (FREE)</span>
                    )}
                  </span>
                  <span>${shipping.toFixed(2)}</span>
                </div>
              </div>

              <div className='border-t pt-4 mb-6'>
                <div className='flex justify-between text-xl md:text-2xl font-bold text-purple-600'>
                  <span>Total</span>
                  <span>${total.toFixed(2)}</span>
                </div>
              </div>

              <div className='flex flex-col gap-3'>
                <Link
                  to='/checkout'
                  className='w-full bg-purple-600 text-white py-2 md:py-3 rounded-lg hover:bg-purple-700 transition font-bold text-center text-sm md:text-base'
                >
                  Proceed to Checkout
                </Link>
                <Link
                  to='/products'
                  className='w-full bg-gray-200 text-gray-700 py-2 md:py-3 rounded-lg hover:bg-gray-300 transition font-bold text-center text-sm md:text-base'
                >
                  Continue Shopping
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
