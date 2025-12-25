// app/track-order/page.jsx
'use client';

import { useState, FormEvent, ChangeEvent } from 'react';
import { FaSearch, FaMotorcycle, FaClock, FaCheckCircle, FaTruck, FaUser, FaPhone, FaMapMarkerAlt, FaShoppingBag, FaStore, FaSun, FaMoon } from 'react-icons/fa';
import Image from 'next/image';

// Define TypeScript interfaces for type safety
interface OrderItem {
  name: string;
  quantity: number;
  price: number;
}

interface StatusHistoryItem {
  status: string;
  time: string;
  completed: boolean;
}

interface OrderDetails {
  orderId: string;
  status: 'preparing' | 'on_the_way' | 'delivered' | 'received';
  estimatedDelivery: string;
  customerName: string;
  phone: string;
  address: string;
  items: OrderItem[];
  total: number;
  deliveryFee: number;
  grandTotal: number;
  orderTime: string;
  riderName: string;
  riderPhone: string;
  statusHistory: StatusHistoryItem[];
}

export default function TrackOrderPage() {
  const [orderId, setOrderId] = useState<string>('');
  const [phoneNumber, setPhoneNumber] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [orderDetails, setOrderDetails] = useState<OrderDetails | null>(null);
  
  // Mock order data for demonstration
  const mockOrder: OrderDetails = {
    orderId: 'KFC-789456123',
    status: 'on_the_way',
    estimatedDelivery: '30-45 min',
    customerName: 'Ali Ahmed',
    phone: '+92 312 3456789',
    address: 'House 123, Street 45, Block D, Karachi',
    items: [
      { name: 'Zinger Burger', quantity: 2, price: 850 },
      { name: 'Chicken & Rice Meal', quantity: 1, price: 650 },
      { name: 'French Fries (Large)', quantity: 1, price: 300 },
      { name: 'Pepsi (1.5L)', quantity: 1, price: 200 }
    ],
    total: 2000,
    deliveryFee: 150,
    grandTotal: 2150,
    orderTime: '6:45 PM',
    riderName: 'Muhammad Hassan',
    riderPhone: '+92 300 1234567',
    statusHistory: [
      { status: 'Order Placed', time: '6:45 PM', completed: true },
      { status: 'Order Confirmed', time: '6:48 PM', completed: true },
      { status: 'Food Preparation', time: '7:00 PM', completed: true },
      { status: 'Quality Check', time: '7:15 PM', completed: true },
      { status: 'On the Way', time: '7:20 PM', completed: true },
      { status: 'Delivered', time: 'Estimated 7:50 PM', completed: false }
    ]
  };

  const handleTrackOrder = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!orderId.trim() && !phoneNumber.trim()) {
      alert('Please enter either Order ID or Phone Number');
      return;
    }
    
    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      setOrderDetails(mockOrder);
      setIsLoading(false);
    }, 1500);
  };

  const getStatusIcon = (status: OrderDetails['status']) => {
    switch(status) {
      case 'preparing': return <FaClock className="text-yellow-500" />;
      case 'on_the_way': return <FaMotorcycle className="text-blue-500" />;
      case 'delivered': return <FaCheckCircle className="text-green-500" />;
      default: return <FaClock className="text-gray-500" />;
    }
  };

  const getStatusColor = (status: OrderDetails['status']) => {
    switch(status) {
      case 'preparing': return 'bg-yellow-100 text-yellow-800';
      case 'on_the_way': return 'bg-blue-100 text-blue-800';
      case 'delivered': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusText = (status: OrderDetails['status']) => {
    switch(status) {
      case 'preparing': return 'Preparing Your Order';
      case 'on_the_way': return 'On the Way';
      case 'delivered': return 'Delivered';
      default: return 'Order Received';
    }
  };

  const handleOrderIdChange = (e: ChangeEvent<HTMLInputElement>) => {
    setOrderId(e.target.value);
  };

  const handlePhoneNumberChange = (e: ChangeEvent<HTMLInputElement>) => {
    setPhoneNumber(e.target.value);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="container mx-auto px-4 py-3">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-8">
              <div className="flex items-center">
                <div className="w-10 h-10 bg-red-600 rounded-full flex items-center justify-center overflow-hidden">
                  <Image 
                    src="/kfc-logo.png" 
                    alt="KFC Logo" 
                    width={40}
                    height={40}
                    className="w-full h-full object-contain p-1"
                    priority
                  />
                </div>
                <h1 className="ml-3 text-2xl font-bold text-gray-800">KFC Pakistan</h1>
              </div>
              
              <nav className="hidden md:flex space-x-6">
                <a href="/" className="flex items-center text-gray-600 hover:text-red-600">
                  <FaShoppingBag className="mr-2" />
                  Delivery
                </a>
                <a href="/" className="flex items-center text-gray-600 hover:text-red-600">
                  <FaStore className="mr-2" />
                  Pickup
                </a>
                <a href="/track-order" className="flex items-center text-red-600 font-semibold">
                  Track Order
                </a>
              </nav>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="flex items-center bg-gray-100 rounded-full p-1">
                <button className="flex items-center justify-center w-10 h-10 rounded-full bg-white shadow">
                  <FaSun className="text-yellow-500" />
                </button>
                <button className="flex items-center justify-center w-10 h-10 rounded-full">
                  <FaMoon className="text-gray-500" />
                </button>
              </div>
              
              <div className="relative">
                <div className="w-10 h-10 bg-red-600 rounded-full flex items-center justify-center text-white font-bold">
                  0
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Track Order Header */}
          <div className="text-center mb-10">
            <h1 className="text-4xl font-bold text-gray-800 mb-4">Track Your Order</h1>
            <p className="text-gray-600 text-lg">Enter your Order ID or Phone Number to track your KFC delivery</p>
          </div>

          {/* Track Order Form */}
          <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
            <form onSubmit={handleTrackOrder} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-gray-700 mb-2 font-medium">
                    Order ID
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      value={orderId}
                      onChange={handleOrderIdChange}
                      placeholder="Enter Order ID (e.g., KFC-789456123)"
                      className="w-full h-14 pl-12 pr-4 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500"
                    />
                    <FaShoppingBag className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
                  </div>
                  <p className="mt-2 text-sm text-gray-500">Find your Order ID in confirmation email/SMS</p>
                </div>

                <div>
                  <label className="block text-gray-700 mb-2 font-medium">
                    Phone Number
                  </label>
                  <div className="relative">
                    <input
                      type="tel"
                      value={phoneNumber}
                      onChange={handlePhoneNumberChange}
                      placeholder="Enter phone number used for order"
                      className="w-full h-14 pl-12 pr-4 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500"
                    />
                    <FaPhone className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
                  </div>
                  <p className="mt-2 text-sm text-gray-500">Enter phone number with country code</p>
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full md:w-auto px-12 h-14 bg-gradient-to-r from-red-600 to-red-700 text-white font-semibold rounded-xl hover:from-red-700 hover:to-red-800 focus:outline-none focus:ring-4 focus:ring-red-300 disabled:opacity-70 disabled:cursor-not-allowed transition flex items-center justify-center mx-auto"
              >
                {isLoading ? (
                  <span className="flex items-center">
                    <svg className="animate-spin h-5 w-5 mr-3 text-white" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"/>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                    </svg>
                    Tracking Order...
                  </span>
                ) : (
                  <span className="flex items-center">
                    <FaSearch className="mr-3" />
                    Track Order
                  </span>
                )}
              </button>
            </form>
          </div>

          {/* Order Details */}
          {orderDetails && (
            <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
                <div>
                  <h2 className="text-2xl font-bold text-gray-800 mb-2">Order #{orderDetails.orderId}</h2>
                  <div className={`inline-flex items-center px-4 py-2 rounded-full ${getStatusColor(orderDetails.status)} font-medium`}>
                    <span className="mr-2">{getStatusIcon(orderDetails.status)}</span>
                    {getStatusText(orderDetails.status)}
                  </div>
                </div>
                <div className="mt-4 md:mt-0">
                  <p className="text-gray-600">Estimated Delivery</p>
                  <p className="text-2xl font-bold text-red-600">{orderDetails.estimatedDelivery}</p>
                </div>
              </div>

              {/* Order Progress */}
              <div className="mb-10">
                <h3 className="text-xl font-semibold text-gray-800 mb-6">Order Status</h3>
                <div className="relative">
                  <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gray-200"></div>
                  <div className="space-y-8 relative">
                    {orderDetails.statusHistory.map((step, index) => (
                      <div key={index} className="flex items-start">
                        <div className={`w-16 h-16 rounded-full flex items-center justify-center z-10 ${step.completed ? 'bg-green-500' : 'bg-gray-300'}`}>
                          {step.completed ? (
                            <FaCheckCircle className="text-white text-2xl" />
                          ) : (
                            <span className="text-white font-bold">{index + 1}</span>
                          )}
                        </div>
                        <div className="ml-6">
                          <h4 className={`text-lg font-medium ${step.completed ? 'text-gray-800' : 'text-gray-500'}`}>
                            {step.status}
                          </h4>
                          <p className={`mt-1 ${step.completed ? 'text-gray-600' : 'text-gray-400'}`}>
                            {step.time}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Order Items */}
                <div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-4">Order Items</h3>
                  <div className="space-y-4">
                    {orderDetails.items.map((item, index) => (
                      <div key={index} className="flex justify-between items-center py-3 border-b border-gray-200">
                        <div>
                          <p className="font-medium text-gray-800">{item.name}</p>
                          <p className="text-sm text-gray-500">Quantity: {item.quantity}</p>
                        </div>
                        <p className="font-semibold text-gray-800">Rs. {item.price}</p>
                      </div>
                    ))}
                  </div>
                  <div className="mt-6 pt-6 border-t border-gray-200">
                    <div className="flex justify-between text-gray-600 mb-2">
                      <span>Subtotal</span>
                      <span>Rs. {orderDetails.total}</span>
                    </div>
                    <div className="flex justify-between text-gray-600 mb-2">
                      <span>Delivery Fee</span>
                      <span>Rs. {orderDetails.deliveryFee}</span>
                    </div>
                    <div className="flex justify-between text-lg font-bold text-gray-800 mt-4 pt-4 border-t border-gray-200">
                      <span>Total Amount</span>
                      <span>Rs. {orderDetails.grandTotal}</span>
                    </div>
                  </div>
                </div>

                {/* Delivery Information */}
                <div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-4">Delivery Information</h3>
                  <div className="space-y-6">
                    <div className="flex items-start">
                      <FaUser className="text-red-600 mt-1 mr-4" />
                      <div>
                        <p className="text-sm text-gray-500">Customer Name</p>
                        <p className="font-medium text-gray-800">{orderDetails.customerName}</p>
                      </div>
                    </div>
                    <div className="flex items-start">
                      <FaPhone className="text-red-600 mt-1 mr-4" />
                      <div>
                        <p className="text-sm text-gray-500">Phone Number</p>
                        <p className="font-medium text-gray-800">{orderDetails.phone}</p>
                      </div>
                    </div>
                    <div className="flex items-start">
                      <FaMapMarkerAlt className="text-red-600 mt-1 mr-4" />
                      <div>
                        <p className="text-sm text-gray-500">Delivery Address</p>
                        <p className="font-medium text-gray-800">{orderDetails.address}</p>
                      </div>
                    </div>
                    <div className="bg-blue-50 rounded-xl p-6">
                      <h4 className="font-semibold text-gray-800 mb-4 flex items-center">
                        <FaMotorcycle className="mr-3 text-blue-600" />
                        Delivery Rider
                      </h4>
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium text-gray-800">{orderDetails.riderName}</p>
                          <p className="text-sm text-gray-600 mt-1">{orderDetails.riderPhone}</p>
                        </div>
                        <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
                          Call Rider
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-8 border-t border-gray-200">
                <div className="flex flex-col sm:flex-row justify-between items-center">
                  <p className="text-gray-600 mb-4 sm:mb-0">
                    Need help? <a href="#" className="text-red-600 font-semibold hover:underline">Contact Support</a>
                  </p>
                  <div className="flex space-x-4">
                    <button className="px-6 py-3 border border-red-600 text-red-600 font-semibold rounded-lg hover:bg-red-50 transition">
                      View Order Details
                    </button>
                    <button className="px-6 py-3 bg-red-600 text-white font-semibold rounded-lg hover:bg-red-700 transition">
                      Order Again
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Help Section */}
          {!orderDetails && (
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h3 className="text-xl font-semibold text-gray-800 mb-6">Need Help Tracking Your Order?</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center p-6 border border-gray-200 rounded-xl">
                  <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <FaShoppingBag className="text-red-600 text-xl" />
                  </div>
                  <h4 className="font-semibold text-gray-800 mb-2">Check Email/SMS</h4>
                  <p className="text-gray-600 text-sm">Look for order confirmation email or SMS from KFC for your Order ID</p>
                </div>
                <div className="text-center p-6 border border-gray-200 rounded-xl">
                  <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <FaPhone className="text-red-600 text-xl" />
                  </div>
                  <h4 className="font-semibold text-gray-800 mb-2">Use Phone Number</h4>
                  <p className="text-gray-600 text-sm">Enter the phone number you used when placing the order</p>
                </div>
                <div className="text-center p-6 border border-gray-200 rounded-xl">
                  <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <FaClock className="text-red-600 text-xl" />
                  </div>
                  <h4 className="font-semibold text-gray-800 mb-2">Real-time Tracking</h4>
                  <p className="text-gray-600 text-sm">Track your order status in real-time from preparation to delivery</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}