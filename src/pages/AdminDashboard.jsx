import React, { useState } from 'react';
import { useData } from '../context/DataContext';
import Navbar from '../components/Navbar';
import StatsCard from '../components/StatsCard';
import Modal from '../components/Modal';
import { Users, Package, CheckCircle, AlertCircle, TrendingUp, Eye, Check, X } from 'lucide-react';

const AdminDashboard = () => {
  const { donations, requests, users, updateDonation, updateRequest, updateUser } = useData();
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedItem, setSelectedItem] = useState(null);
  const [showModal, setShowModal] = useState(false);

  const stats = {
    totalDonations: donations.length,
    activeDonations: donations.filter(d => d.status === 'available').length,
    completedDonations: donations.filter(d => d.status === 'completed').length,
    totalUsers: users.length,
    pendingApprovals: donations.filter(d => d.status === 'pending').length + requests.filter(r => r.status === 'pending').length
  };

  const handleApproveDonation = (id) => {
    updateDonation(id, { status: 'available', approvedAt: new Date().toISOString() });
  };

  const handleRejectDonation = (id) => {
    updateDonation(id, { status: 'rejected', rejectedAt: new Date().toISOString() });
  };

  const handleApproveRequest = (id) => {
    updateRequest(id, { status: 'approved', approvedAt: new Date().toISOString() });
  };

  const handleRejectRequest = (id) => {
    updateRequest(id, { status: 'rejected', rejectedAt: new Date().toISOString() });
  };

  const handleViewDetails = (item, type) => {
    setSelectedItem({ ...item, type });
    setShowModal(true);
  };

  const getStatusBadge = (status) => {
    const badges = {
      pending: 'badge badge-warning',
      available: 'badge badge-success',
      claimed: 'badge badge-info',
      completed: 'badge badge-success',
      rejected: 'badge badge-danger',
      approved: 'badge badge-success'
    };
    return badges[status] || 'badge';
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
          <p className="text-gray-600 mt-2">Manage and monitor platform operations</p>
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
            title="Active Donations"
            value={stats.activeDonations}
            icon={TrendingUp}
            color="success"
          />
          <StatsCard
            title="Total Users"
            value={stats.totalUsers}
            icon={Users}
            color="info"
          />
          <StatsCard
            title="Pending Approvals"
            value={stats.pendingApprovals}
            icon={AlertCircle}
            color="warning"
          />
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 mb-6">
          <div className="border-b border-gray-200">
            <nav className="flex space-x-8 px-6" aria-label="Tabs">
              {['overview', 'donations', 'requests', 'users'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`py-4 px-1 border-b-2 font-medium text-sm capitalize ${
                    activeTab === tab
                      ? 'border-primary-500 text-primary-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </nav>
          </div>

          <div className="p-6">
            {activeTab === 'overview' && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h3>
                  <div className="space-y-3">
                    {[...donations, ...requests]
                      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
                      .slice(0, 5)
                      .map((item) => (
                        <div key={item.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                          <div>
                            <p className="font-medium text-gray-900">
                              {item.foodType || item.orgName}
                            </p>
                            <p className="text-sm text-gray-500">
                              {new Date(item.createdAt).toLocaleString()}
                            </p>
                          </div>
                          <span className={getStatusBadge(item.status)}>
                            {item.status}
                          </span>
                        </div>
                      ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'donations' && (
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Manage Donations</h3>
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Donor
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Food Type
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Quantity
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Status
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Actions
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {donations.map((donation) => (
                        <tr key={donation.id}>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                            {donation.donorName}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            {donation.foodType}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            {donation.quantity}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className={getStatusBadge(donation.status)}>
                              {donation.status}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                            <button
                              onClick={() => handleViewDetails(donation, 'donation')}
                              className="text-blue-600 hover:text-blue-900"
                            >
                              <Eye className="w-4 h-4 inline" />
                            </button>
                            {donation.status === 'pending' && (
                              <>
                                <button
                                  onClick={() => handleApproveDonation(donation.id)}
                                  className="text-green-600 hover:text-green-900"
                                >
                                  <Check className="w-4 h-4 inline" />
                                </button>
                                <button
                                  onClick={() => handleRejectDonation(donation.id)}
                                  className="text-red-600 hover:text-red-900"
                                >
                                  <X className="w-4 h-4 inline" />
                                </button>
                              </>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeTab === 'requests' && (
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Manage Requests</h3>
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Organization
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Food Type
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Quantity
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Urgency
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Status
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Actions
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {requests.map((request) => (
                        <tr key={request.id}>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                            {request.orgName}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            {request.foodType}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            {request.quantity}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className={`badge ${request.urgency === 'high' ? 'badge-danger' : request.urgency === 'medium' ? 'badge-warning' : 'badge-info'}`}>
                              {request.urgency}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className={getStatusBadge(request.status)}>
                              {request.status}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                            <button
                              onClick={() => handleViewDetails(request, 'request')}
                              className="text-blue-600 hover:text-blue-900"
                            >
                              <Eye className="w-4 h-4 inline" />
                            </button>
                            {request.status === 'pending' && (
                              <>
                                <button
                                  onClick={() => handleApproveRequest(request.id)}
                                  className="text-green-600 hover:text-green-900"
                                >
                                  <Check className="w-4 h-4 inline" />
                                </button>
                                <button
                                  onClick={() => handleRejectRequest(request.id)}
                                  className="text-red-600 hover:text-red-900"
                                >
                                  <X className="w-4 h-4 inline" />
                                </button>
                              </>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeTab === 'users' && (
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Manage Users</h3>
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Name
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Email
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Role
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Status
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Joined
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {users.map((user) => (
                        <tr key={user.id}>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                            {user.name}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            {user.email}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 capitalize">
                            {user.role}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className={`badge ${user.status === 'active' ? 'badge-success' : 'badge-danger'}`}>
                              {user.status}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            {new Date(user.joinedDate).toLocaleDateString()}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Details Modal */}
      <Modal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title={selectedItem?.type === 'donation' ? 'Donation Details' : 'Request Details'}
      >
        {selectedItem && (
          <div className="space-y-4">
            {selectedItem.type === 'donation' ? (
              <>
                <div>
                  <label className="text-sm font-medium text-gray-700">Donor</label>
                  <p className="mt-1 text-gray-900">{selectedItem.donorName}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700">Food Type</label>
                  <p className="mt-1 text-gray-900">{selectedItem.foodType}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700">Quantity</label>
                  <p className="mt-1 text-gray-900">{selectedItem.quantity}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700">Description</label>
                  <p className="mt-1 text-gray-900">{selectedItem.description}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700">Location</label>
                  <p className="mt-1 text-gray-900">{selectedItem.location}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700">Expiry Date</label>
                  <p className="mt-1 text-gray-900">
                    {new Date(selectedItem.expiryDate).toLocaleDateString()}
                  </p>
                </div>
              </>
            ) : (
              <>
                <div>
                  <label className="text-sm font-medium text-gray-700">Organization</label>
                  <p className="mt-1 text-gray-900">{selectedItem.orgName}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700">Food Type Needed</label>
                  <p className="mt-1 text-gray-900">{selectedItem.foodType}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700">Quantity Needed</label>
                  <p className="mt-1 text-gray-900">{selectedItem.quantity}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700">Urgency</label>
                  <p className="mt-1 text-gray-900 capitalize">{selectedItem.urgency}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700">Description</label>
                  <p className="mt-1 text-gray-900">{selectedItem.description}</p>
                </div>
              </>
            )}
          </div>
        )}
      </Modal>
    </div>
  );
};

export default AdminDashboard;
