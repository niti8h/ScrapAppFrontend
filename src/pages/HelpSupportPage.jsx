import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const HelpSupportPage = () => {
  const [expandedFaq, setExpandedFaq] = useState(null);
  const [selectedArticle, setSelectedArticle] = useState(null);
  const [showContactForm, setShowContactForm] = useState(false);
const navigation = useNavigate();
  const contactMethods = [
    {
      id: 'phone',
      title: 'Call Support',
      subtitle: 'Mon-Sat: 9 AM - 6 PM',
      info: '+91 1800-123-4567',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
        </svg>
      ),
      action: () => window.location.href = 'tel:+911800123456'
    },
    {
      id: 'email',
      title: 'Email Us',
      subtitle: 'Response in 24 hours',
      info: 'support@kabadwala.com',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      ),
      action: () => setShowContactForm(true)
    },
    {
      id: 'chat',
      title: 'Live Chat',
      subtitle: 'Available 24/7',
      info: 'Instant help',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
        </svg>
      ),
      action: () => alert('Live chat will open soon!')
    }
  ];

  const helpCategories = [
    {
      id: 'pickup',
      title: 'Pickup Issues',
      description: 'Schedule, reschedule, and pickup problems',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
      ),
      articles: [
        { title: 'How to schedule a pickup?', content: 'To schedule a pickup:\n1. Go to Schedule tab\n2. Select your materials\n3. Choose date and time\n4. Add pickup address\n5. Confirm booking\n\nOur agent will arrive at scheduled time.' },
        { title: 'Can I reschedule my pickup?', content: 'Yes, you can reschedule up to 2 hours before pickup time:\n1. Go to Orders section\n2. Find your booking\n3. Tap "Modify"\n4. Select new date/time\n5. Confirm changes' },
        { title: 'What if agent doesn\'t show up?', content: 'If our agent doesn\'t arrive:\n1. Wait 15 minutes past scheduled time\n2. Call our support number\n3. We will reschedule immediately\n4. You may receive compensation for inconvenience' }
      ]
    },
    {
      id: 'payment',
      title: 'Payment & Rates',
      description: 'Payment issues and rate questions',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
        </svg>
      ),
      articles: [
        { title: 'When will I get paid?', content: 'Payment timeline:\n• Pickup completion: Immediate weighing\n• Processing: 4-6 hours\n• Bank transfer: 24-48 hours\n\nYou can track payment status in Orders section.' },
        { title: 'How are rates decided?', content: 'Our rates are based on:\n• Current market prices\n• Material quality\n• Quantity collected\n• Location factors\n\nRates are updated daily and shown in Rates section.' }
      ]
    },
    {
      id: 'account',
      title: 'Account & Profile',
      description: 'Account settings and profile management',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
        </svg>
      ),
      articles: [
        { title: 'How to update profile?', content: 'To update your profile:\n1. Go to Profile tab\n2. Tap "Edit Profile"\n3. Update your information\n4. Save changes\n\nMake sure to verify your phone and email.' },
        { title: 'How to add bank details?', content: 'To add/update bank details:\n1. Profile > Bank Details\n2. Enter account information\n3. Verify with small deposit\n4. Account activated for payments' }
      ]
    }
  ];

  const faqs = [
    {
      id: 1,
      question: 'What materials do you accept?',
      answer: 'We accept paper (newspapers, books, cardboard), plastic (bottles, containers), metals (iron, aluminum, copper), glass (bottles, jars), and electronics (phones, laptops, cables). Check Rates section for current prices.'
    },
    {
      id: 2,
      question: 'Is there a minimum order value?',
      answer: 'Yes, minimum order value is ₹50. You can mix different materials to reach this amount. This helps us maintain service quality and cover pickup costs.'
    },
    {
      id: 3,
      question: 'What areas do you serve?',
      answer: 'We currently serve major cities including Delhi NCR, Mumbai, Bangalore, Pune, Chennai, and Hyderabad. We are expanding to more cities soon.'
    },
    {
      id: 4,
      question: 'Are there any hidden charges?',
      answer: 'No hidden charges. We only deduct a small service fee (mentioned upfront) for pickup and processing. All rates are transparent and shown before confirmation.'
    },
    {
      id: 5,
      question: 'How do I track my earnings?',
      answer: 'You can track all your earnings in the Profile section under "Your Impact". It shows total earned, number of orders, and materials recycled.'
    }
  ];

  const handleFaqToggle = (faqId) => {
    setExpandedFaq(expandedFaq === faqId ? null : faqId);
  };

  const handleArticleView = (article) => {
    setSelectedArticle(article);
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    alert('Message sent successfully! We will respond within 24 hours.');
    setShowContactForm(false);
  };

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
          <h1 className="text-xl font-bold text-gray-800">Help & Support</h1>
        </div>
      </div>

      <div className="p-4 space-y-6">
        {/* Contact Support */}
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
          <h2 className="text-lg font-bold text-gray-800 mb-4">Contact Support</h2>
          <div className="space-y-3">
            {contactMethods.map((method) => (
              <button
                key={method.id}
                onClick={method.action}
                className="w-full flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors"
              >
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center text-green-600">
                    {method.icon}
                  </div>
                  <div className="text-left">
                    <div className="font-semibold text-gray-800">{method.title}</div>
                    <div className="text-sm text-gray-600">{method.subtitle}</div>
                    <div className="text-sm text-green-600 font-medium">{method.info}</div>
                  </div>
                </div>
                <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            ))}
          </div>
        </div>

        {/* Help Categories */}
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
          <h2 className="text-lg font-bold text-gray-800 mb-4">Help Categories</h2>
          <div className="space-y-3">
            {helpCategories.map((category) => (
              <div key={category.id} className="border border-gray-200 rounded-xl overflow-hidden">
                <div className="flex items-center justify-between p-4 bg-gray-50">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600">
                      {category.icon}
                    </div>
                    <div>
                      <div className="font-semibold text-gray-800">{category.title}</div>
                      <div className="text-sm text-gray-600">{category.description}</div>
                    </div>
                  </div>
                </div>
                <div className="divide-y divide-gray-200">
                  {category.articles.map((article, index) => (
                    <button
                      key={index}
                      onClick={() => handleArticleView(article)}
                      className="w-full px-4 py-3 text-left hover:bg-gray-50 transition-colors flex items-center justify-between"
                    >
                      <span className="text-sm font-medium text-gray-700">{article.title}</span>
                      <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* FAQ Section */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-5 border-b border-gray-100">
            <h2 className="text-lg font-bold text-gray-800">Frequently Asked Questions</h2>
          </div>
          <div className="space-y-0">
            {faqs.map((faq) => (
              <div key={faq.id} className="border-b border-gray-100 last:border-none">
                <button
                  onClick={() => handleFaqToggle(faq.id)}
                  className="w-full px-5 py-4 text-left hover:bg-gray-50 transition-colors flex items-center justify-between"
                >
                  <span className="font-medium text-gray-800 pr-4">{faq.question}</span>
                  <svg
                    className={`w-5 h-5 text-gray-400 transition-transform ${
                      expandedFaq === faq.id ? 'rotate-180' : ''
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {expandedFaq === faq.id && (
                  <div className="px-5 pb-4">
                    <p className="text-gray-600 text-sm leading-relaxed">{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Emergency Contact */}
        <div className="bg-gradient-to-r from-red-500 to-red-600 rounded-2xl p-5 text-white shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-lg mb-1">Need Urgent Help?</h3>
              <p className="text-red-100 text-sm mb-3">For immediate assistance with critical issues</p>
              <button
                onClick={() => window.location.href = 'tel:+911800URGENT'}
                className="bg-white text-red-600 px-4 py-2 rounded-xl text-sm font-semibold hover:bg-red-50 transition-colors"
              >
                Call Emergency Support
              </button>
            </div>
            <div className="text-4xl">
              <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
          </div>
        </div>

        <div className="pb-8"></div>
      </div>

      {/* Article Modal */}
      {selectedArticle && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-md w-full max-h-96 overflow-hidden">
            <div className="p-5 border-b border-gray-100 flex items-center justify-between">
              <h3 className="font-bold text-gray-800">{selectedArticle.title}</h3>
              <button
                onClick={() => setSelectedArticle(null)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <div className="p-5 overflow-y-auto max-h-64">
              <p className="text-gray-700 text-sm leading-relaxed whitespace-pre-line">{selectedArticle.content}</p>
            </div>
            <div className="p-5 border-t border-gray-100">
              <button
                onClick={() => setSelectedArticle(null)}
                className="w-full bg-green-500 hover:bg-green-600 text-white py-2 px-4 rounded-lg font-semibold transition-colors"
              >
                Got It
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Contact Form Modal */}
      {showContactForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-md w-full">
            <div className="p-5 border-b border-gray-100 flex items-center justify-between">
              <h3 className="font-bold text-gray-800">Send us a message</h3>
              <button
                onClick={() => setShowContactForm(false)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <form onSubmit={handleContactSubmit} className="p-5 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Subject</label>
                <input
                  type="text"
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none"
                  placeholder="Brief description of your issue"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                <textarea
                  required
                  rows="4"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none resize-none"
                  placeholder="Describe your issue in detail..."
                ></textarea>
              </div>
              <button
                type="submit"
                className="w-full bg-green-500 hover:bg-green-600 text-white py-3 px-4 rounded-lg font-semibold transition-colors"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default HelpSupportPage;
