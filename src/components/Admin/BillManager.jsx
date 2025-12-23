import React, { useState } from 'react';
import { Plus, DollarSign, Trash2, Users } from 'lucide-react';

const BillManager = ({ bills, members, onCreateBill, expanded = false }) => {
  const [billForm, setBillForm] = useState({
    title: '',
    description: '',
    amount: '',
    dueDate: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!billForm.title.trim() || !billForm.amount) return;
    
    onCreateBill({
      ...billForm,
      amount: parseFloat(billForm.amount),
      dueDate: billForm.dueDate || new Date().toISOString().split('T')[0]
    });
    
    setBillForm({
      title: '',
      description: '',
      amount: '',
      dueDate: ''
    });
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setBillForm(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  };

  const getPaymentStatus = (bill) => {
    const paidCount = bill.paidBy.length;
    const totalMembers = members.length;
    
    if (paidCount === 0) return 'unpaid';
    if (paidCount === totalMembers) return 'paid';
    return 'partial';
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'paid': return 'bg-green-100 text-green-800';
      case 'partial': return 'bg-yellow-100 text-yellow-800';
      case 'unpaid': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'paid': return 'All Paid';
      case 'partial': return 'Partial';
      case 'unpaid': return 'Unpaid';
      default: return 'Unknown';
    }
  };

  return (
    <div className={`bg-white rounded-2xl shadow-lg ${expanded ? '' : 'h-fit'}`}>
      <div className="p-6 border-b">
        <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
          <span>Bill Management</span>
          <span className="text-sm font-normal text-gray-500 bg-gray-100 px-2 py-1 rounded">
            {bills.length} bills
          </span>
        </h2>
      </div>

      <div className="p-6">
        <form onSubmit={handleSubmit} className="space-y-4 mb-6 p-4 bg-gray-50 rounded-lg">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Bill Title *
              </label>
              <input
                type="text"
                name="title"
                value={billForm.title}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="e.g., December Rent, Utilities"
                required
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Amount ($) *
              </label>
              <input
                type="number"
                name="amount"
                value={billForm.amount}
                onChange={handleChange}
                min="0"
                step="0.01"
                className="w-full px-3 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="0.00"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Description
            </label>
            <textarea
              name="description"
              value={billForm.description}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Add details about the bill..."
              rows="2"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Due Date
              </label>
              <input
                type="date"
                name="dueDate"
                value={billForm.dueDate}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            
            <div className="flex items-end">
              <button
                type="submit"
                className="w-full bg-purple-600 text-white py-2 rounded flex items-center justify-center gap-2 hover:bg-purple-700 transition-colors"
              >
                <Plus className="w-4 h-4" />
                Add Bill
              </button>
            </div>
          </div>
        </form>

        <div className="space-y-4 max-h-96 overflow-y-auto">
          {bills.length === 0 ? (
            <div className="text-center py-8">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <DollarSign className="w-8 h-8 text-gray-400" />
              </div>
              <p className="text-gray-600">No bills created yet</p>
              <p className="text-sm text-gray-500 mt-1">Create your first bill above</p>
            </div>
          ) : (
            bills.map(bill => {
              const status = getPaymentStatus(bill);
              const splitAmount = bill.splitAmount || (bill.amount / members.length);
              
              return (
                <div
                  key={bill.id}
                  className="p-4 border border-gray-200 rounded-lg bg-white hover:bg-gray-50 transition-colors"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="font-bold text-gray-800">{bill.title}</h3>
                      {bill.description && (
                        <p className="text-sm text-gray-600 mt-1">{bill.description}</p>
                      )}
                    </div>
                    
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(status)}`}>
                      {getStatusText(status)}
                    </span>
                  </div>
                  
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <div>
                        <p className="text-sm text-gray-600">Total Amount</p>
                        <p className="text-2xl font-bold text-gray-800">
                          {formatCurrency(bill.amount)}
                        </p>
                      </div>
                      
                      <div className="text-right">
                        <p className="text-sm text-gray-600">Each Person Pays</p>
                        <p className="text-xl font-bold text-purple-600">
                          {formatCurrency(splitAmount)}
                        </p>
                      </div>
                    </div>
                    
                    <div className="pt-3 border-t">
                      <div className="flex justify-between items-center">
                        <div className="text-sm">
                          <p className="text-gray-600">
                            Due: <span className="font-medium">{bill.dueDate}</span>
                          </p>
                          <p className="text-gray-600 mt-1">
                            <span className="flex items-center gap-1">
                              <Users className="w-3 h-3" />
                              Paid by {bill.paidBy.length}/{members.length} members
                            </span>
                          </p>
                        </div>
                        
                        <div className="flex items-center gap-2">
                          <span className="text-sm text-gray-600">
                            {members.length} members × {formatCurrency(splitAmount)} each
                          </span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="pt-3">
                      <p className="text-xs text-gray-600 mb-2">Payment Status:</p>
                      <div className="flex flex-wrap gap-2">
                        {members.map(member => {
                          const hasPaid = bill.paidBy.includes(member.id);
                          return (
                            <span
                              key={member.id}
                              className={`inline-flex items-center gap-2 text-xs px-3 py-1 rounded-full ${
                                hasPaid
                                  ? 'bg-green-100 text-green-800'
                                  : 'bg-gray-100 text-gray-800'
                              }`}
                            >
                              <span className={`w-2 h-2 rounded-full ${
                                hasPaid ? 'bg-green-500' : 'bg-gray-400'
                              }`}></span>
                              {member.name}
                            </span>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        <div className="mt-6 pt-6 border-t">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 bg-blue-50 rounded-lg">
              <p className="text-sm text-blue-700">Total Bills</p>
              <p className="text-2xl font-bold text-blue-900">
                {formatCurrency(bills.reduce((sum, bill) => sum + bill.amount, 0))}
              </p>
            </div>
            
            <div className="p-4 bg-green-50 rounded-lg">
              <p className="text-sm text-green-700">Collected</p>
              <p className="text-2xl font-bold text-green-900">
                {formatCurrency(
                  bills.reduce((sum, bill) => {
                    const paidCount = bill.paidBy.length;
                    const splitAmount = bill.splitAmount || (bill.amount / members.length);
                    return sum + (paidCount * splitAmount);
                  }, 0)
                )}
              </p>
            </div>
            
            <div className="p-4 bg-yellow-50 rounded-lg">
              <p className="text-sm text-yellow-700">Pending</p>
              <p className="text-2xl font-bold text-yellow-900">
                {formatCurrency(
                  bills.reduce((sum, bill) => {
                    const paidCount = bill.paidBy.length;
                    const splitAmount = bill.splitAmount || (bill.amount / members.length);
                    return sum + ((members.length - paidCount) * splitAmount);
                  }, 0)
                )}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BillManager;