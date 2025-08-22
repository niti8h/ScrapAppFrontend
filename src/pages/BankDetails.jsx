import React, { useState } from 'react';

const BankDetailsPage = () => {
  const [bankDetails, setBankDetails] = useState({
    accountHolderName: 'John Doe',
    bankName: 'State Bank of India',
    accountNumber: '1234567890123456',
    confirmAccountNumber: '',
    ifscCode: 'SBIN0001234',
    accountType: 'savings',
    branchName: 'Sector 15 Branch, Noida'
  });

  const [isEditing, setIsEditing] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [showAccountNumber, setShowAccountNumber] = useState(false);

  const bankList = [
    'State Bank of India',
    'HDFC Bank',
    'ICICI Bank',
    'Axis Bank',
    'Punjab National Bank',
    'Bank of Baroda',
    'Canara Bank',
    'Union Bank of India',
    'IDBI Bank',
    'Indian Bank',
    'Other'
  ];

  const handleInputChange = (field, value) => {
    setBankDetails(prev => ({
      ...prev,
      [field]: value
    }));

    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!bankDetails.accountHolderName.trim()) {
      newErrors.accountHolderName = 'Account holder name is required';
    }

    if (!bankDetails.bankName.trim()) {
      newErrors.bankName = 'Bank name is required';
    }

    if (!bankDetails.accountNumber.trim()) {
      newErrors.accountNumber = 'Account number is required';
    } else if (bankDetails.accountNumber.length < 9 || bankDetails.accountNumber.length > 20) {
      newErrors.accountNumber = 'Account number should be 9-20 digits';
    }

    if (isEditing) {
      if (!bankDetails.confirmAccountNumber.trim()) {
        newErrors.confirmAccountNumber = 'Please confirm account number';
      } else if (bankDetails.accountNumber !== bankDetails.confirmAccountNumber) {
        newErrors.confirmAccountNumber = 'Account numbers do not match';
      }
    }

    if (!bankDetails.ifscCode.trim()) {
      newErrors.ifscCode = 'IFSC code is required';
    } else if (!/^[A-Z]{4}0[A-Z0-9]{6}$/.test(bankDetails.ifscCode)) {
      newErrors.ifscCode = 'Invalid IFSC code format';
    }

    if (!bankDetails.branchName.trim()) {
      newErrors.branchName = 'Branch name is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = async () => {
    if (!validateForm()) {
      return;
    }

    setIsLoading(true);

    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      setIsEditing(false);
      alert('Bank details updated successfully!');
    }, 1500);
  };

  const handleEdit = () => {
    setIsEditing(true);
    setBankDetails(prev => ({
      ...prev,
      confirmAccountNumber: prev.accountNumber
    }));
  };

  const handleCancel = () => {
    setIsEditing(false);
    setErrors({});
    navigation(-1); // Navigate back to profile page
    // Reset form to original values
  };

  const maskAccountNumber = (accountNumber) => {
    if (accountNumber.length <= 4) return accountNumber;
    const last4 = accountNumber.slice(-4);
    const masked = 'X'.repeat(accountNumber.length - 4);
    return masked + last4;
  };

  const handleVerifyAccount = () => {
    alert('Account verification initiated. You will receive a ₹1 deposit for verification.');
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <button 
              onClick={handleCancel}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <svg className="w-6 h-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <h1 className="text-xl font-bold text-gray-800">Bank Details</h1>
          </div>
          {!isEditing && (
            <button
              onClick={handleEdit}
              className="text-green-600 hover:text-green-700 font-semibold text-sm"
            >
              Edit
            </button>
          )}
        </div>
      </div>

      <div className="p-4 space-y-6">
        {/* Bank Account Status */}
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 14v3m4-3v3m4-3v3M3 21h18M3 10h18M3 7l9-4 9 4M4 10h16v11H4V10z" />
                </svg>
              </div>
              <div>
                <h3 className="font-semibold text-gray-800">Account Verified</h3>
                <p className="text-sm text-gray-600">Your bank account is active for payments</p>
              </div>
            </div>
            <div className="flex items-center space-x-1 bg-green-100 px-3 py-1 rounded-full">
              <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              <span className="text-sm font-semibold text-green-700">Verified</span>
            </div>
          </div>
        </div>

        {/* Bank Details Form */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <h2 className="text-lg font-bold text-gray-800 mb-4">Account Information</h2>

          <div className="space-y-4">
            {/* Account Holder Name */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Account Holder Name *
              </label>
              <input
                type="text"
                value={bankDetails.accountHolderName}
                onChange={(e) => handleInputChange('accountHolderName', e.target.value.toUpperCase())}
                disabled={!isEditing}
                className={`w-full px-4 py-3 border rounded-xl outline-none transition-all text-base ${
                  isEditing 
                    ? `focus:ring-2 focus:ring-green-500 ${errors.accountHolderName ? 'border-red-300 bg-red-50' : 'border-gray-300 focus:border-green-500'}`
                    : 'bg-gray-50 border-gray-200 text-gray-700'
                }`}
                placeholder="Enter account holder name as per bank records"
              />
              {errors.accountHolderName && (
                <p className="mt-1 text-sm text-red-600 flex items-center space-x-1">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                  <span>{errors.accountHolderName}</span>
                </p>
              )}
            </div>

            {/* Bank Name */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Bank Name *
              </label>
              {isEditing ? (
                <select
                  value={bankDetails.bankName}
                  onChange={(e) => handleInputChange('bankName', e.target.value)}
                  className={`w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-green-500 outline-none transition-all text-base ${
                    errors.bankName ? 'border-red-300 bg-red-50' : 'border-gray-300 focus:border-green-500'
                  }`}
                >
                  <option value="">Select your bank</option>
                  {bankList.map((bank) => (
                    <option key={bank} value={bank}>{bank}</option>
                  ))}
                </select>
              ) : (
                <input
                  type="text"
                  value={bankDetails.bankName}
                  disabled
                  className="w-full px-4 py-3 border border-gray-200 bg-gray-50 rounded-xl text-gray-700"
                />
              )}
              {errors.bankName && (
                <p className="mt-1 text-sm text-red-600 flex items-center space-x-1">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                  <span>{errors.bankName}</span>
                </p>
              )}
            </div>

            {/* Account Number */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Account Number *
              </label>
              <div className="relative">
                <input
                  type={showAccountNumber ? "text" : "password"}
                  value={isEditing || showAccountNumber ? bankDetails.accountNumber : maskAccountNumber(bankDetails.accountNumber)}
                  onChange={(e) => handleInputChange('accountNumber', e.target.value)}
                  disabled={!isEditing}
                  className={`w-full px-4 py-3 pr-12 border rounded-xl outline-none transition-all text-base ${
                    isEditing 
                      ? `focus:ring-2 focus:ring-green-500 ${errors.accountNumber ? 'border-red-300 bg-red-50' : 'border-gray-300 focus:border-green-500'}`
                      : 'bg-gray-50 border-gray-200 text-gray-700'
                  }`}
                  placeholder="Enter your account number"
                />
                {!isEditing && (
                  <button
                    onClick={() => setShowAccountNumber(!showAccountNumber)}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center"
                  >
                    <svg className={`w-5 h-5 text-gray-400 ${showAccountNumber ? 'hidden' : 'block'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                    <svg className={`w-5 h-5 text-gray-400 ${showAccountNumber ? 'block' : 'hidden'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.878 9.878L3 3m6.878 6.878L21 21" />
                    </svg>
                  </button>
                )}
              </div>
              {errors.accountNumber && (
                <p className="mt-1 text-sm text-red-600 flex items-center space-x-1">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                  <span>{errors.accountNumber}</span>
                </p>
              )}
            </div>

            {/* Confirm Account Number - Only show when editing */}
            {isEditing && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Confirm Account Number *
                </label>
                <input
                  type="text"
                  value={bankDetails.confirmAccountNumber}
                  onChange={(e) => handleInputChange('confirmAccountNumber', e.target.value)}
                  className={`w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-green-500 outline-none transition-all text-base ${
                    errors.confirmAccountNumber ? 'border-red-300 bg-red-50' : 'border-gray-300 focus:border-green-500'
                  }`}
                  placeholder="Re-enter your account number"
                />
                {errors.confirmAccountNumber && (
                  <p className="mt-1 text-sm text-red-600 flex items-center space-x-1">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                    <span>{errors.confirmAccountNumber}</span>
                  </p>
                )}
              </div>
            )}

            {/* IFSC Code */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                IFSC Code *
              </label>
              <input
                type="text"
                value={bankDetails.ifscCode}
                onChange={(e) => handleInputChange('ifscCode', e.target.value.toUpperCase())}
                disabled={!isEditing}
                className={`w-full px-4 py-3 border rounded-xl outline-none transition-all text-base ${
                  isEditing 
                    ? `focus:ring-2 focus:ring-green-500 ${errors.ifscCode ? 'border-red-300 bg-red-50' : 'border-gray-300 focus:border-green-500'}`
                    : 'bg-gray-50 border-gray-200 text-gray-700'
                }`}
                placeholder="Enter IFSC code (e.g., SBIN0001234)"
              />
              {errors.ifscCode && (
                <p className="mt-1 text-sm text-red-600 flex items-center space-x-1">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                  <span>{errors.ifscCode}</span>
                </p>
              )}
            </div>

            {/* Account Type */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Account Type *
              </label>
              {isEditing ? (
                <select
                  value={bankDetails.accountType}
                  onChange={(e) => handleInputChange('accountType', e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition-all text-base"
                >
                  <option value="savings">Savings Account</option>
                  <option value="current">Current Account</option>
                </select>
              ) : (
                <input
                  type="text"
                  value={bankDetails.accountType === 'savings' ? 'Savings Account' : 'Current Account'}
                  disabled
                  className="w-full px-4 py-3 border border-gray-200 bg-gray-50 rounded-xl text-gray-700"
                />
              )}
            </div>

            {/* Branch Name */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Branch Name *
              </label>
              <input
                type="text"
                value={bankDetails.branchName}
                onChange={(e) => handleInputChange('branchName', e.target.value)}
                disabled={!isEditing}
                className={`w-full px-4 py-3 border rounded-xl outline-none transition-all text-base ${
                  isEditing 
                    ? `focus:ring-2 focus:ring-green-500 ${errors.branchName ? 'border-red-300 bg-red-50' : 'border-gray-300 focus:border-green-500'}`
                    : 'bg-gray-50 border-gray-200 text-gray-700'
                }`}
                placeholder="Enter branch name"
              />
              {errors.branchName && (
                <p className="mt-1 text-sm text-red-600 flex items-center space-x-1">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                  <span>{errors.branchName}</span>
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Security Notice */}
        <div className="bg-blue-50 border border-blue-200 rounded-2xl p-4">
          <div className="flex items-start space-x-3">
            <div className="w-6 h-6 text-blue-600">
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
            </div>
            <div>
              <h4 className="font-semibold text-blue-800 mb-1">Security Notice</h4>
              <p className="text-blue-700 text-sm">
                Your bank details are encrypted and stored securely. We only use this information to transfer your earnings directly to your account.
              </p>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        {isEditing && (
          <div className="space-y-3 pb-8">
            <button
              onClick={handleSave}
              disabled={isLoading}
              className="w-full bg-green-500 hover:bg-green-600 disabled:bg-gray-400 disabled:cursor-not-allowed text-white py-4 px-6 rounded-2xl font-bold text-lg transition-all duration-200 transform hover:scale-105 active:scale-95 disabled:scale-100 shadow-lg flex items-center justify-center space-x-2"
            >
              {isLoading ? (
                <>
                  <svg className="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  <span>Updating...</span>
                </>
              ) : (
                <>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Save Bank Details</span>
                </>
              )}
            </button>

            <button
              onClick={handleCancel}
              className="w-full bg-gray-100 hover:bg-gray-200 text-gray-800 py-4 px-6 rounded-2xl font-semibold text-lg transition-all duration-200 transform hover:scale-105 active:scale-95"
            >
              Cancel
            </button>
          </div>
        )}

        {/* Verify Account Button - Show only when not editing */}
        {!isEditing && (
          <div className="pb-8">
            <button
              onClick={handleVerifyAccount}
              className="w-full bg-blue-500 hover:bg-blue-600 text-white py-4 px-6 rounded-2xl font-semibold text-lg transition-all duration-200 transform hover:scale-105 active:scale-95 shadow-lg flex items-center justify-center space-x-2"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>Re-verify Account</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default BankDetailsPage;
