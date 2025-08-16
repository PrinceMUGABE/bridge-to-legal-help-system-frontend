/* eslint-disable no-unused-vars */
import React, { useState, useEffect } from 'react';
import { FaBalanceScale, FaDownload, FaEye, FaFileAlt, FaSearch, FaStar, FaUser, FaSpinner } from 'react-icons/fa';

const Templates_Page = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedFormat, setSelectedFormat] = useState('all');
  const [templates, setTemplates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [downloading, setDownloading] = useState({});

  // Base URL for your Django backend
  const BASE_URL = 'http://127.0.0.1:8000/templates';

  // Category mapping to match your Django model choices
  const categoryMapping = {
    'employment-law': 'Employment Law',
    'property-law': 'Property Law',
    'business-law': 'Business Law',
    'family-law': 'Family Law',
    'estate-law': 'Estate Law',
    'general': 'General',
    'consumer-law': 'Consumer Law'
  };

  const categories = ['all', 'Employment Law', 'Property Law', 'Business Law', 'Family Law', 'Estate Law', 'General', 'Consumer Law'];
  const formats = ['all', 'PDF', 'DOCX'];

  // Fetch templates from backend
  useEffect(() => {
    const fetchTemplates = async () => {
      try {
        setLoading(true);
        const response = await fetch(`${BASE_URL}/`);
        
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const result = await response.json();
        
        if (result.success) {
          setTemplates(result.data);
          setError(null);
        } else {
          setError(result.message || 'Failed to fetch templates');
        }
      } catch (err) {
        console.error('Error fetching templates:', err);
        setError('Failed to connect to server. Please check if the backend is running.');
      } finally {
        setLoading(false);
      }
    };

    fetchTemplates();
  }, []);

  // Filter templates based on search term, category, and format
  const filteredTemplates = templates.filter(template => {
    const matchesSearch = template.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         template.description.toLowerCase().includes(searchTerm.toLowerCase());
    
    const templateCategory = template.category_display || categoryMapping[template.category] || template.category;
    const matchesCategory = selectedCategory === 'all' || templateCategory === selectedCategory;
    const matchesFormat = selectedFormat === 'all' || template.format === selectedFormat;
    
    return matchesSearch && matchesCategory && matchesFormat;
  });

  // Handle template download
  const handleDownload = async (templateId) => {
    try {
      setDownloading(prev => ({ ...prev, [templateId]: true }));
      
      const response = await fetch(`${BASE_URL}/${templateId}/download/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();
      
      if (result.success) {
        // Update the download count locally
        setTemplates(prev => 
          prev.map(template => 
            template.id === templateId 
              ? { ...template, downloads: template.downloads + 1 }
              : template
          )
        );

        // If there's a file URL, trigger download
        if (result.data.template_file_url) {
          const link = document.createElement('a');
          link.href = result.data.template_file_url;
          link.download = result.data.title;
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
        } else {
          alert('Template file not available for download');
        }
      } else {
        alert(result.message || 'Download failed');
      }
    } catch (err) {
      console.error('Error downloading template:', err);
      alert('Failed to download template. Please try again.');
    } finally {
      setDownloading(prev => ({ ...prev, [templateId]: false }));
    }
  };

  // Render star rating
  const renderStars = (rating) => {
    const stars = [];
    const numericRating = parseFloat(rating) || 0;
    
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <FaStar
          key={i}
          className={i <= numericRating ? "text-yellow-400" : "text-gray-300"}
        />
      );
    }
    return stars;
  };

  // Calculate statistics from real data
  const getStatistics = () => {
    const totalDownloads = templates.reduce((sum, template) => sum + (template.downloads || 0), 0);
    const averageRating = templates.length > 0 
      ? (templates.reduce((sum, template) => sum + parseFloat(template.rating || 0), 0) / templates.length).toFixed(1)
      : '0.0';
    
    const categoryCounts = {};
    templates.forEach(template => {
      const category = template.category_display || categoryMapping[template.category] || template.category;
      categoryCounts[category] = (categoryCounts[category] || 0) + 1;
    });

    return {
      totalTemplates: templates.length,
      totalDownloads,
      totalCategories: Object.keys(categoryCounts).length,
      averageRating,
      categoryCounts
    };
  };

  const stats = getStatistics();

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 pt-32 flex items-center justify-center">
        <div className="text-center">
          <FaSpinner className="text-4xl text-orange-600 animate-spin mx-auto mb-4" />
          <p className="text-lg text-gray-600">Loading templates...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 pt-32 flex items-center justify-center">
        <div className="text-center max-w-md mx-auto">
          <FaFileAlt className="text-6xl text-red-300 mx-auto mb-4" />
          <h3 className="text-2xl font-bold text-gray-700 mb-2">Error Loading Templates</h3>
          <p className="text-gray-500 mb-4">{error}</p>
          <button 
            onClick={() => window.location.reload()} 
            className="bg-orange-600 text-white px-6 py-2 rounded-lg hover:bg-orange-700 transition-colors"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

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
                    <span className="text-sm font-medium text-orange-600">
                      {template.category_display || categoryMapping[template.category] || template.category}
                    </span>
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
                  <span className="text-sm text-gray-500">({parseFloat(template.rating || 0).toFixed(1)})</span>
                </div>
                
                <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                  <div className="flex items-center gap-1">
                    <FaUser />
                    <span>{template.author}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <FaDownload />
                    <span>{template.downloads || 0}</span>
                  </div>
                </div>
                
                <div className="text-xs text-gray-500 mb-4">
                  Last updated: {template.last_updated}
                </div>
                
                <div className="flex gap-2">
                  <button 
                    onClick={() => handleDownload(template.id)}
                    disabled={downloading[template.id]}
                    className="flex-1 bg-orange-600 text-white py-2 px-4 rounded-lg hover:bg-orange-700 transition-colors flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {downloading[template.id] ? (
                      <>
                        <FaSpinner className="animate-spin" />
                        Downloading...
                      </>
                    ) : (
                      <>
                        <FaDownload />
                        Download
                      </>
                    )}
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
        {filteredTemplates.length === 0 && !loading && (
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
              <div 
                key={category} 
                onClick={() => setSelectedCategory(category)}
                className="text-center p-4 bg-gray-50 rounded-lg hover:bg-orange-50 cursor-pointer transition-colors"
              >
                <FaBalanceScale className="text-2xl text-orange-600 mx-auto mb-2" />
                <h4 className="font-semibold text-gray-900">{category}</h4>
                <p className="text-sm text-gray-600 mt-1">
                  {stats.categoryCounts[category] || 0} templates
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
              <div className="text-3xl font-bold text-orange-600">{stats.totalTemplates}</div>
              <div className="text-gray-600">Total Templates</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-orange-600">{stats.totalDownloads.toLocaleString()}</div>
              <div className="text-gray-600">Downloads</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-orange-600">{stats.totalCategories}</div>
              <div className="text-gray-600">Legal Categories</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-orange-600">{stats.averageRating}</div>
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