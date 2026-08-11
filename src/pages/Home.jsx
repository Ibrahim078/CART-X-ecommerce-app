import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';

const Home = () => {
  const user = useSelector((state) => state.auth.user);

  return (
    <div className='min-h-screen bg-gray-50'>
      {/* Hero Section */}
      <section
  className="relative min-h-screen overflow-hidden bg-cover bg-center text-white px-6 flex items-center justify-center"
  style={{
    backgroundImage:
      "url('https://images.unsplash.com/photo-1531297484001-80022131f5a1?q=80&w=1120&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')",
  }}

      >
        <div className='absolute inset-0 bg-black/50' />
        <div className='relative z-10 max-w-6xl mx-auto text-center'>
          <h1 className='text-5xl md:text-6xl font-bold mb-6'>
            Welcome to Cart-X
          </h1>
          <p className='text-xl md:text-2xl mb-8 opacity-90'>
            Discover the best products at unbeatable prices
          </p>
          <div className='flex gap-4 justify-center flex-wrap'>
            <Link
              to='/products'
              className='bg-white text-purple-600 px-8 py-3 rounded-lg font-bold hover:bg-gray-100 transition'
            >
              Shop Now
            </Link>
            {!user && (
              <Link
                to='/register'
                className='border-2 border-white px-8 py-3 rounded-lg font-bold hover:bg-white hover:text-purple-600 transition'
              >
                Sign Up
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className='py-20 px-6 max-w-6xl mx-auto'>
        <h2 className='text-4xl font-bold text-center mb-12 text-gray-800'>
          Why Choose Us
        </h2>
        <div className='grid md:grid-cols-3 gap-8'>
          <div className='bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition'>
            <div className='text-4xl text-purple-600 mb-4'>🚚</div>
            <h3 className='text-xl font-bold mb-2 text-gray-800'>Fast Delivery</h3>
            <p className='text-gray-600'>
              Get your orders delivered quickly and safely to your doorstep
            </p>
          </div>
          <div className='bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition'>
            <div className='text-4xl text-purple-600 mb-4'>💯</div>
            <h3 className='text-xl font-bold mb-2 text-gray-800'>Quality Assured</h3>
            <p className='text-gray-600'>
              All products are carefully selected and verified for quality
            </p>
          </div>
          <div className='bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition'>
            <div className='text-4xl text-purple-600 mb-4'>🔒</div>
            <h3 className='text-xl font-bold mb-2 text-gray-800'>Secure Payment</h3>
            <p className='text-gray-600'>
              Your payments are secure and encrypted for maximum safety
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className='bg-purple-100 py-16 px-6'>
        <div className='max-w-4xl mx-auto text-center'>
          <h2 className='text-3xl font-bold text-gray-800 mb-4'>
            {user ? `Welcome back, ${user.email}!` : 'Ready to Start Shopping?'}
          </h2>
          <p className='text-gray-600 mb-6'>
            {user 
              ? 'Browse our latest products and add items to your cart'
              : 'Create an account or login to explore our exclusive products'
            }
          </p>
          <Link
            to='/products'
            className='bg-purple-600 text-white px-8 py-3 rounded-lg font-bold hover:bg-purple-700 transition inline-block'
          >
            Start Shopping
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
