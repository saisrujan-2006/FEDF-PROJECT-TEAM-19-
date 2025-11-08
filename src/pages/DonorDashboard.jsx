import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import Navbar from '../components/Navbar';
import StatsCard from '../components/StatsCard';
import Modal from '../components/Modal';
import { Package, CheckCircle, Clock, Plus, Edit, Trash2 } from 'lucide-react';

const DonorDashboard = () => {
  const { user } = useAuth();
  const { donations, addDonation, updateDonation, deleteDonation } = useData();
  const [showModal, setShowModal] = useState(false);
  const [editingDonation, setEditingDonation] = useState(null);
  const [formData, setFormData] = useState({
    foodType: '',
    quantity: '',
    description: '',
    expiryDate: '',
    location: '',
    pickupTime: ''
  });

  const myDonations = donations.filter(d => d.donorId === user?.id || d.donorName === user?.name);

  const stats = {
    totalDonations: myDonations.length,
    activeDonations: myDonations.filter(d => d.status === 'available' || d.status === 'pending').length,
    completedDonations: myDonations.filter(d => d.status === 'completed').length,
    claimedDonations: myDonations.filter(d => d.status === 'claimed').length
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (editingDonation) {
      updateDonation(editingDonation.id, formData);
    } else {
      addDonation({
        ...formData,
        donorId: user.id,
        donorName: user.name
      });
    }

    setShowModal(false);
    setEditingDonation(null);
    setFormData({
      foodType: '',
      quantity: '',
      description: '',
      expiryDate: '',
      location: '',
      pickupTime: ''
    });
  };

  const handleEdit = (donation) => {
    setEditingDonation(donation);
    setFormData({
      foodType: donation.foodType,
      quantity: donation.quantity,
      description: donation.description,
      expiryDate: donation.expiryDate.split('T')[0],
      location: donation.location,
      pickupTime: donation.pickupTime
    });
    setShowModal(true);
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this donation?')) {
      deleteDonation(id);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const getStatusBadge = (status) => {
    const badges = {
      pending: 'badge badge-warning',
      available: 'badge badge-success',
      claimed: 'badge badge-info',
      completed: 'badge badge-success',
      rejected: 'badge badge-danger'
    };
    return badges[status] || 'badge';
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Food Donor Dashboard</h1>
            <p className="text-gray-600 mt-2">Manage your food donations</p>
          </div>
          <button
            onClick={() => {
              setEditingDonation(null);
              setFormData({
                foodType: '',
                quantity: '',
                description: '',
                expiryDate: '',
                location: '',
                pickupTime: ''
              });
              setShowModal(true);
            }}
            className="btn-primary flex items-center space-x-2"
          >
            <Plus className="w-5 h-5" />
            <span>New Donation</span>
          </button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatsCard
            title="Total Donations"
            value={stats.totalDonations}
            icon={Package}
            color="primary"
          />
          <StatsCard
            title="Active"
            value={stats.activeDonations}
            icon={Clock}
            color="warning"
          />
          <StatsCard
            title="Claimed"
            value={stats.claimedDonations}
            icon={CheckCircle}
            color="info"
          />
          <StatsCard
            title="Completed"
            value={stats.completedDonations}
            icon={CheckCircle}
            color="success"
          />
        </div>

        {/* Donations List */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-xl font-semibold text-gray-900">My Donations</h2>
          </div>
          
          <div className="p-6">
            {myDonations.length === 0 ? (
              <div className="text-center py-12">
                <Package className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No donations yet</h3>
                <p className="text-gray-600 mb-4">Start making a difference by creating your first donation</p>
                <button
                  onClick={() => setShowModal(true)}
                  className="btn-primary"
                >
                  Create Donation
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {myDonations.map((donation) => (
                  <div key={donation.id} className="card">
                    <div className="flex justify-between items-start mb-4">
                      <h3 className="text-lg font-semibold text-gray-900">{donation.foodType}</h3>
                      <span className={getStatusBadge(donation.status)}>
                        {donation.status}
                      </span>
                    </div>
                    
                    <div className="space-y-2 mb-4">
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
                      {donation.claimedByName && (
                        <p className="text-sm text-gray-600">
                          <span className="font-medium">Claimed by:</span> {donation.claimedByName}
                        </p>
                      )}
                    </div>

                    <p className="text-sm text-gray-700 mb-4">{donation.description}</p>

                    <div className="flex space-x-2">
                      {donation.status === 'pending' && (
                        <>
                          <button
                            onClick={() => handleEdit(donation)}
                            className="flex-1 btn-secondary flex items-center justify-center space-x-1"
                          >
                            <Edit className="w-4 h-4" />
                            <span>Edit</span>
                          </button>
                          <button
                            onClick={() => handleDelete(donation.id)}
                            className="flex-1 btn-danger flex items-center justify-center space-x-1"
                          >
                            <Trash2 className="w-4 h-4" />
                            <span>Delete</span>
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Donation Form Modal */}
      <Modal
        isOpen={showModal}
        onClose={() => {
          setShowModal(false);
          setEditingDonation(null);
        }}
        title={editingDonation ? 'Edit Donation' : 'Create New Donation'}
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Food Type
            </label>
            <select
              name="foodType"
              value={formData.foodType}
              onChange={handleChange}
              className="input-field"
              required
            >
              <option value="">Select food type</option>
              <option value="Prepared Meals">Prepared Meals</option>
              <option value="Packaged Food">Packaged Food</option>
              <option value="Fresh Produce">Fresh Produce</option>
              <option value="Baked Goods">Baked Goods</option>
              <option value="Dairy Products">Dairy Products</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Quantity
            </label>
            <input
              type="text"
              name="quantity"
              value={formData.quantity}
              onChange={handleChange}
              className="input-field"
              placeholder="e.g., 50 servings, 20 kg"
              required
            />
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
              placeholder="Describe the food items..."
              required
            ></textarea>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Expiry Date
            </label>
            <input
              type="date"
              name="expiryDate"
              value={formData.expiryDate}
              onChange={handleChange}
              className="input-field"
              min={new Date().toISOString().split('T')[0]}
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Location
            </label>
            <input
              type="text"
              name="location"
              value={formData.location}
              onChange={handleChange}
              className="input-field"
              placeholder="Pickup location"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Preferred Pickup Time
            </label>
            <select
              name="pickupTime"
              value={formData.pickupTime}
              onChange={handleChange}
              className="input-field"
              required
            >
              <option value="">Select time</option>
              <option value="Morning (9-11 AM)">Morning (9-11 AM)</option>
              <option value="Afternoon (12-3 PM)">Afternoon (12-3 PM)</option>
              <option value="Evening (6-8 PM)">Evening (6-8 PM)</option>
              <option value="Flexible">Flexible</option>
            </select>
          </div>

          <div className="flex space-x-3 pt-4">
            <button type="submit" className="flex-1 btn-primary">
              {editingDonation ? 'Update Donation' : 'Create Donation'}
            </button>
            <button
              type="button"
              onClick={() => {
                setShowModal(false);
                setEditingDonation(null);
              }}
              className="flex-1 btn-secondary"
            >
              Cancel
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default DonorDashboard;
