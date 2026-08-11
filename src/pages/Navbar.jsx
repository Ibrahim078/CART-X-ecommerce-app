import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { logout } from "../features/auth/authSlice"; // ✅ FIXED IMPORT

const Navbar = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);

  const { user } = useSelector((state) => state.auth);

  const handleLogout = () => {
    dispatch(logout()); // ✅ FIXED FUNCTION
    navigate("/login");
  };

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <>
      <nav className="bg-white shadow-md px-6 py-4 flex justify-between items-center relative">
        <div className="flex items-center gap-8">
          <Link to="/" className="text-2xl font-bold text-purple-600">
            Cart-X
          </Link>

          <div className="hidden md:flex items-center gap-6">
            <Link to="/" className="text-gray-700 hover:text-purple-600 transition">
              Home
            </Link>
            <Link to="/products" className="text-gray-700 hover:text-purple-600 transition">
              Products
            </Link>
            {user && (
              <>
                <Link to="/orders" className="text-gray-700 hover:text-purple-600 transition">
                  Orders
                </Link>
                <Link to="/cart" className="text-gray-700 hover:text-purple-600 transition">
                  Cart
                </Link>
              </>
            )}
          </div>
        </div>

        <button
          onClick={toggleMenu}
          className="md:hidden flex flex-col gap-1.5"
        >
          <span className={`w-6 h-0.5 bg-gray-700 ${isOpen ? "rotate-45 translate-y-2" : ""}`}></span>
          <span className={`w-6 h-0.5 bg-gray-700 ${isOpen ? "opacity-0" : ""}`}></span>
          <span className={`w-6 h-0.5 bg-gray-700 ${isOpen ? "-rotate-45 -translate-y-2" : ""}`}></span>
        </button>

        <div className="hidden md:flex items-center gap-4">
          {user ? (
            <>
              <span className="text-gray-700 text-sm">{user.email}</span>

              <button
                onClick={handleLogout}
                className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="text-purple-600 font-semibold hover:underline">
                Login
              </Link>
              <Link to="/register" className="bg-purple-600 text-white px-4 py-2 rounded-lg">
                Register
              </Link>
            </>
          )}
        </div>
      </nav>

      {isOpen && (
        <div className="md:hidden bg-white border-t shadow-md">
          <div className="px-6 py-4 flex flex-col gap-4">
            <Link to="/" onClick={() => setIsOpen(false)}>Home</Link>
            <Link to="/products" onClick={() => setIsOpen(false)}>Products</Link>

            {user && (
              <>
                <Link to="/orders" onClick={() => setIsOpen(false)}>Orders</Link>
                <Link to="/cart" onClick={() => setIsOpen(false)}>Cart</Link>
              </>
            )}

            <hr />

            {user ? (
              <>
                <span>{user.email}</span>
                <button
                  onClick={() => {
                    handleLogout();
                    setIsOpen(false);
                  }}
                  className="bg-purple-600 text-white px-4 py-2 rounded-lg"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" onClick={() => setIsOpen(false)}>Login</Link>
                <Link to="/register" onClick={() => setIsOpen(false)}>Register</Link>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;