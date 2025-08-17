// Templates.jsx
import React, { useState } from 'react';
import { FaBalanceScale, FaDownload, FaEye, FaFileAlt, FaSearch, FaStar, FaUser } from 'react-icons/fa';

const Templates_Page = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedFormat, setSelectedFormat] = useState('all');

  const templates = [
    {
      id: 1,
      title: "Employment Contract Template",
      category: "Employment Law",
      format: "PDF",
      description: "Comprehensive employment contract template covering terms of employment, responsibilities, compensation, and termination clauses.",
      downloads: 1540,
      rating: 4.8,
      lastUpdated: "2024-07-12",
      author: "Legal Team",
      preview: true,
      price: "Free"
    },
    {
      id: 2,
      title: "Rental Agreement Form",
      category: "Property Law",
      format: "DOCX",
      description: "Standard rental agreement template for residential properties including rent terms, security deposits, and tenant obligations.",
      downloads: 2100,
      rating: 4.9,
      lastUpdated: "2024-07-10",
      author: "Property Law Specialists",
      preview: true,
      price: "Free"
    },
    {
      id: 3,
      title: "Business Partnership Agreement",
      category: "Business Law",
      format: "PDF",
      description: "Professional partnership agreement template covering profit sharing, decision making, and dissolution procedures.",
      downloads: 890,
      rating: 4.7,
      lastUpdated: "2024-07-08",
      author: "Business Law Experts",
      preview: true,
      price: "Premium"
    },
    {
      id: 4,
      title: "Divorce Petition Form",
      category: "Family Law",
      format: "DOCX",
      description: "Official divorce petition form with instructions for filing in Rwanda courts, including custody and property division sections.",
      downloads: 1200,
      rating: 4.6,
      lastUpdated: "2024-07-05",
      author: "Family Law Team",
      preview: true,
      price: "Free"
    },
    {
      id: 5,
      title: "Will and Testament Template",
      category: "Estate Law",
      format: "PDF",
      description: "Comprehensive will template including asset distribution, executor appointment, and guardianship provisions.",
      downloads: 1800,
      rating: 4.9,
      lastUpdated: "2024-07-03",
      author: "Estate Planning Lawyers",
      preview: true,
      price: "Premium"
    },
    {
      id: 6,
      title: "Non-Disclosure Agreement (NDA)",
      category: "Business Law",
      format: "DOCX",
      description: "Professional NDA template for protecting confidential information in business relationships and employment.",
      downloads: 1650,
      rating: 4.8,
      lastUpdated: "2024-07-01",
      author: "Corporate Law Team",
      preview: true,
      price: "Free"
    },
    {
      id: 7,
      title: "Power of Attorney Form",
      category: "General",
      format: "PDF",
      description: "Legal power of attorney template for appointing representatives for financial, legal, or healthcare decisions.",
      downloads: 980,
      rating: 4.7,
      lastUpdated: "2024-06-28",
      author: "Legal Documentation Team",
      preview: true,
      price: "Free"
    },
    {
      id: 8,
      title: "Complaint Letter Template",
      category: "Consumer Law",
      format: "DOCX",
      description: "Formal complaint letter template for consumer disputes, warranty claims, and service complaints.",
      downloads: 750,
      rating: 4.5,
      lastUpdated: "2024-06-25",
      author: "Consumer Protection Team",
      preview: true,
      price: "Free"
    },
    {
      id: 9,
      title: "Land Sale Agreement",
      category: "Property Law",
      format: "PDF",
      description: "Complete land sale agreement template with all necessary clauses for property transactions in Rwanda.",
      downloads: 1350,
      rating: 4.8,
      lastUpdated: "2024-06-22",
      author: "Real Estate Law Team",
      preview: true,
      price: "Premium"
    }
  ];

  const categories = ['all', 'Employment Law', 'Property Law', 'Business Law', 'Family Law', 'Estate Law', 'General', 'Consumer Law'];
  const formats = ['all', 'PDF', 'DOCX'];

  const filteredTemplates = templates.filter(template => {
    const matchesSearch = template.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         template.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || template.category === selectedCategory;
    const matchesFormat = selectedFormat === 'all' || template.format === selectedFormat;
    return matchesSearch && matchesCategory && matchesFormat;
  });

  const renderStars = (rating) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <FaStar
          key={i}
          className={i <= rating ? "text-yellow-400" : "text-gray-300"}
        />
      );
    }
    return stars;
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-32">
      <div className="container mx-auto px-6 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Legal Document Templates</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Access professionally crafted legal templates to handle your legal documentation needs
          </p>
        </div>

        {/* Search and Filters */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <FaSearch className="absolute left-3 top-3 text-gray-400" />
              <input
                type="text"
                placeholder="Search templates..."
                className="w-full text-gray-700 pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="flex gap-4">
              <select
                className="px-4 py-2 text-gray-700 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
              >
                {categories.map(category => (
                  <option key={category} value={category}>
                    {category === 'all' ? 'All Categories' : category}
                  </option>
                ))}
              </select>
              <select
                className="px-4 py-2 border text-gray-700 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                value={selectedFormat}
                onChange={(e) => setSelectedFormat(e.target.value)}
              >
                {formats.map(format => (
                  <option key={format} value={format}>
                    {format === 'all' ? 'All Formats' : format}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Templates Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTemplates.map(template => (
            <div key={template.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <FaBalanceScale className="text-orange-600" />
                    <span className="text-sm font-medium text-orange-600">{template.category}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs bg-orange-100 text-orange-600 px-2 py-1 rounded">
                      {template.format}
                    </span>
                    <span className={`text-xs px-2 py-1 rounded ${
                      template.price === 'Free' 
                        ? 'bg-green-100 text-green-600' 
                        : 'bg-yellow-100 text-yellow-600'
                    }`}>
                      {template.price}
                    </span>
                  </div>
                </div>
                
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {template.title}
                </h3>
                
                <p className="text-gray-600 mb-4 text-sm leading-relaxed">
                  {template.description}
                </p>
                
                <div className="flex items-center gap-2 mb-3">
                  <div className="flex items-center gap-1">
                    {renderStars(template.rating)}
                  </div>
                  <span className="text-sm text-gray-500">({template.rating})</span>
                </div>
                
                <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                  <div className="flex items-center gap-1">
                    <FaUser />
                    <span>{template.author}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <FaDownload />
                    <span>{template.downloads}</span>
                  </div>
                </div>
                
                <div className="text-xs text-gray-500 mb-4">
                  Last updated: {template.lastUpdated}
                </div>
                
                <div className="flex gap-2">
                  <button className="flex-1 bg-orange-600 text-white py-2 px-4 rounded-lg hover:bg-orange-700 transition-colors flex items-center justify-center gap-2">
                    <FaDownload />
                    Download
                  </button>
                  <button className="bg-gray-100 text-gray-700 py-2 px-4 rounded-lg hover:bg-gray-200 transition-colors flex items-center justify-center gap-2">
                    <FaEye />
                    Preview
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* No Results */}
        {filteredTemplates.length === 0 && (
          <div className="text-center py-12">
            <FaFileAlt className="text-6xl text-gray-300 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-gray-700 mb-2">No Templates Found</h3>
            <p className="text-gray-500">Try adjusting your search terms or filters</p>
          </div>
        )}

        {/* Popular Categories */}
        <div className="bg-white rounded-lg shadow-md p-6 mt-8">
          <h3 className="text-2xl font-bold text-gray-900 mb-6">Popular Template Categories</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {categories.slice(1).map(category => (
              <div key={category} className="text-center p-4 bg-gray-50 rounded-lg hover:bg-orange-50 cursor-pointer transition-colors">
                <FaBalanceScale className="text-2xl text-orange-600 mx-auto mb-2" />
                <h4 className="font-semibold text-gray-900">{category}</h4>
                <p className="text-sm text-gray-600 mt-1">
                  {templates.filter(t => t.category === category).length} templates
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Template Statistics */}
        <div className="bg-white rounded-lg shadow-md p-6 mt-8">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">Template Library Statistics</h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-3xl font-bold text-orange-600">350+</div>
              <div className="text-gray-600">Total Templates</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-orange-600">25K+</div>
              <div className="text-gray-600">Downloads</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-orange-600">15</div>
              <div className="text-gray-600">Legal Categories</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-orange-600">4.8</div>
              <div className="text-gray-600">Average Rating</div>
            </div>
          </div>
        </div>

        {/* Premium Templates Info */}
        <div className="bg-gradient-to-r from-orange-500 to-orange-600 rounded-lg p-6 mt-8 text-white">
          <div className="text-center">
            <h3 className="text-2xl font-bold mb-4">Need Premium Templates?</h3>
            <p className="text-orange-100 mb-6">
              Access our premium collection of advanced legal templates with enhanced features and professional formatting
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-orange-600 px-6 py-3 rounded-lg hover:bg-orange-50 transition-colors font-semibold">
                Upgrade to Premium
              </button>
              <button className="bg-orange-700 text-white px-6 py-3 rounded-lg hover:bg-orange-800 transition-colors">
                Learn More
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Templates_Page;