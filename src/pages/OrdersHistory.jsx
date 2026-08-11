import { useState } from 'react';
import { Link } from 'react-router-dom';

const OrdersHistory = () => {
  const [filter, setFilter] = useState('All');

  const allOrders = [
    {
      id: 'ORD-2024-001',
      date: '2024-01-15',
      total: 279.98,
      status: 'Delivered',
      items: 2,
    },
    {
      id: 'ORD-2024-002',
      date: '2024-01-20',
      total: 49.99,
      status: 'Delivered',
      items: 1,
    },
    {
      id: 'ORD-2024-003',
      date: '2024-01-22',
      total: 19.99,
      status: 'Delivered',
      items: 1,
    },
    {
      id: 'ORD-2024-004',
      date: '2024-01-25',
      total: 99.99,
      status: 'Returned',
      items: 1,
    },
    {
      id: 'ORD-2024-005',
      date: '2024-01-28',
      total: 159.98,
      status: 'Delivered',
      items: 2,
    },
    {
      id: 'ORD-2023-126',
      date: '2023-12-20',
      total: 34.99,
      status: 'Delivered',
      items: 1,
    },
  ];

  const filteredOrders =
    filter === 'All'
      ? allOrders
      : allOrders.filter((order) => order.status === filter);

  const getStatusColor = (status) => {
    switch (status) {
      case 'Delivered':
        return 'bg-green-100 text-green-800';
      case 'Returned':
        return 'bg-orange-100 text-orange-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const stats = {
    totalOrders: allOrders.length,
    totalSpent: allOrders.reduce((sum, order) => sum + order.total, 0),
    delivered: allOrders.filter((o) => o.status === 'Delivered').length,
    returned: allOrders.filter((o) => o.status === 'Returned').length,
  };

  return (
    <div className='min-h-screen bg-gray-50 py-8 md:py-12 px-4 md:px-6'>
      <div className='max-w-6xl mx-auto'>
        {/* Header */}
        <div className='mb-6 md:mb-8'>
          <h1 className='text-3xl md:text-4xl font-bold text-gray-800 mb-2'>
            Order History
          </h1>
          <p className='text-gray-600 text-sm md:text-base'>
            View all your past orders
          </p>
        </div>

        {/* Stats */}
        <div className='grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 mb-8'>
          <div className='bg-white rounded-lg shadow-md p-4 md:p-6'>
            <p className='text-gray-600 text-xs md:text-sm mb-2'>Total Orders</p>
            <p className='text-2xl md:text-3xl font-bold text-gray-800'>
              {stats.totalOrders}
            </p>
          </div>
          <div className='bg-white rounded-lg shadow-md p-4 md:p-6'>
            <p className='text-gray-600 text-xs md:text-sm mb-2'>Total Spent</p>
            <p className='text-xl md:text-3xl font-bold text-purple-600'>
              ${stats.totalSpent.toFixed(2)}
            </p>
          </div>
          <div className='bg-white rounded-lg shadow-md p-4 md:p-6'>
            <p className='text-gray-600 text-xs md:text-sm mb-2'>Delivered</p>
            <p className='text-2xl md:text-3xl font-bold text-green-600'>
              {stats.delivered}
            </p>
          </div>
          <div className='bg-white rounded-lg shadow-md p-4 md:p-6'>
            <p className='text-gray-600 text-xs md:text-sm mb-2'>Returned</p>
            <p className='text-2xl md:text-3xl font-bold text-orange-600'>
              {stats.returned}
            </p>
          </div>
        </div>

        {/* Filter Buttons */}
        <div className='flex gap-2 mb-6 flex-wrap'>
          {['All', 'Delivered', 'Returned'].map((status) => (
            <button
              key={status}
              onClick={() => setFilter(status)}
              className={`px-3 md:px-4 py-2 rounded-lg transition text-sm md:text-base ${
                filter === status
                  ? 'bg-purple-600 text-white'
                  : 'bg-white border border-gray-300 text-gray-700 hover:border-purple-600'
              }`}
            >
              {status}
            </button>
          ))}
        </div>

        {/* Orders Table */}
        <div className='bg-white rounded-lg shadow-md overflow-hidden overflow-x-auto'>
          <table className='w-full min-w-full'>
            <thead className='bg-gray-100 border-b'>
              <tr>
                <th className='px-4 md:px-6 py-3 md:py-4 text-left text-xs md:text-sm font-semibold text-gray-800'>
                  Order ID
                </th>
                <th className='px-4 md:px-6 py-3 md:py-4 text-left text-xs md:text-sm font-semibold text-gray-800'>
                  Date
                </th>
                <th className='px-4 md:px-6 py-3 md:py-4 text-left text-xs md:text-sm font-semibold text-gray-800'>
                  Items
                </th>
                <th className='px-4 md:px-6 py-3 md:py-4 text-left text-xs md:text-sm font-semibold text-gray-800'>
                  Amount
                </th>
                <th className='px-4 md:px-6 py-3 md:py-4 text-left text-xs md:text-sm font-semibold text-gray-800'>
                  Status
                </th>
                <th className='px-4 md:px-6 py-3 md:py-4 text-left text-xs md:text-sm font-semibold text-gray-800'>
                  Action
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredOrders.map((order) => (
                <tr key={order.id} className='border-b hover:bg-gray-50 transition'>
                  <td className='px-4 md:px-6 py-3 md:py-4 text-gray-800 font-semibold text-xs md:text-sm'>
                    {order.id}
                  </td>
                  <td className='px-4 md:px-6 py-3 md:py-4 text-gray-600 text-xs md:text-sm'>
                    {new Date(order.date).toLocaleDateString()}
                  </td>
                  <td className='px-4 md:px-6 py-3 md:py-4 text-gray-600 text-xs md:text-sm'>
                    {order.items}
                  </td>
                  <td className='px-4 md:px-6 py-3 md:py-4 text-gray-800 font-bold text-xs md:text-sm'>
                    ${order.total.toFixed(2)}
                  </td>
                  <td className='px-4 md:px-6 py-3 md:py-4 text-xs md:text-sm'>
                    <span
                      className={`inline-flex px-2 md:px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(
                        order.status
                      )}`}
                    >
                      {order.status}
                    </span>
                  </td>
                  <td className='px-4 md:px-6 py-3 md:py-4'>
                    <button className='text-purple-600 hover:text-purple-700 font-semibold text-xs md:text-sm'>
                      View
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {filteredOrders.length === 0 && (
            <div className='p-8 text-center'>
              <p className='text-gray-600 text-base md:text-lg'>
                No orders found
              </p>
            </div>
          )}
        </div>

        {/* Pagination */}
        <div className='mt-8 flex justify-center gap-2 flex-wrap'>
          <button className='px-3 md:px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition text-sm md:text-base'>
            Previous
          </button>
          <button className='px-3 md:px-4 py-2 bg-purple-600 text-white rounded-lg text-sm md:text-base'>
            1
          </button>
          <button className='px-3 md:px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition text-sm md:text-base'>
            2
          </button>
          <button className='px-3 md:px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition text-sm md:text-base'>
            Next
          </button>
        </div>

        {/* CTA */}
        <div className='mt-12 text-center'>
          <p className='text-gray-600 mb-4 text-sm md:text-base'>
            Need help with an order?
          </p>
          <Link
            to='/products'
            className='bg-purple-600 text-white px-6 md:px-8 py-2 md:py-3 rounded-lg hover:bg-purple-700 transition inline-block text-sm md:text-base'
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
};

export default OrdersHistory;
