import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { addToCart } from '../features/cart/cartSlice';

const ProductsDetails = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [quantity, setQuantity] = useState(1);
  const products = useSelector((state) => state.products.products);

  const product = products.find((p) => p.id === parseInt(id)) || products[0];

  const handleAddToCart = () => {
    dispatch(
      addToCart({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        quantity: quantity,
      })
    );
    alert(`${product.name} added to cart!`);
  };

  const handleQuantityChange = (e) => {
    setQuantity(Math.max(1, parseInt(e.target.value)));
  };

  return (
    <div className='min-h-screen bg-gray-50 py-8 md:py-12 px-4 md:px-6'>
      <div className='max-w-6xl mx-auto'>
        {/* Back Button */}
        <button
          onClick={() => navigate('/products')}
          className='mb-6 text-purple-600 hover:text-purple-700 font-semibold flex items-center gap-2 text-sm md:text-base'
        >
          ← Back to Products
        </button>

        <div className='grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 bg-white rounded-lg p-4 md:p-8'>
          {/* Product Image */}
          <div className='bg-gray-100 rounded-lg flex items-center justify-center h-64 md:h-96 overflow-hidden'>
            <img 
              src={product.image} 
              alt={product.name}
              className='w-full h-full object-cover'
            />
          </div>

          {/* Product Details */}
          <div>
            <div className='mb-4'>
              <span className='text-xs md:text-sm bg-purple-100 text-purple-800 px-3 py-1 rounded-full'>
                {product.category}
              </span>
            </div>

            <h1 className='text-2xl md:text-4xl font-bold text-gray-800 mb-2'>
              {product.name}
            </h1>

            {/* Rating */}
            <div className='flex items-center gap-2 mb-4 text-sm md:text-base'>
              <span className='text-yellow-500'>⭐ {product.rating}</span>
              <span className='text-gray-600'>(128 reviews)</span>
            </div>

            {/* Price */}
            <div className='text-2xl md:text-4xl font-bold text-purple-600 mb-4'>
              ${product.price}
            </div>

            {/* Stock Status */}
            <div className='mb-6'>
              <span
                className={`text-base md:text-lg font-semibold ${
                  product.inStock ? 'text-green-600' : 'text-red-600'
                }`}
              >
                {product.inStock ? '✓ In Stock' : '✗ Out of Stock'}
              </span>
            </div>

            {/* Description */}
            <p className='text-gray-700 mb-6 leading-relaxed text-sm md:text-base'>
              {product.description}
            </p>

            {/* Features */}
            <div className='mb-6'>
              <h3 className='text-lg md:text-xl font-bold text-gray-800 mb-3'>
                Features
              </h3>
              <ul className='space-y-2'>
                {product.features?.map((feature, index) => (
                  <li
                    key={index}
                    className='text-gray-700 flex items-center gap-2 text-sm md:text-base'
                  >
                    <span className='text-green-500'>✓</span> {feature}
                  </li>
                )) || <li className='text-gray-600'>Premium features included</li>}
              </ul>
            </div>

            {/* Quantity and Add to Cart */}
            <div className='flex flex-col sm:flex-row gap-4 mb-6'>
              <div className='flex items-center gap-2'>
                <label className='text-gray-700 font-semibold text-sm md:text-base'>
                  Quantity:
                </label>
                <select
                  value={quantity}
                  onChange={handleQuantityChange}
                  className='px-3 py-2 border border-gray-300 rounded-lg text-sm md:text-base'
                >
                  {[1, 2, 3, 4, 5, 10].map((num) => (
                    <option key={num} value={num}>
                      {num}
                    </option>
                  ))}
                </select>
              </div>
              <button
                onClick={handleAddToCart}
                disabled={!product.inStock}
                className={`flex-1 py-2 md:py-3 rounded-lg font-bold text-white transition text-sm md:text-base ${
                  product.inStock
                    ? 'bg-purple-600 hover:bg-purple-700'
                    : 'bg-gray-400 cursor-not-allowed'
                }`}
              >
                Add to Cart
              </button>
            </div>

            {/* Specifications */}
            {product.specifications && Object.keys(product.specifications).length > 0 && (
              <div className='bg-gray-50 p-4 rounded-lg'>
                <h3 className='text-base md:text-lg font-bold text-gray-800 mb-3'>
                  Specifications
                </h3>
                <table className='w-full text-xs md:text-sm'>
                  <tbody>
                    {Object.entries(product.specifications).map(([key, value]) => (
                      <tr key={key} className='border-b'>
                        <td className='py-2 text-gray-600 font-semibold capitalize'>
                          {key}:
                        </td>
                        <td className='py-2 text-gray-800'>{value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>

        {/* Related Products Section */}
        <div className='mt-12'>
          <h2 className='text-2xl font-bold text-gray-800 mb-6'>
            Related Products
          </h2>
          <div className='grid md:grid-cols-3 gap-6'>
            {products.slice(0, 3).map((relatedProduct) => (
              <div
                key={relatedProduct.id}
                className='bg-white rounded-lg shadow-md p-4 hover:shadow-lg transition'
              >
                <div className='bg-gray-100 h-40 rounded-lg flex items-center justify-center overflow-hidden mb-4'>
                  <img 
                    src={relatedProduct.image} 
                    alt={relatedProduct.name}
                    className='w-full h-full object-cover'
                  />
                </div>
                <h3 className='font-bold text-gray-800 mb-2'>{relatedProduct.name}</h3>
                <p className='text-purple-600 font-bold text-lg mb-4'>${relatedProduct.price}</p>
                <Link
                  to={`/product/${relatedProduct.id}`}
                  className='w-full bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-700 transition text-center block'
                >
                  View Details
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductsDetails;
