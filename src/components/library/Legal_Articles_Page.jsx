import React, { useState } from 'react';
import { Search, Calendar, User, ArrowRight, Filter, BookOpen, Scale, FileText, Clock, Eye } from 'lucide-react';

const LegalArticlesPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedSort, setSelectedSort] = useState('newest');

  const categories = [
    { id: 'all', name: 'All Categories', count: 24 },
    { id: 'family', name: 'Family Law', count: 8 },
    { id: 'criminal', name: 'Criminal Law', count: 6 },
    { id: 'business', name: 'Business Law', count: 5 },
    { id: 'property', name: 'Property Law', count: 3 },
    { id: 'employment', name: 'Employment Law', count: 2 }
  ];

  const articles = [
    {
      id: 1,
      title: "Understanding Divorce Proceedings in Rwanda",
      excerpt: "A comprehensive guide to divorce laws, procedures, and requirements in Rwanda. Learn about the legal process, documentation needed, and your rights.",
      category: 'family',
      author: 'Advocate Sarah Mukamana',
      date: '2024-01-15',
      readTime: '8 min read',
      views: 1240,
      featured: true,
      image: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=400&h=250&fit=crop'
    },
    {
      id: 2,
      title: "Business Registration Requirements in Rwanda",
      excerpt: "Step-by-step guide to registering your business in Rwanda. Covers legal requirements, documentation, fees, and timeline for business registration.",
      category: 'business',
      author: 'Legal Expert Jean Baptiste',
      date: '2024-01-12',
      readTime: '6 min read',
      views: 892,
      featured: false,
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=250&fit=crop'
    },
    {
      id: 3,
      title: "Criminal Defense Rights: What You Need to Know",
      excerpt: "Your fundamental rights when facing criminal charges. Understanding legal representation, court procedures, and protection under Rwandan law.",
      category: 'criminal',
      author: 'Advocate Pierre Nkurunziza',
      date: '2024-01-10',
      readTime: '12 min read',
      views: 1580,
      featured: true,
      image: 'https://images.unsplash.com/photo-1589391886645-d51941baf7fb?w=400&h=250&fit=crop'
    },
    {
      id: 4,
      title: "Property Transfer Laws and Procedures",
      excerpt: "Complete guide to property transfer in Rwanda. Learn about legal requirements, documentation, taxes, and the registration process.",
      category: 'property',
      author: 'Legal Advisor Marie Uwimana',
      date: '2024-01-08',
      readTime: '10 min read',
      views: 756,
      featured: false,
      image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=400&h=250&fit=crop'
    },
    {
      id: 5,
      title: "Employment Contract Essentials",
      excerpt: "Understanding your employment rights and obligations. Key elements of employment contracts, termination procedures, and worker protections.",
      category: 'employment',
      author: 'HR Legal Consultant David Mugisha',
      date: '2024-01-05',
      readTime: '7 min read',
      views: 634,
      featured: false,
      image: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=400&h=250&fit=crop'
    },
    {
      id: 6,
      title: "Child Custody and Support Guidelines",
      excerpt: "Navigating child custody arrangements and support obligations. Understanding court procedures, factors considered, and modification processes.",
      category: 'family',
      author: 'Family Law Specialist Alice Nyirahabimana',
      date: '2024-01-03',
      readTime: '9 min read',
      views: 1123,
      featured: false,
      image: 'https://images.unsplash.com/photo-1544027993-37dbfe43562a?w=400&h=250&fit=crop'
    }
  ];

  const filteredArticles = articles.filter(article => {
    const matchesSearch = article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         article.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || article.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const sortedArticles = [...filteredArticles].sort((a, b) => {
    if (selectedSort === 'newest') return new Date(b.date) - new Date(a.date);
    if (selectedSort === 'oldest') return new Date(a.date) - new Date(b.date);
    if (selectedSort === 'popular') return b.views - a.views;
    return 0;
  });

  const featuredArticles = articles.filter(article => article.featured);

  return (
    <div className="min-h-screen bg-gray-50 pt-32">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Legal Articles</h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Stay informed with our comprehensive collection of legal articles covering various aspects of Rwandan law. 
              Get expert insights to help you navigate legal challenges.
            </p>
          </div>
        </div>
      </div>

      {/* Featured Articles */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-8">Featured Articles</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {featuredArticles.map(article => (
            <div key={article.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
              <img src={article.image} alt={article.title} className="w-full h-48 object-cover" />
              <div className="p-6">
                <span className="inline-block bg-orange-100 text-orange-800 text-xs px-3 py-1 rounded-full font-semibold mb-3">
                  {categories.find(cat => cat.id === article.category)?.name}
                </span>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{article.title}</h3>
                <p className="text-gray-600 text-sm mb-4">{article.excerpt}</p>
                <div className="flex items-center justify-between text-sm text-gray-500">
                  <div className="flex items-center gap-4">
                    <span className="flex items-center gap-1">
                      <User className="w-4 h-4" />
                      {article.author}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {article.readTime}
                    </span>
                  </div>
                  <span className="flex items-center gap-1">
                    <Eye className="w-4 h-4" />
                    {article.views}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Search and Filter */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search articles..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                />
              </div>
            </div>
            <div className="flex gap-4">
              <select 
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              >
                {categories.map(category => (
                  <option key={category.id} value={category.id}>
                    {category.name} ({category.count})
                  </option>
                ))}
              </select>
              <select 
                value={selectedSort}
                onChange={(e) => setSelectedSort(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              >
                <option value="newest">Newest First</option>
                <option value="oldest">Oldest First</option>
                <option value="popular">Most Popular</option>
              </select>
            </div>
          </div>
        </div>

        {/* All Articles */}
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <div className="lg:w-1/4">
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Categories</h3>
              <div className="space-y-2">
                {categories.map(category => (
                  <button
                    key={category.id}
                    onClick={() => setSelectedCategory(category.id)}
                    className={`w-full text-left px-3 py-2 rounded-lg transition-colors ${
                      selectedCategory === category.id
                        ? 'bg-orange-100 text-orange-800'
                        : 'text-gray-600 hover:bg-gray-100'
                    }`}
                  >
                    <div className="flex justify-between items-center">
                      <span>{category.name}</span>
                      <span className="text-sm">{category.count}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Articles List */}
          <div className="lg:w-3/4">
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-gray-900">All Articles</h2>
              <p className="text-gray-600">Showing {sortedArticles.length} articles</p>
            </div>
            <div className="space-y-6">
              {sortedArticles.map(article => (
                <div key={article.id} className="bg-white rounded-lg shadow-sm p-6 hover:shadow-md transition-shadow">
                  <div className="flex gap-6">
                    <img src={article.image} alt={article.title} className="w-32 h-24 object-cover rounded-lg flex-shrink-0" />
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="inline-block bg-orange-100 text-orange-800 text-xs px-2 py-1 rounded-full font-semibold">
                          {categories.find(cat => cat.id === article.category)?.name}
                        </span>
                        <span className="text-sm text-gray-500">
                          {new Date(article.date).toLocaleDateString()}
                        </span>
                      </div>
                      <h3 className="text-xl font-semibold text-gray-900 mb-2">{article.title}</h3>
                      <p className="text-gray-600 text-sm mb-3">{article.excerpt}</p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4 text-sm text-gray-500">
                          <span className="flex items-center gap-1">
                            <User className="w-4 h-4" />
                            {article.author}
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="w-4 h-4" />
                            {article.readTime}
                          </span>
                          <span className="flex items-center gap-1">
                            <Eye className="w-4 h-4" />
                            {article.views}
                          </span>
                        </div>
                        <button className="flex items-center gap-2 text-orange-600 hover:text-orange-800 font-medium">
                          Read More <ArrowRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LegalArticlesPage;