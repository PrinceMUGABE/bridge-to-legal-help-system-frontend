/* eslint-disable no-unused-vars */
// FindLawyer.jsx
import React, { useState } from 'react';
import { FaSearch, FaMapMarkerAlt, FaGavel, FaStar, FaPhone, FaEnvelope, FaUser, FaFilter, FaHeart } from 'react-icons/fa';

const FindLawyer = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedLocation, setSelectedLocation] = useState('all');
  const [selectedSpecialty, setSelectedSpecialty] = useState('all');
  const [selectedExperience, setSelectedExperience] = useState('all');
  const [favorites, setFavorites] = useState([]);

  const lawyers = [
    {
      id: 1,
      name: "Advocate Sarah Uwimana",
      specialty: "Family Law",
      experience: "12 years",
      location: "Kigali",
      rating: 4.9,
      reviews: 156,
      hourlyRate: "50,000 RWF",
      languages: ["English", "Kinyarwanda", "French"],
      education: "University of Rwanda - Law School",
      phone: "+250 788 123 456",
      email: "sarah.uwimana@legalrw.com",
      image: "/api/placeholder/150/150",
      availability: "Available",
      cases: 89,
      successRate: 94
    },
    {
      id: 2,
      name: "Advocate John Mugisha",
      specialty: "Property Law",
      experience: "8 years",
      location: "Kigali",
      rating: 4.8,
      reviews: 134,
      hourlyRate: "45,000 RWF",
      languages: ["English", "Kinyarwanda"],
      education: "Kigali Independent University",
      phone: "+250 788 234 567",
      email: "john.mugisha@legalrw.com",
      image: "/api/placeholder/150/150",
      availability: "Busy",
      cases: 67,
      successRate: 91
    },
    {
      id: 3,
      name: "Advocate Marie Nyirahabimana",
      specialty: "Employment Law",
      experience: "15 years",
      location: "Musanze",
      rating: 4.9,
      reviews: 203,
      hourlyRate: "55,000 RWF",
      languages: ["English", "Kinyarwanda", "French"],
      education: "University of Rwanda - Law School",
      phone: "+250 788 345 678",
      email: "marie.nyirahabimana@legalrw.com",
      image: "/api/placeholder/150/150",
      availability: "Available",
      cases: 145,
      successRate: 96
    },
    {
      id: 4,
      name: "Advocate David Nzeyimana",
      specialty: "Business Law",
      experience: "10 years",
      location: "Kigali",
      rating: 4.7,
      reviews: 98,
      hourlyRate: "60,000 RWF",
      languages: ["English", "French"],
      education: "University of Rwanda - Law School",
      phone: "+250 788 456 789",
      email: "david.nzeyimana@legalrw.com",
      image: "/api/placeholder/150/150",
      availability: "Available",
      cases: 78,
      successRate: 88
    },
    {
      id: 5,
      name: "Advocate Grace Mukamana",
      specialty: "Criminal Law",
      experience: "6 years",
      location: "Huye",
      rating: 4.6,
      reviews: 76,
      hourlyRate: "40,000 RWF",
      languages: ["English", "Kinyarwanda"],
      education: "University of Rwanda - Huye Campus",
      phone: "+250 788 567 890",
      email: "grace.mukamana@legalrw.com",
      image: "/api/placeholder/150/150",
      availability: "Available",
      cases: 52,
      successRate: 85
    },
    {
      id: 6,
      name: "Advocate Robert Bizimana",
      specialty: "Corporate Law",
      experience: "20 years",
      location: "Kigali",
      rating: 4.9,
      reviews: 267,
      hourlyRate: "75,000 RWF",
      languages: ["English", "French", "Kinyarwanda"],
      education: "University of Rwanda - Law School",
      phone: "+250 788 678 901",
      email: "robert.bizimana@legalrw.com",
      image: "/api/placeholder/150/150",
      availability: "Available",
      cases: 234,
      successRate: 97
    }
  ];

  const locations = ['all', 'Kigali', 'Musanze', 'Huye', 'Rubavu', 'Rusizi'];
  const specialties = ['all', 'Family Law', 'Property Law', 'Employment Law', 'Business Law', 'Criminal Law', 'Corporate Law'];
  const experiences = ['all', '0-5 years', '6-10 years', '11-15 years', '16+ years'];

  const filteredLawyers = lawyers.filter(lawyer => {
    const matchesSearch = lawyer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         lawyer.specialty.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesLocation = selectedLocation === 'all' || lawyer.location === selectedLocation;
    const matchesSpecialty = selectedSpecialty === 'all' || lawyer.specialty === selectedSpecialty;
    
    let matchesExperience = true;
    if (selectedExperience !== 'all') {
      const years = parseInt(lawyer.experience);
      switch(selectedExperience) {
        case '0-5 years': matchesExperience = years <= 5; break;
        case '6-10 years': matchesExperience = years >= 6 && years <= 10; break;
        case '11-15 years': matchesExperience = years >= 11 && years <= 15; break;
        case '16+ years': matchesExperience = years >= 16; break;
      }
    }
    
    return matchesSearch && matchesLocation && matchesSpecialty && matchesExperience;
  });

  const toggleFavorite = (lawyerId) => {
    setFavorites(prev => 
      prev.includes(lawyerId) 
        ? prev.filter(id => id !== lawyerId)
        : [...prev, lawyerId]
    );
  };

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
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Find a Lawyer</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Connect with qualified legal professionals in Rwanda who specialize in your area of need
          </p>
        </div>

        {/* Search and Filters */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="relative">
              <FaSearch className="absolute left-3 top-3 text-gray-400" />
              <input
                type="text"
                placeholder="Search lawyers..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            
            <div className="relative">
              <FaMapMarkerAlt className="absolute left-3 top-3 text-gray-400" />
              <select
                className="w-full pl-10 pr-8 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                value={selectedLocation}
                onChange={(e) => setSelectedLocation(e.target.value)}
              >
                {locations.map(location => (
                  <option key={location} value={location}>
                    {location === 'all' ? 'All Locations' : location}
                  </option>
                ))}
              </select>
            </div>
            
            <div className="relative">
              <FaGavel className="absolute left-3 top-3 text-gray-400" />
              <select
                className="w-full pl-10 pr-8 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                value={selectedSpecialty}
                onChange={(e) => setSelectedSpecialty(e.target.value)}
              >
                {specialties.map(specialty => (
                  <option key={specialty} value={specialty}>
                    {specialty === 'all' ? 'All Specialties' : specialty}
                  </option>
                ))}
              </select>
            </div>
            
            <div className="relative">
              <FaFilter className="absolute left-3 top-3 text-gray-400" />
              <select
                className="w-full pl-10 pr-8 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                value={selectedExperience}
                onChange={(e) => setSelectedExperience(e.target.value)}
              >
                {experiences.map(exp => (
                  <option key={exp} value={exp}>
                    {exp === 'all' ? 'All Experience' : exp}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-gray-600">
            Found {filteredLawyers.length} lawyer{filteredLawyers.length !== 1 ? 's' : ''} matching your criteria
          </p>
        </div>

        {/* Lawyers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredLawyers.map(lawyer => (
            <div key={lawyer.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center">
                      <FaUser className="text-orange-600 text-lg" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900">{lawyer.name}</h3>
                      <p className="text-orange-600 font-medium">{lawyer.specialty}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => toggleFavorite(lawyer.id)}
                    className={`p-2 rounded-full ${
                      favorites.includes(lawyer.id) 
                        ? 'text-red-500 bg-red-50' 
                        : 'text-gray-400 hover:text-red-500'
                    }`}
                  >
                    <FaHeart />
                  </button>
                </div>
                
                <div className="flex items-center gap-2 mb-3">
                  <div className="flex items-center gap-1">
                    {renderStars(lawyer.rating)}
                  </div>
                  <span className="text-sm text-gray-500">
                    {lawyer.rating} ({lawyer.reviews} reviews)
                  </span>
                </div>
                
                <div className="space-y-2 mb-4">
                  <div className="flex items-center gap-2">
                    <FaMapMarkerAlt className="text-gray-400" />
                    <span className="text-sm text-gray-600">{lawyer.location}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <FaGavel className="text-gray-400" />
                    <span className="text-sm text-gray-600">{lawyer.experience} experience</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-gray-600">Languages: {lawyer.languages.join(', ')}</span>
                  </div>
                </div>
                
                <div className="flex items-center justify-between mb-4">
                  <div className="text-sm">
                    <span className="text-gray-600">Rate: </span>
                    <span className="font-semibold text-orange-600">{lawyer.hourlyRate}/hour</span>
                  </div>
                  <div className={`text-xs px-2 py-1 rounded-full ${
                    lawyer.availability === 'Available' 
                      ? 'bg-green-100 text-green-600' 
                      : 'bg-yellow-100 text-yellow-600'
                  }`}>
                    {lawyer.availability}
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
                  <div className="text-center">
                    <div className="font-semibold text-gray-900">{lawyer.cases}</div>
                    <div className="text-gray-600">Cases</div>
                  </div>
                  <div className="text-center">
                    <div className="font-semibold text-gray-900">{lawyer.successRate}%</div>
                    <div className="text-gray-600">Success Rate</div>
                  </div>
                </div>
                
                <div className="flex gap-2 mb-4">
                  <button className="flex-1 bg-orange-600 text-white py-2 px-4 rounded-lg hover:bg-orange-700 transition-colors">
                    Contact
                  </button>
                  <button className="flex-1 bg-gray-100 text-gray-700 py-2 px-4 rounded-lg hover:bg-gray-200 transition-colors">
                    View Profile
                  </button>
                </div>
                
                <div className="flex justify-between text-sm text-gray-500">
                  <div className="flex items-center gap-1">
                    <FaPhone />
                    <span>{lawyer.phone}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <FaEnvelope />
                    <span>Email</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* No Results */}
        {filteredLawyers.length === 0 && (
          <div className="text-center py-12">
            <FaUser className="text-6xl text-gray-300 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-gray-700 mb-2">No Lawyers Found</h3>
            <p className="text-gray-500">Try adjusting your search criteria or filters</p>
          </div>
        )}

        {/* Why Choose Our Lawyers */}
        <div className="bg-white rounded-lg shadow-md p-6 mt-8">
          <h3 className="text-2xl font-bold text-gray-900 mb-6">Why Choose Our Legal Network?</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaGavel className="text-orange-600 text-2xl" />
              </div>
              <h4 className="text-lg font-semibold text-gray-900 mb-2">Verified Professionals</h4>
              <p className="text-gray-600">All lawyers are verified and licensed to practice law in Rwanda</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaStar className="text-orange-600 text-2xl" />
              </div>
              <h4 className="text-lg font-semibold text-gray-900 mb-2">Rated & Reviewed</h4>
              <p className="text-gray-600">Read reviews from real clients to make informed decisions</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaPhone className="text-orange-600 text-2xl" />
              </div>
              <h4 className="text-lg font-semibold text-gray-900 mb-2">Direct Contact</h4>
              <p className="text-gray-600">Connect directly with lawyers for consultations and services</p>
            </div>
          </div>
        </div>

        {/* Statistics */}
        <div className="bg-white rounded-lg shadow-md p-6 mt-8">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">Network Statistics</h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-3xl font-bold text-orange-600">450+</div>
              <div className="text-gray-600">Registered Lawyers</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-orange-600">25</div>
              <div className="text-gray-600">Legal Specialties</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-orange-600">30</div>
              <div className="text-gray-600">Districts Covered</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-orange-600">95%</div>
              <div className="text-gray-600">Client Satisfaction</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FindLawyer;