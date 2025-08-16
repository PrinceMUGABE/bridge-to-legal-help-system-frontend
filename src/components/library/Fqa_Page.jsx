/* eslint-disable no-unused-vars */
/* eslint-disable react/no-unescaped-entities */
import React, { useState, useEffect } from 'react';
import { Search, ChevronDown, ChevronUp, MessageCircle, Phone, Mail, HelpCircle, Users, Scale, FileText, Clock, Star, Loader2 } from 'lucide-react';

const FAQPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [openFAQ, setOpenFAQ] = useState(null);
  const [faqs, setFaqs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const categories = [
    { id: 'all', name: 'All Categories', icon: HelpCircle, color: 'bg-blue-100 text-blue-800' },
    { id: 'getting-started', name: 'Getting Started', icon: Users, color: 'bg-green-100 text-green-800' },
    { id: 'legal-services', name: 'Legal Services', icon: Scale, color: 'bg-purple-100 text-purple-800' },
    { id: 'billing', name: 'Billing & Payments', icon: FileText, color: 'bg-orange-100 text-orange-800' },
    { id: 'lawyers', name: 'Finding Lawyers', icon: Users, color: 'bg-indigo-100 text-indigo-800' },
    { id: 'technical', name: 'Technical Support', icon: MessageCircle, color: 'bg-red-100 text-red-800' }
  ];

  // Fetch FAQs from backend
  const fetchFAQs = async () => {
    try {
      setLoading(true);
      setError(null);
      
      // Build query parameters
      const params = new URLSearchParams();
      if (selectedCategory !== 'all') {
        params.append('category', selectedCategory);
      }
      if (searchTerm.trim()) {
        params.append('search', searchTerm.trim());
      }
      
      const queryString = params.toString();
      const url = `http://127.0.0.1:8000/faq/${queryString ? `?${queryString}` : ''}`;
      
      const response = await fetch(url, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      setFaqs(data.faqs || []);
    } catch (err) {
      console.error('Error fetching FAQs:', err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Initial fetch on component mount
  useEffect(() => {
    fetchFAQs();
  }, []);

  // Fetch when category changes
  useEffect(() => {
    fetchFAQs();
  }, [selectedCategory]);

  // Debounced search - fetch 500ms after user stops typing
  useEffect(() => {
    const timer = setTimeout(() => {
      fetchFAQs();
    }, 500);

    return () => clearTimeout(timer);
  }, [searchTerm]);

  const popularFAQs = faqs.filter(faq => faq.popular);

  const toggleFAQ = (id) => {
    setOpenFAQ(openFAQ === id ? null : id);
  };

  // Loading state
  if (loading && faqs.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 pt-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex items-center justify-center">
            <div className="text-center">
              <Loader2 className="w-8 h-8 animate-spin text-orange-600 mx-auto mb-4" />
              <p className="text-gray-600">Loading FAQs...</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Error state
  if (error && faqs.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 pt-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="bg-red-50 border border-red-200 rounded-lg p-6 text-center">
            <h2 className="text-lg font-semibold text-red-800 mb-2">Error Loading FAQs</h2>
            <p className="text-red-600 mb-4">{error}</p>
            <button
              onClick={() => fetchFAQs()}
              className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors"
            >
              Try Again
            </button>
          </div>
        </div>
      </div>
    );
  }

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
                  className="w-full pl-10 text-gray-700 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent text-lg"
                />
                {loading && searchTerm && (
                  <div className="absolute right-3 top-3">
                    <Loader2 className="w-5 h-5 animate-spin text-gray-400" />
                  </div>
                )}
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
        {popularFAQs.length > 0 && selectedCategory === 'all' && !searchTerm && (
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-8 flex items-center gap-2">
              <Star className="w-6 h-6 text-yellow-500" />
              Popular Questions
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              {popularFAQs.slice(0, 4).map(faq => (
                <div key={faq.id} className="bg-white rounded-lg shadow-sm p-6 hover:shadow-md transition-shadow">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">{faq.question}</h3>
                  <p className="text-gray-600 text-sm line-clamp-3">{faq.answer.substring(0, 150)}...</p>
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
        )}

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
                      disabled={loading}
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
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">All Questions</h2>
                <p className="text-gray-600">
                  {loading ? 'Loading...' : `Showing ${faqs.length} questions`}
                  {searchTerm && ` for "${searchTerm}"`}
                  {selectedCategory !== 'all' && ` in ${categories.find(cat => cat.id === selectedCategory)?.name}`}
                </p>
              </div>
              {loading && (
                <Loader2 className="w-5 h-5 animate-spin text-orange-600" />
              )}
            </div>

            {/* No results message */}
            {!loading && faqs.length === 0 && (
              <div className="bg-white rounded-lg shadow-sm p-8 text-center">
                <HelpCircle className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">No FAQs Found</h3>
                <p className="text-gray-600 mb-4">
                  {searchTerm 
                    ? `No questions found matching "${searchTerm}". Try adjusting your search terms.`
                    : selectedCategory !== 'all'
                    ? `No questions found in this category yet.`
                    : 'No FAQs available at the moment.'
                  }
                </p>
                {(searchTerm || selectedCategory !== 'all') && (
                  <button
                    onClick={() => {
                      setSearchTerm('');
                      setSelectedCategory('all');
                    }}
                    className="text-orange-600 hover:text-orange-800 font-medium"
                  >
                    Clear filters
                  </button>
                )}
              </div>
            )}

            {/* FAQs List */}
            <div className="space-y-4">
              {faqs.map(faq => (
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
                    {faq.category_name && (
                      <div className="mt-2">
                        <span className="inline-block px-2 py-1 text-xs bg-gray-100 text-gray-600 rounded">
                          {faq.category_name}
                        </span>
                      </div>
                    )}
                  </button>
                  {openFAQ === faq.id && (
                    <div className="px-6 pb-4">
                      <div className="border-t pt-4">
                        <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                        {faq.updated_at && (
                          <div className="mt-3 text-xs text-gray-400">
                            Last updated: {new Date(faq.updated_at).toLocaleDateString()}
                          </div>
                        )}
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

        {/* Error toast */}
        {error && faqs.length > 0 && (
          <div className="fixed bottom-4 right-4 bg-red-500 text-white px-4 py-2 rounded-lg shadow-lg">
            <p className="text-sm">Failed to update FAQs: {error}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default FAQPage;