import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import Navbar from '../components/Navbar';
import StatsCard from '../components/StatsCard';
import Modal from '../components/Modal';
import { Package, ShoppingCart, CheckCircle, Plus, Search } from 'lucide-react';

const RecipientDashboard = () => {
  const { user } = useAuth();
  const { donations, requests, addRequest, claimDonation } = useData();
  const [showRequestModal, setShowRequestModal] = useState(false);
  const [showBrowseModal, setShowBrowseModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [formData, setFormData] = useState({
    foodType: '',
    quantity: '',
    urgency: 'medium',
    description: ''
  });

  const myRequests = requests.filter(r => r.orgId === user?.id || r.orgName === user?.name);
  const claimedDonations = donations.filter(d => d.claimedBy === user?.id || d.claimedByName === user?.name);
  const availableDonations = donations.filter(d => d.status === 'available');

  const stats = {
    totalRequests: myRequests.length,
    claimedDonations: claimedDonations.length,
    completedDonations: claimedDonations.filter(d => d.status === 'completed').length,
    availableDonations: availableDonations.length
  };

  const handleSubmitRequest = (e) => {
    e.preventDefault();
    addRequest({
      ...formData,
      orgId: user.id,
      orgName: user.name
    });
    setShowRequestModal(false);
    setFormData({
      foodType: '',
      quantity: '',
      urgency: 'medium',
      description: ''
    });
  };

  const handleClaimDonation = (donation) => {
    if (window.confirm(`Claim this donation: ${donation.foodType}?`)) {
      claimDonation(donation.id, user.id, user.name);
      setShowBrowseModal(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const filteredDonations = availableDonations.filter(donation =>
    donation.foodType.toLowerCase().includes(searchTerm.toLowerCase()) ||
    donation.location.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusBadge = (status) => {
    const badges = {
      pending: 'badge badge-warning',
      approved: 'badge badge-success',
      rejected: 'badge badge-danger',
      claimed: 'badge badge-info',
      completed: 'badge badge-success'
    };
    return badges[status] || 'badge';
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Recipient Dashboard</h1>
            <p className="text-gray-600 mt-2">Request and claim food donations</p>
          </div>
          <div className="flex space-x-3">
            <button
              onClick={() => setShowBrowseModal(true)}
              className="btn-secondary flex items-center space-x-2"
            >
              <Search className="w-5 h-5" />
              <span>Browse Donations</span>
            </button>
            <button
              onClick={() => setShowRequestModal(true)}
              className="btn-primary flex items-center space-x-2"
            >
              <Plus className="w-5 h-5" />
              <span>New Request</span>
            </button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatsCard
            title="My Requests"
            value={stats.totalRequests}
            icon={ShoppingCart}
            color="primary"
          />
          <StatsCard
            title="Claimed Donations"
            value={stats.claimedDonations}
            icon={Package}
            color="info"
          />
          <StatsCard
            title="Completed"
            value={stats.completedDonations}
            icon={CheckCircle}
            color="success"
          />
          <StatsCard
            title="Available Now"
            value={stats.availableDonations}
            icon={Package}
            color="warning"
          />
        </div>

        {/* Tabs */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* My Requests */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-xl font-semibold text-gray-900">My Requests</h2>
            </div>
            <div className="p-6">
              {myRequests.length === 0 ? (
                <div className="text-center py-8">
                  <ShoppingCart className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                  <p className="text-gray-600">No requests yet</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {myRequests.map((request) => (
                    <div key={request.id} className="p-4 bg-gray-50 rounded-lg">
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="font-semibold text-gray-900">{request.foodType}</h3>
                        <span className={getStatusBadge(request.status)}>
                          {request.status}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 mb-2">
                        <span className="font-medium">Quantity:</span> {request.quantity}
                      </p>
                      <p className="text-sm text-gray-600 mb-2">
                        <span className="font-medium">Urgency:</span>{' '}
                        <span className={`badge ${request.urgency === 'high' ? 'badge-danger' : request.urgency === 'medium' ? 'badge-warning' : 'badge-info'}`}>
                          {request.urgency}
                        </span>
                      </p>
                      <p className="text-sm text-gray-700">{request.description}</p>
                      <p className="text-xs text-gray-500 mt-2">
                        {new Date(request.createdAt).toLocaleString()}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Claimed Donations */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-xl font-semibold text-gray-900">Claimed Donations</h2>
            </div>
            <div className="p-6">
              {claimedDonations.length === 0 ? (
                <div className="text-center py-8">
                  <Package className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                  <p className="text-gray-600">No claimed donations yet</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {claimedDonations.map((donation) => (
                    <div key={donation.id} className="p-4 bg-gray-50 rounded-lg">
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="font-semibold text-gray-900">{donation.foodType}</h3>
                        <span className={getStatusBadge(donation.status)}>
                          {donation.status}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 mb-1">
                        <span className="font-medium">From:</span> {donation.donorName}
                      </p>
                      <p className="text-sm text-gray-600 mb-1">
                        <span className="font-medium">Quantity:</span> {donation.quantity}
                      </p>
                      <p className="text-sm text-gray-600 mb-1">
                        <span className="font-medium">Location:</span> {donation.location}
                      </p>
                      <p className="text-sm text-gray-600 mb-1">
                        <span className="font-medium">Pickup:</span> {donation.pickupTime}
                      </p>
                      <p className="text-sm text-gray-700 mt-2">{donation.description}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Request Form Modal */}
      <Modal
        isOpen={showRequestModal}
        onClose={() => setShowRequestModal(false)}
        title="Create Food Request"
      >
        <form onSubmit={handleSubmitRequest} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Food Type Needed
            </label>
            <select
              name="foodType"
              value={formData.foodType}
              onChange={handleChange}
              className="input-field"
              required
            >
              <option value="">Select food type</option>
              <option value="Any">Any Food</option>
              <option value="Prepared Meals">Prepared Meals</option>
              <option value="Packaged Food">Packaged Food</option>
              <option value="Fresh Produce">Fresh Produce</option>
              <option value="Baked Goods">Baked Goods</option>
              <option value="Dairy Products">Dairy Products</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Quantity Needed
            </label>
            <input
              type="text"
              name="quantity"
              value={formData.quantity}
              onChange={handleChange}
              className="input-field"
              placeholder="e.g., 100 servings, 50 kg"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Urgency Level
            </label>
            <select
              name="urgency"
              value={formData.urgency}
              onChange={handleChange}
              className="input-field"
              required
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Description
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              className="input-field"
              rows="3"
              placeholder="Describe your need..."
              required
            ></textarea>
          </div>

          <div className="flex space-x-3 pt-4">
            <button type="submit" className="flex-1 btn-primary">
              Submit Request
            </button>
            <button
              type="button"
              onClick={() => setShowRequestModal(false)}
              className="flex-1 btn-secondary"
            >
              Cancel
            </button>
          </div>
        </form>
      </Modal>

      {/* Browse Donations Modal */}
      <Modal
        isOpen={showBrowseModal}
        onClose={() => setShowBrowseModal(false)}
        title="Available Donations"
        size="lg"
      >
        <div className="mb-4">
          <input
            type="text"
            placeholder="Search by food type or location..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="input-field"
          />
        </div>

        <div className="space-y-4 max-h-96 overflow-y-auto">
          {filteredDonations.length === 0 ? (
            <div className="text-center py-8">
              <Package className="w-12 h-12 text-gray-400 mx-auto mb-3" />
              <p className="text-gray-600">No available donations</p>
            </div>
          ) : (
            filteredDonations.map((donation) => (
              <div key={donation.id} className="p-4 bg-gray-50 rounded-lg">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h3 className="font-semibold text-gray-900 text-lg">{donation.foodType}</h3>
                    <p className="text-sm text-gray-600">{donation.donorName}</p>
                  </div>
                  <button
                    onClick={() => handleClaimDonation(donation)}
                    className="btn-primary"
                  >
                    Claim
                  </button>
                </div>
                
                <div className="grid grid-cols-2 gap-2 mb-3">
                  <p className="text-sm text-gray-600">
                    <span className="font-medium">Quantity:</span> {donation.quantity}
                  </p>
                  <p className="text-sm text-gray-600">
                    <span className="font-medium">Location:</span> {donation.location}
                  </p>
                  <p className="text-sm text-gray-600">
                    <span className="font-medium">Pickup:</span> {donation.pickupTime}
                  </p>
                  <p className="text-sm text-gray-600">
                    <span className="font-medium">Expires:</span>{' '}
                    {new Date(donation.expiryDate).toLocaleDateString()}
                  </p>
                </div>

                <p className="text-sm text-gray-700">{donation.description}</p>
              </div>
            ))
          )}
        </div>
      </Modal>
    </div>
  );
};

export default RecipientDashboard;
