import React, { useState } from 'react';
import { Search, ChevronDown, ChevronUp, MessageCircle, Phone, Mail, HelpCircle, Users, Scale, FileText, Clock, Star } from 'lucide-react';

const FAQPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [openFAQ, setOpenFAQ] = useState(null);

  const categories = [
    { id: 'all', name: 'All Categories', icon: HelpCircle, color: 'bg-blue-100 text-blue-800' },
    { id: 'getting-started', name: 'Getting Started', icon: Users, color: 'bg-green-100 text-green-800' },
    { id: 'legal-services', name: 'Legal Services', icon: Scale, color: 'bg-purple-100 text-purple-800' },
    { id: 'billing', name: 'Billing & Payments', icon: FileText, color: 'bg-orange-100 text-orange-800' },
    { id: 'lawyers', name: 'Finding Lawyers', icon: Users, color: 'bg-indigo-100 text-indigo-800' },
    { id: 'technical', name: 'Technical Support', icon: MessageCircle, color: 'bg-red-100 text-red-800' }
  ];

  const faqs = [
    {
      id: 1,
      category: 'getting-started',
      question: 'How do I get started with Bridge to Legal Help?',
      answer: 'Getting started is simple! First, create your account by clicking the "Sign Up" button. Fill in your basic information and verify your email. Once registered, you can browse our lawyer directory, access legal resources, or start a consultation request. Our onboarding guide will walk you through all the features available to you.',
      popular: true
    },
    {
      id: 2,
      category: 'legal-services',
      question: 'What types of legal services are available through the platform?',
      answer: 'Bridge to Legal Help offers a comprehensive range of legal services including: Family Law (divorce, custody, adoption), Criminal Defense, Business Law (registration, contracts, compliance), Property Law (transfers, disputes), Employment Law, Immigration services, and Civil litigation. All services are provided by licensed lawyers in Rwanda.',
      popular: true
    },
    {
      id: 3,
      category: 'lawyers',
      question: 'How do I find the right lawyer for my case?',
      answer: 'Our smart matching system helps you find the perfect lawyer based on your specific needs. Use our "Find a Lawyer" feature where you can filter by practice area, location, experience level, and language preferences. Each lawyer profile includes their qualifications, success rate, client reviews, and availability. You can also schedule consultations to discuss your case before making a decision.',
      popular: true
    },
    {
      id: 4,
      category: 'billing',
      question: 'How does the billing and payment system work?',
      answer: 'We offer transparent pricing with multiple payment options. You can pay per consultation, opt for monthly retainers, or choose fixed-fee packages for specific services. Payments can be made via mobile money (MTN MoMo, Airtel Money), bank transfer, or credit card. All transactions are secure and you receive detailed invoices for your records.',
      popular: false
    },
    {
      id: 5,
      category: 'technical',
      question: 'Can I access the platform on my mobile device?',
      answer: 'Yes! Bridge to Legal Help is fully responsive and works seamlessly on smartphones, tablets, and desktop computers. We also have dedicated mobile apps for iOS and Android that provide the same functionality with optimized user experience for mobile devices. You can download them from the App Store or Google Play Store.',
      popular: false
    },
    {
      id: 6,
      category: 'legal-services',
      question: 'Are consultations confidential and secure?',
      answer: 'Absolutely! All consultations and communications through our platform are protected by attorney-client privilege and encrypted with bank-level security. Our platform complies with international data protection standards and Rwandan privacy laws. Your personal information and case details are never shared without your explicit consent.',
      popular: true
    },
    {
      id: 7,
      category: 'getting-started',
      question: 'Do I need to pay to create an account?',
      answer: 'No, creating an account is completely free! You can browse lawyer profiles, access basic legal resources, and read educational content without any cost. You only pay when you book consultations or retain legal services. We believe in making legal help accessible to everyone.',
      popular: false
    },
    {
      id: 8,
      category: 'lawyers',
      question: 'Are all lawyers on the platform licensed in Rwanda?',
      answer: 'Yes, all lawyers on our platform are licensed to practice law in Rwanda by the Rwanda Bar Association. We verify their credentials, professional standing, and insurance coverage before allowing them to join our platform. We also conduct regular reviews to ensure they maintain their good standing.',
      popular: true
    },
    {
      id: 9,
      category: 'billing',
      question: 'What if I\'m not satisfied with the legal service provided?',
      answer: 'We have a satisfaction guarantee policy. If you\'re not satisfied with the service, you can request a refund within 7 days of the consultation. We also have a review and rating system to help other users make informed decisions. Our support team is available to help resolve any issues you may encounter.',
      popular: false
    },
    {
      id: 10,
      category: 'technical',
      question: 'How do I schedule a video consultation?',
      answer: 'Scheduling a video consultation is easy! Go to your chosen lawyer\'s profile, click "Schedule Consultation," select your preferred date and time from their available slots, choose "Video Call" as your consultation type, and complete the payment. You\'ll receive a confirmation email with the video link and instructions.',
      popular: false
    },
    {
      id: 11,
      category: 'legal-services',
      question: 'Can I get legal documents prepared through the platform?',
      answer: 'Yes! Our lawyers can prepare various legal documents including contracts, wills, power of attorney, business formation documents, and more. Simply specify your document needs when booking a consultation, and your lawyer will guide you through the process and prepare the documents according to Rwandan law.',
      popular: false
    },
    {
      id: 12,
      category: 'getting-started',
      question: 'Is there customer support available if I need help?',
      answer: 'Yes, we provide comprehensive customer support. You can reach our support team via live chat (available 24/7), email (support@bridgetolegalhelp.rw), or phone (+250 788 123 456). We also have an extensive help center with tutorials, guides, and troubleshooting information.',
      popular: false
    }
  ];

  const filteredFAQs = faqs.filter(faq => {
    const matchesSearch = faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         faq.answer.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || faq.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const popularFAQs = faqs.filter(faq => faq.popular);

  const toggleFAQ = (id) => {
    setOpenFAQ(openFAQ === id ? null : id);
  };
 
  return (
    <div className="min-h-screen bg-gray-50 pt-32">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Find answers to common questions about Bridge to Legal Help. 
              Can't find what you're looking for? Contact our support team.
            </p>
          </div>
        </div>
      </div>

      {/* Search and Contact Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid lg:grid-cols-3 gap-8 mb-12">
          {/* Search */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Search FAQs</h2>
              <div className="relative">
                <Search className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search for answers..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full text-gray-700 pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent text-lg"
                />
              </div>
            </div>
          </div>

          {/* Contact Support */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Still Need Help?</h2>
            <div className="space-y-3">
              <a href="#" className="flex items-center gap-3 text-gray-600 hover:text-orange-600 transition-colors">
                <MessageCircle className="w-5 h-5" />
                <span>Live Chat</span>
              </a>
              <a href="#" className="flex items-center gap-3 text-gray-600 hover:text-orange-600 transition-colors">
                <Phone className="w-5 h-5" />
                <span>+250 788 123 456</span>
              </a>
              <a href="#" className="flex items-center gap-3 text-gray-600 hover:text-orange-600 transition-colors">
                <Mail className="w-5 h-5" />
                <span>support@bridgetolegalhelp.rw</span>
              </a>
            </div>
          </div>
        </div>

        {/* Popular FAQs */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-8 flex items-center gap-2">
            <Star className="w-6 h-6 text-yellow-500" />
            Popular Questions
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {popularFAQs.map(faq => (
              <div key={faq.id} className="bg-white rounded-lg shadow-sm p-6 hover:shadow-md transition-shadow">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">{faq.question}</h3>
                <p className="text-gray-600 text-sm line-clamp-3">{faq.answer}</p>
                <button 
                  onClick={() => toggleFAQ(faq.id)}
                  className="mt-3 text-orange-600 hover:text-orange-800 font-medium text-sm"
                >
                  Read Full Answer
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Categories and FAQs */}
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Categories Sidebar */}
          <div className="lg:w-1/4">
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Categories</h3>
              <div className="space-y-2">
                {categories.map(category => {
                  const IconComponent = category.icon;
                  return (
                    <button
                      key={category.id}
                      onClick={() => setSelectedCategory(category.id)}
                      className={`w-full text-left px-3 py-3 rounded-lg transition-colors ${
                        selectedCategory === category.id
                          ? 'bg-orange-100 text-orange-800'
                          : 'text-gray-600 hover:bg-gray-100'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <IconComponent className="w-5 h-5" />
                        <span className="font-medium">{category.name}</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* FAQs List */}
          <div className="lg:w-3/4">
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-gray-900">All Questions</h2>
              <p className="text-gray-600">Showing {filteredFAQs.length} questions</p>
            </div>
            <div className="space-y-4">
              {filteredFAQs.map(faq => (
                <div key={faq.id} className="bg-white rounded-lg shadow-sm border border-gray-200">
                  <button
                    onClick={() => toggleFAQ(faq.id)}
                    className="w-full text-left px-6 py-4 hover:bg-gray-50 transition-colors"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        {faq.popular && <Star className="w-4 h-4 text-yellow-500" />}
                        <h3 className="text-lg font-semibold text-gray-900">{faq.question}</h3>
                      </div>
                      {openFAQ === faq.id ? (
                        <ChevronUp className="w-5 h-5 text-gray-400" />
                      ) : (
                        <ChevronDown className="w-5 h-5 text-gray-400" />
                      )}
                    </div>
                  </button>
                  {openFAQ === faq.id && (
                    <div className="px-6 pb-4">
                      <div className="border-t pt-4">
                        <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Contact Section */}
        <div className="mt-16 bg-orange-50 rounded-lg p-8 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Couldn't find what you're looking for?</h2>
          <p className="text-gray-600 mb-6">
            Our support team is here to help you with any questions or concerns you may have.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-orange-600 text-white px-6 py-3 rounded-lg hover:bg-orange-700 transition-colors">
              Contact Support
            </button>
            <button className="border border-orange-600 text-orange-600 px-6 py-3 rounded-lg hover:bg-orange-600 hover:text-white transition-colors">
              Request a Callback
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FAQPage;