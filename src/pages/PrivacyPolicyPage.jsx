import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const PrivacyPolicyPage = () => {
        const navigation = useNavigate();

  const [expandedSection, setExpandedSection] = useState(null);
  const [activeTab, setActiveTab] = useState('privacy');

  const privacyPolicySections = [
    {
      id: 'data-collection',
      title: 'Information We Collect',
      content: `We collect the following types of information:

Personal Information:
• Name, phone number, and email address
• Pickup addresses and location data
• Bank account details for payments
• Government ID for verification (if required)

Usage Information:
• App usage patterns and preferences
• Device information and unique identifiers
• Location data for pickup services
• Transaction history and earnings

We only collect information necessary to provide our scrap collection and payment services.`
    },
    {
      id: 'data-usage',
      title: 'How We Use Your Information',
      content: `Your information is used for:

Service Delivery:
• Scheduling and managing pickups
• Processing payments to your account
• Communicating about your orders
• Providing customer support

Service Improvement:
• Analyzing usage patterns
• Improving app functionality
• Developing new features
• Ensuring service quality

Legal Requirements:
• Compliance with applicable laws
• Fraud prevention and security
• Resolving disputes
• Enforcing our terms of service`
    },
    {
      id: 'data-sharing',
      title: 'Information Sharing',
      content: `We may share your information with:

Service Providers:
• Pickup agents (only necessary details)
• Payment processing partners
• Technology service providers
• Customer support services

Legal Requirements:
• Government authorities when required by law
• Legal proceedings and dispute resolution
• Fraud prevention and security purposes

Business Partners:
• With your explicit consent only
• Aggregated, non-personal data for analytics
• We never sell your personal information`
    },
    {
      id: 'data-security',
      title: 'Data Security',
      content: `We protect your information through:

Technical Measures:
• Encryption of sensitive data
• Secure data transmission protocols
• Regular security audits
• Access controls and authentication

Organizational Measures:
• Employee training on data protection
• Limited access to personal information
• Regular policy updates
• Incident response procedures

Your bank details are encrypted and stored securely. We use industry-standard security measures to protect all personal information.`
    },
    {
      id: 'user-rights',
      title: 'Your Rights',
      content: `You have the right to:

Access and Control:
• Access your personal information
• Update or correct your data
• Delete your account and data
• Export your data

Privacy Controls:
• Opt-out of promotional communications
• Control location sharing
• Manage notification preferences
• Request data deletion

To exercise these rights, contact us through the app or email privacy@kabadwala.com`
    },
    {
      id: 'data-retention',
      title: 'Data Retention',
      content: `We retain your information for:

Active Accounts:
• As long as your account is active
• To provide ongoing services
• For legal and compliance requirements

Deleted Accounts:
• Up to 90 days after account deletion
• For security and fraud prevention
• To complete pending transactions

Legal Requirements:
• Financial records: 7 years
• Transaction data: 5 years
• As required by applicable laws`
    },
    {
      id: 'cookies',
      title: 'Cookies and Tracking',
      content: `We use cookies and similar technologies for:

Essential Functions:
• Authentication and security
• Remembering your preferences
• Maintaining your session

Analytics:
• Understanding app usage
• Improving user experience
• Identifying technical issues

You can manage cookie preferences in your device settings. Some features may not work properly if cookies are disabled.`
    },
    {
      id: 'third-party',
      title: 'Third-Party Services',
      content: `Our app integrates with:

Payment Services:
• Banks and payment gateways
• Digital wallet providers
• Government payment systems

Maps and Location:
• Google Maps for address verification
• Location services for pickup optimization

Analytics:
• Usage analytics (anonymized data)
• Performance monitoring
• Crash reporting

These services have their own privacy policies. We recommend reviewing them.`
    }
  ];

  const termsOfServiceSections = [
    {
      id: 'acceptance',
      title: 'Acceptance of Terms',
      content: `By using KabadWala:

Agreement:
• You accept these terms and conditions
• You confirm you are at least 18 years old
• You have legal capacity to enter contracts
• You agree to comply with all applicable laws

Updates:
• We may update these terms periodically
• Continued use constitutes acceptance
• Major changes will be communicated
• Previous versions will be archived`
    },
    {
      id: 'services',
      title: 'Our Services',
      content: `KabadWala provides:

Primary Services:
• Scrap material collection
• Material evaluation and weighing
• Payment processing
• Rate information and tracking

Service Limitations:
• Subject to availability in your area
• Minimum order values may apply
• Weather and local conditions may affect service
• We reserve the right to refuse collection

Quality Standards:
• Materials must be clean and accessible
• Hazardous materials are not accepted
• We follow all local regulations
• Final rates determined at pickup`
    },
    {
      id: 'user-responsibilities',
      title: 'User Responsibilities',
      content: `As a user, you must:

Account Management:
• Provide accurate information
• Keep your account secure
• Update information when necessary
• Not share account credentials

Material Preparation:
• Ensure materials are clean and safe
• Separate materials as requested
• Provide clear access for pickup
• Be available during scheduled times

Prohibited Activities:
• No fraudulent or illegal activities
• No misuse of the platform
• No interference with service operations
• No violation of intellectual property rights`
    },
    {
      id: 'payments',
      title: 'Payments and Pricing',
      content: `Payment Terms:

Pricing:
• Rates are subject to market conditions
• Final rates determined at pickup
• Prices shown are indicative
• Service fees may apply

Payment Processing:
• Payments processed within 24-48 hours
• Bank transfer to registered account
• Minimum payout thresholds may apply
• Failed payments will be retried

Disputes:
• Report payment issues within 7 days
• Provide necessary documentation
• Resolution within 10 business days
• Final decisions are binding`
    },
    {
      id: 'liability',
      title: 'Liability and Disclaimers',
      content: `Limitations:

Service Availability:
• Services provided "as is"
• No guarantee of uninterrupted service
• Technical issues may cause delays
• We are not liable for indirect damages

User Content:
• You are responsible for your content
• We may remove inappropriate content
• No liability for user-generated content
• Respect others' intellectual property

Maximum Liability:
• Limited to amount paid in last 12 months
• No liability for consequential damages
• Force majeure events excluded
• Some jurisdictions may not allow limitations`
    },
    {
      id: 'termination',
      title: 'Account Termination',
      content: `Termination Rights:

By You:
• You may delete your account anytime
• Contact support for assistance
• Data will be deleted as per privacy policy
• Outstanding payments will be processed

By Us:
• For violation of terms
• For fraudulent activities
• For extended inactivity
• For legal compliance

Effect of Termination:
• Access to services ends immediately
• Data retention as per privacy policy
• Outstanding obligations remain
• Some provisions survive termination`
    }
  ];

  const handleSectionToggle = (sectionId) => {
    setExpandedSection(expandedSection === sectionId ? null : sectionId);
  };

  const currentSections = activeTab === 'privacy' ? privacyPolicySections : termsOfServiceSections;
  
  const lastUpdated = "December 15, 2024";

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="px-4 py-4 flex items-center space-x-4">
          <button onClick={()=>navigation(-1)}  className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
            <svg className="w-6 h-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <h1 className="text-xl font-bold text-gray-800">Privacy & Security</h1>
        </div>
      </div>

      <div className="p-4 space-y-6">
        {/* Last Updated */}
        <div className="bg-blue-50 border border-blue-200 rounded-2xl p-4">
          <div className="flex items-center space-x-3">
            <div className="w-6 h-6 text-blue-600">
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div>
              <h4 className="font-semibold text-blue-800">Last Updated</h4>
              <p className="text-blue-700 text-sm">{lastUpdated}</p>
            </div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="bg-white rounded-2xl p-2 shadow-sm border border-gray-100">
          <div className="flex space-x-1">
            <button
              onClick={() => setActiveTab('privacy')}
              className={`flex-1 px-4 py-3 rounded-xl font-semibold text-sm transition-all flex items-center justify-center space-x-2 ${
                activeTab === 'privacy'
                  ? 'bg-green-500 text-white shadow-sm'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
              <span>Privacy Policy</span>
            </button>
            <button
              onClick={() => setActiveTab('terms')}
              className={`flex-1 px-4 py-3 rounded-xl font-semibold text-sm transition-all flex items-center justify-center space-x-2 ${
                activeTab === 'terms'
                  ? 'bg-green-500 text-white shadow-sm'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              <span>Terms of Service</span>
            </button>
          </div>
        </div>

        {/* Content Sections */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-5 border-b border-gray-100">
            <h2 className="text-lg font-bold text-gray-800">
              {activeTab === 'privacy' ? 'Privacy Policy' : 'Terms of Service'}
            </h2>
            <p className="text-sm text-gray-600 mt-1">
              {activeTab === 'privacy' 
                ? 'How we collect, use, and protect your information'
                : 'Terms and conditions for using KabadWala services'
              }
            </p>
          </div>
          
          <div className="space-y-0">
            {currentSections.map((section) => (
              <div key={section.id} className="border-b border-gray-100 last:border-none">
                <button
                  onClick={() => handleSectionToggle(section.id)}
                  className="w-full px-5 py-4 text-left hover:bg-gray-50 transition-colors flex items-center justify-between"
                >
                  <span className="font-semibold text-gray-800 pr-4">{section.title}</span>
                  <svg
                    className={`w-5 h-5 text-gray-400 transition-transform ${
                      expandedSection === section.id ? 'rotate-180' : ''
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {expandedSection === section.id && (
                  <div className="px-5 pb-4">
                    <div className="text-gray-700 text-sm leading-relaxed whitespace-pre-line">
                      {section.content}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Data Rights Summary */}
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
          <h3 className="text-lg font-bold text-gray-800 mb-4">Your Data Rights</h3>
          <div className="grid grid-cols-1 gap-3">
            <div className="flex items-center space-x-3 p-3 bg-green-50 rounded-xl">
              <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <div>
                <div className="font-semibold text-gray-800 text-sm">Access Your Data</div>
                <div className="text-xs text-gray-600">View and download your information</div>
              </div>
            </div>
            
            <div className="flex items-center space-x-3 p-3 bg-blue-50 rounded-xl">
              <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                </svg>
              </div>
              <div>
                <div className="font-semibold text-gray-800 text-sm">Update Information</div>
                <div className="text-xs text-gray-600">Correct or modify your details</div>
              </div>
            </div>
            
            <div className="flex items-center space-x-3 p-3 bg-red-50 rounded-xl">
              <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center">
                <svg className="w-4 h-4 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </div>
              <div>
                <div className="font-semibold text-gray-800 text-sm">Delete Data</div>
                <div className="text-xs text-gray-600">Request account and data deletion</div>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Information */}
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
          <h3 className="text-lg font-bold text-gray-800 mb-4">Contact Us</h3>
          <div className="space-y-3">
            <div className="flex items-center space-x-3">
              <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              <div>
                <div className="text-sm font-medium text-gray-800">Privacy Concerns</div>
                <div className="text-sm text-gray-600">privacy@kabadwala.com</div>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              <div>
                <div className="text-sm font-medium text-gray-800">Legal Matters</div>
                <div className="text-sm text-gray-600">legal@kabadwala.com</div>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              <div>
                <div className="text-sm font-medium text-gray-800">Phone Support</div>
                <div className="text-sm text-gray-600">+91 1800-123-4567</div>
              </div>
            </div>
          </div>
        </div>

        <div className="pb-8"></div>
      </div>
    </div>
  );
};

export default PrivacyPolicyPage;
