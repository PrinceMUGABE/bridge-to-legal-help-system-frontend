/* eslint-disable no-unused-vars */
import React, { useState } from "react";
import {
  Gavel,
  Home,
  Briefcase,
  Users,
  Shield,
  FileText,
  Building,
  Heart,
  Search,
  ArrowRight,
  CheckCircle,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const LegalServices = () => {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();

  const services = [
    {
      id: 1,
      title: "Family Law Services",
      category: "Family Law",
      icon: Heart,
      description:
        "Comprehensive family law services including divorce, child custody, adoption, and domestic relations matters.",
      features: [
        "Divorce proceedings",
        "Child custody arrangements",
        "Adoption services",
        "Domestic violence protection",
        "Spousal support",
        "Property division",
      ],
      pricing: "Starting from 75,000 RWF",
      duration: "2-6 months",
      availability: "Available",
      rating: 4.9,
      clients: 156,
    },
    {
      id: 2,
      title: "Property & Real Estate Law",
      category: "Property Law",
      icon: Home,
      description:
        "Expert legal assistance for property transactions, land disputes, and real estate matters in Rwanda.",
      features: [
        "Property purchase/sale",
        "Land registration",
        "Title transfers",
        "Property disputes",
        "Lease agreements",
        "Zoning issues",
      ],
      pricing: "Starting from 50,000 RWF",
      duration: "1-3 months",
      availability: "Available",
      rating: 4.8,
      clients: 203,
    },
    {
      id: 3,
      title: "Employment Law Services",
      category: "Employment Law",
      icon: Briefcase,
      description:
        "Protecting your rights in the workplace with comprehensive employment law services.",
      features: [
        "Employment contracts",
        "Wrongful termination",
        "Workplace discrimination",
        "Wage disputes",
        "Workers' compensation",
        "HR compliance",
      ],
      pricing: "Starting from 40,000 RWF",
      duration: "1-4 months",
      availability: "Available",
      rating: 4.7,
      clients: 189,
    },
    {
      id: 4,
      title: "Business & Corporate Law",
      category: "Business Law",
      icon: Building,
      description:
        "Complete business legal services from startup formation to complex corporate transactions.",
      features: [
        "Business registration",
        "Corporate governance",
        "Contract drafting",
        "Mergers & acquisitions",
        "Intellectual property",
        "Tax compliance",
      ],
      pricing: "Starting from 100,000 RWF",
      duration: "1-8 months",
      availability: "Available",
      rating: 4.9,
      clients: 134,
    },
    {
      id: 5,
      title: "Criminal Defense",
      category: "Criminal Law",
      icon: Shield,
      description:
        "Experienced criminal defense representation for all types of criminal charges.",
      features: [
        "Criminal defense",
        "Bail applications",
        "Court representation",
        "Appeals",
        "Police investigations",
        "Legal consultations",
      ],
      pricing: "Starting from 60,000 RWF",
      duration: "2-12 months",
      availability: "Available",
      rating: 4.8,
      clients: 98,
    },
    {
      id: 6,
      title: "Contract Law Services",
      category: "Contract Law",
      icon: FileText,
      description:
        "Professional contract drafting, review, and dispute resolution services.",
      features: [
        "Contract drafting",
        "Contract review",
        "Breach of contract",
        "Negotiations",
        "Dispute resolution",
        "Legal advice",
      ],
      pricing: "Starting from 30,000 RWF",
      duration: "1-2 months",
      availability: "Available",
      rating: 4.6,
      clients: 167,
    },
    {
      id: 7,
      title: "Immigration Law",
      category: "Immigration Law",
      icon: Users,
      description:
        "Immigration and visa services for individuals and families seeking to live or work in Rwanda.",
      features: [
        "Visa applications",
        "Work permits",
        "Residency permits",
        "Citizenship applications",
        "Immigration appeals",
        "Family reunification",
      ],
      pricing: "Starting from 80,000 RWF",
      duration: "2-6 months",
      availability: "Available",
      rating: 4.7,
      clients: 145,
    },
    {
      id: 8,
      title: "Civil Litigation",
      category: "Civil Law",
      icon: Gavel,
      description:
        "Comprehensive civil litigation services for disputes and legal conflicts.",
      features: [
        "Civil disputes",
        "Debt recovery",
        "Personal injury",
        "Defamation cases",
        "Property disputes",
        "Commercial litigation",
      ],
      pricing: "Starting from 70,000 RWF",
      duration: "3-18 months",
      availability: "Available",
      rating: 4.8,
      clients: 112,
    },
  ];

  const categories = [
    "all",
    "Family Law",
    "Property Law",
    "Employment Law",
    "Business Law",
    "Criminal Law",
    "Contract Law",
    "Immigration Law",
    "Civil Law",
  ];

  const filteredServices = services.filter((service) => {
    const matchesSearch =
      service.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      service.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory =
      selectedCategory === "all" || service.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const renderStars = (rating) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <span
          key={i}
          className={`text-sm ${
            i <= rating ? "text-yellow-400" : "text-gray-300"
          }`}
        >
          ★
        </span>
      );
    }
    return stars;
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Professional Legal Services
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Expert legal representation and consultation services across all
            major practice areas in Rwanda
          </p>
        </div>

        {/* Search and Filter */}
        <div className="mb-8 space-y-6">
          {/* Search Bar */}
          <div className="relative max-w-md mx-auto">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              placeholder="Search legal services..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="block text-gray-700 w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-orange-500 focus:border-orange-500"
            />
          </div>

          {/* Category Filters */}
          <div className="flex flex-wrap justify-center gap-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  selectedCategory === category
                    ? "bg-orange-600 text-white"
                    : "bg-white text-gray-700 hover:bg-gray-50 border border-gray-300"
                }`}
              >
                {category === "all" ? "All Services" : category}
              </button>
            ))}
          </div>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredServices.map((service) => {
            const IconComponent = service.icon;
            return (
              <div
                key={service.id}
                className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300"
              >
                <div className="p-6">
                  {/* Service Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center">
                      <div className="bg-orange-100 p-3 rounded-lg">
                        <IconComponent className="h-6 w-6 text-orange-600" />
                      </div>
                      <div className="ml-4">
                        <h3 className="text-xl font-semibold text-gray-900">
                          {service.title}
                        </h3>
                        <p className="text-sm text-gray-500">
                          {service.category}
                        </p>
                      </div>
                    </div>
                    <span className="bg-orange-100 text-orange-800 text-xs px-2 py-1 rounded-full">
                      {service.availability}
                    </span>
                  </div>

                  {/* Description */}
                  <p className="text-gray-600 mb-4">{service.description}</p>

                  {/* Features */}
                  <div className="mb-4">
                    <h4 className="font-medium text-gray-900 mb-2">
                      Services Include:
                    </h4>
                    <ul className="space-y-1">
                      {service.features.slice(0, 3).map((feature, index) => (
                        <li
                          key={index}
                          className="flex items-center text-sm text-gray-600"
                        >
                          <CheckCircle className="h-4 w-4 text-orange-500 mr-2 flex-shrink-0" />
                          {feature}
                        </li>
                      ))}
                      {service.features.length > 3 && (
                        <li className="text-sm text-gray-500 italic">
                          +{service.features.length - 3} more services
                        </li>
                      )}
                    </ul>
                  </div>

                  {/* Rating and Clients */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center">
                      <div className="flex mr-2">
                        {renderStars(service.rating)}
                      </div>
                      <span className="text-sm text-gray-600">
                        {service.rating} ({service.clients} clients)
                      </span>
                    </div>
                  </div>

                  {/* Service Details */}
                  <div className="border-t pt-4 space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">Price:</span>
                      <span className="font-medium text-gray-900">
                        {service.pricing}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">Duration:</span>
                      <span className="font-medium text-gray-900">
                        {service.duration}
                      </span>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="mt-6 flex space-x-2">
                    <button
                      onClick={() => navigate("/login")} // Add this onClick handler
                      className="flex-1 bg-orange-600 text-white py-2 px-4 rounded-md hover:bg-orange-700 transition-colors font-medium"
                    >
                      Book Consultation
                    </button>
                    <button className="flex items-center justify-center px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 transition-colors">
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* No Results */}
        {filteredServices.length === 0 && (
          <div className="text-center py-12">
            <Search className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              No services found
            </h3>
            <p className="text-gray-500">
              Try adjusting your search or filter criteria
            </p>
          </div>
        )}

        {/* Contact Section */}
        <div className="mt-16 bg-orange-50 rounded-lg p-8 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Need Legal Assistance?
          </h2>
          <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
            Our experienced legal team is ready to help you with your legal
            matters. Contact us today for a free consultation.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-orange-600 text-white px-8 py-3 rounded-md hover:bg-orange-700 transition-colors font-medium">
              Schedule Free Consultation
            </button>
            <button className="border border-orange-600 text-orange-600 px-8 py-3 rounded-md hover:bg-orange-50 transition-colors font-medium">
              Call: +250 788 123 456
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LegalServices;
