import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { getCase, updateCase } from '../services/api';

function CaseDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [caseData, setCaseData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    status: '',
    last_follow_up_notes: ''
  });
  const [successMessage, setSuccessMessage] = useState('');

  useEffect(() => {
    fetchCaseDetails();
  }, [id]);

  const fetchCaseDetails = async () => {
    try {
      setLoading(true);
      const response = await getCase(id);
      setCaseData(response.data);
      setFormData({
        status: response.data.status,
        last_follow_up_notes: response.data.last_follow_up_notes || ''
      });
      setError(null);
    } catch (err) {
      setError('Failed to fetch case details. Please try again.');
      console.error('Error fetching case:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await updateCase(id, formData);
      setSuccessMessage('Case updated successfully!');
      setIsEditing(false);
      fetchCaseDetails();
      setTimeout(() => setSuccessMessage(''), 3000);
    } catch (err) {
      setError('Failed to update case. Please try again.');
      console.error('Error updating case:', err);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const formatAmount = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR'
    }).format(amount);
  };

  const getStatusColor = (status) => {
    const colors = {
      'New': 'bg-blue-100 text-blue-800',
      'In Follow-up': 'bg-yellow-100 text-yellow-800',
      'Partially Paid': 'bg-purple-100 text-purple-800',
      'Closed': 'bg-green-100 text-green-800'
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="text-xl text-gray-600">Loading case details...</div>
      </div>
    );
  }

  if (error && !caseData) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
          {error}
        </div>
        <button
          onClick={() => navigate('/')}
          className="mt-4 text-blue-600 hover:text-blue-800"
        >
          ← Back to Cases
        </button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-6">
        <Link to="/cases" className="text-blue-600 hover:text-blue-800">
          ← Back to Cases
        </Link>
      </div>

      {successMessage && (
        <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-4">
          {successMessage}
        </div>
      )}

      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          {error}
        </div>
      )}

      <div className="bg-white rounded-lg shadow-lg overflow-hidden">
        <div className="bg-blue-600 text-white px-6 py-4">
          <h1 className="text-2xl font-bold">Case Details</h1>
        </div>

        <div className="p-6">
          {/* Client Information */}
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-gray-800 mb-4 border-b pb-2">
              Client Information
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-600">Client Name</label>
                <p className="text-gray-900 font-semibold">{caseData.client.client_name}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-600">Company Name</label>
                <p className="text-gray-900">{caseData.client.company_name}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-600">Contact Person</label>
                <p className="text-gray-900">{caseData.client.contact_person}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-600">City</label>
                <p className="text-gray-900">{caseData.client.city}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-600">Phone</label>
                <p className="text-gray-900">{caseData.client.phone}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-600">Email</label>
                <p className="text-gray-900">{caseData.client.email}</p>
              </div>
            </div>
          </div>

          {/* Invoice Information */}
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-gray-800 mb-4 border-b pb-2">
              Invoice Information
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-600">Invoice Number</label>
                <p className="text-gray-900 font-semibold">{caseData.invoice_number}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-600">Invoice Amount</label>
                <p className="text-gray-900 font-semibold text-lg">{formatAmount(caseData.invoice_amount)}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-600">Invoice Date</label>
                <p className="text-gray-900">{formatDate(caseData.invoice_date)}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-600">Due Date</label>
                <p className="text-gray-900">{formatDate(caseData.due_date)}</p>
              </div>
            </div>
          </div>

          {/* Case Status and Notes */}
          <div className="mb-8">
            <div className="flex justify-between items-center mb-4 border-b pb-2">
              <h2 className="text-xl font-semibold text-gray-800">
                Case Status & Follow-up
              </h2>
              {!isEditing && (
                <button
                  onClick={() => setIsEditing(true)}
                  className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
                >
                  Edit Status
                </button>
              )}
            </div>

            {isEditing ? (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Status
                  </label>
                  <select
                    value={formData.status}
                    onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                    className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  >
                    <option value="New">New</option>
                    <option value="In Follow-up">In Follow-up</option>
                    <option value="Partially Paid">Partially Paid</option>
                    <option value="Closed">Closed</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Follow-up Notes
                  </label>
                  <textarea
                    value={formData.last_follow_up_notes}
                    onChange={(e) => setFormData({ ...formData, last_follow_up_notes: e.target.value })}
                    rows="4"
                    className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter follow-up notes..."
                  />
                </div>
                <div className="flex space-x-4">
                  <button
                    type="submit"
                    className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
                  >
                    Save Changes
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setIsEditing(false);
                      setFormData({
                        status: caseData.status,
                        last_follow_up_notes: caseData.last_follow_up_notes || ''
                      });
                    }}
                    className="bg-gray-300 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-400 transition"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            ) : (
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-600 mb-2">Current Status</label>
                  <span className={`px-4 py-2 inline-flex text-sm leading-5 font-semibold rounded-full ${getStatusColor(caseData.status)}`}>
                    {caseData.status}
                  </span>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-600 mb-2">Last Follow-up Notes</label>
                  <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                    <p className="text-gray-900 whitespace-pre-wrap">
                      {caseData.last_follow_up_notes || 'No follow-up notes available.'}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default CaseDetail;
