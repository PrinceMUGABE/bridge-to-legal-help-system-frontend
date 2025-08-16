/* eslint-disable no-unused-vars */
/* eslint-disable react/prop-types */
import React, { useState, useEffect, useMemo } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import jsPDF from "jspdf";
import "jspdf-autotable";
import * as XLSX from "xlsx";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faEdit,
  faTrash,
  faDownload,
  faSearch,
  faFilter,
  faCalendarAlt,
  faLayerGroup,
  faPlus,
  faSortAmountDown,
  faSortAmountUp,
  faChartPie,
  faFilePdf,
  faFileWord,
  faInfoCircle,
  faCheck,
  faTimes,
  faEye,
  faFileAlt,
  faDollarSign,
  faStar,
} from "@fortawesome/free-solid-svg-icons";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { useTranslation } from "react-i18next";
import {
  AddTemplateModal,
  EditTemplateModal,
  ConfirmationModal,
} from "./templateModal.jsx";

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="p-4 text-orange-100 bg-orange-900 rounded-lg">
          <h3 className="font-semibold">Something went wrong</h3>
          <button
            onClick={() => window.location.reload()}
            className="mt-2 px-4 py-2 bg-orange-600 text-white rounded-md hover:bg-orange-700"
          >
            Refresh Page
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

// Summary Card Component
const SummaryCard = ({ icon, title, value, bgColor, textColor }) => {
  const { t } = useTranslation();
  return (
    <div
      className={`${bgColor} rounded-lg shadow-lg p-4 border border-gray-700 flex flex-col items-center text-center`}
    >
      <div className={`${textColor} bg-opacity-20 p-3 rounded-full mb-3`}>
        <FontAwesomeIcon icon={icon} size="lg" />
      </div>
      <div>
        <p className="text-gray-300 text-xs mb-1">{t(title)}</p>
        <p className={`text-2xl font-bold ${textColor}`}>{value}</p>
      </div>
    </div>
  );
};

function Manage_Templates() {
  const [templateData, setTemplateData] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(5);
  const [searchQuery, setSearchQuery] = useState("");
  const [filteredData, setFilteredData] = useState("");

  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");
  const [downloadMenuVisible, setDownloadMenuVisible] = useState(false);
  const [filterMenuVisible, setFilterMenuVisible] = useState(false);
  const [filters, setFilters] = useState({
    category: "",
    format: "",
    price: "",
    sortField: "downloads",
    sortDirection: "desc",
  });

  // Modal states
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const [templateToDelete, setTemplateToDelete] = useState(null);

  const navigate = useNavigate();

  const COLORS = ["#FF6B6B", "#4ECDC4", "#FFD166", "#F9F871", "#A05195", "#D45087", "#F95D6A"];
  const token = localStorage.getItem("token");
  const { t } = useTranslation();

  const [isPreviewModalOpen, setIsPreviewModalOpen] = useState(false);
  const [selectedPreview, setSelectedPreview] = useState({
    title: "",
    description: "",
  });

  useEffect(() => {
    const storedUserData = localStorage.getItem("userData");
    const accessToken = storedUserData
      ? JSON.parse(storedUserData).access_token
      : null;
    if (!accessToken) {
      navigate("/login");
      return;
    }
    handleFetch();
  }, [navigate]);

  const handleFetch = async () => {
    try {
      const res = await axios.get("http://127.0.0.1:8000/templates/", {
        headers: { Authorization: `Bearer ${token}` },
      });
      console.log("Fetched templates:", res.data);
      setTemplateData(Array.isArray(res.data.data) ? res.data.data : []);
    } catch (err) {
      console.error("Error fetching templates:", err);
      setMessage(t("errorFetchingTemplates"));
      setMessageType("error");
    }
  };

  const handleAddSuccess = (newTemplate) => {
    setTemplateData([newTemplate, ...templateData]);
    setMessage(t("templateAddedSuccess"));
    setMessageType("success");
  };

  const handleEditSuccess = (updatedTemplate) => {
    const updatedData = templateData.map((template) =>
      template.id === updatedTemplate.id ? updatedTemplate : template
    );
    setTemplateData(updatedData);
    setMessage(t("templateUpdatedSuccess"));
    setMessageType("success");
  };

  const openEditModal = (template) => {
    setSelectedTemplate(template);
    setIsEditModalOpen(true);
  };

  const confirmDelete = (id) => {
    setTemplateToDelete(id);
    setIsDeleteModalOpen(true);
  };

  const handleDelete = async () => {
    if (!templateToDelete) return;

    try {
      await axios.delete(
        `http://127.0.0.1:8000/templates/${templateToDelete}/delete/`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      const updatedData = templateData.filter(
        (template) => template.id !== templateToDelete
      );
      setTemplateData(updatedData);
      setMessage(t("templateDeletedSuccess"));
      setMessageType("success");
      setCurrentPage(1);
    } catch (err) {
      setMessage(err.response?.data.message || t("errorOccurred"));
      setMessageType("error");
    } finally {
      setIsDeleteModalOpen(false);
      setTemplateToDelete(null);
    }
  };

  const handleDownloadTemplate = async (templateId) => {
    try {
      const response = await axios.post(
        `http://127.0.0.1:8000/templates/${templateId}/download/`,
        {},
        {
          headers: { Authorization: `Bearer ${token}` },
          responseType: 'blob'
        }
      );
      
      // Create a blob from the response
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      
      // Get filename from content-disposition header or use a default
      const contentDisposition = response.headers['content-disposition'];
      let filename = 'template';
      if (contentDisposition) {
        const filenameMatch = contentDisposition.match(/filename="?(.+)"?/);
        if (filenameMatch && filenameMatch[1]) {
          filename = filenameMatch[1];
        }
      }
      
      link.setAttribute('download', filename);
      document.body.appendChild(link);
      link.click();
      link.remove();
      
      // Update the downloads count in the UI
      const updatedData = templateData.map(template => {
        if (template.id === templateId) {
          return { ...template, downloads: template.downloads + 1 };
        }
        return template;
      });
      setTemplateData(updatedData);
      
    } catch (err) {
      console.error("Error downloading template:", err);
      setMessage(t("errorDownloadingTemplate"));
      setMessageType("error");
    }
  };

  const handleExport = {
    PDF: () => {
      const doc = new jsPDF();
      doc.autoTable({ html: "#template-table" });
      doc.save("templates.pdf");
    },
    Excel: () => {
      const workbook = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(
        workbook,
        XLSX.utils.json_to_sheet(filteredSortedData),
        "Templates"
      );
      XLSX.writeFile(workbook, "templates.xlsx");
    },
    CSV: () => {
      const csvContent =
        "data:text/csv;charset=utf-8," +
        Object.keys(filteredSortedData[0]).join(",") +
        "\n" +
        filteredSortedData
          .map((row) => Object.values(row).join(","))
          .join("\n");
      const link = document.createElement("a");
      link.setAttribute("href", encodeURI(csvContent));
      link.setAttribute("download", "templates.csv");
      document.body.appendChild(link);
      link.click();
      link.remove();
    },
  };

  const getFormatIcon = (format) => {
    return format === "PDF" ? faFilePdf : faFileWord;
  };

  const getFormatColor = (format) => {
    return format === "PDF" ? "text-red-500" : "text-blue-500";
  };

  const getPriceBadgeClass = (price) => {
    return price === "Premium" ? "bg-purple-600 text-white" : "bg-green-600 text-white";
  };

  // Filter and sort data
  const filteredSortedData = useMemo(() => {
    return templateData
      .filter((template) => {
        const matchesSearch = [
          template.title,
          template.description,
          template.author,
        ].some((field) =>
          field?.toLowerCase().includes(searchQuery.toLowerCase())
        );

        const matchesCategory =
          filters.category === "" || template.category === filters.category;

        const matchesFormat =
          filters.format === "" || template.format === filters.format;

        const matchesPrice =
          filters.price === "" || template.price === filters.price;

        return (
          matchesSearch &&
          matchesCategory &&
          matchesFormat &&
          matchesPrice
        );
      })
      .sort((a, b) => {
        const fieldA = a[filters.sortField];
        const fieldB = b[filters.sortField];

        if (filters.sortDirection === "asc") {
          return fieldA < fieldB ? -1 : fieldA > fieldB ? 1 : 0;
        } else {
          return fieldA > fieldB ? -1 : fieldA < fieldB ? 1 : 0;
        }
      });
  }, [templateData, searchQuery, filters]);

  // Calculate summary metrics
  const summaryMetrics = useMemo(() => {
    const premiumCount = templateData.filter(
      (template) => template.price === "Premium"
    ).length;
    const freeCount = templateData.length - premiumCount;

    const newTemplatesLast30Days = templateData.filter((template) => {
      const thirtyDaysAgo = new Date();
      thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
      return new Date(template.created_at) >= thirtyDaysAgo;
    }).length;

    // Group by category
    const categoryCounts = templateData.reduce((acc, template) => {
      acc[template.category] = (acc[template.category] || 0) + 1;
      return acc;
    }, {});

    // Group by format
    const formatCounts = templateData.reduce((acc, template) => {
      acc[template.format] = (acc[template.format] || 0) + 1;
      return acc;
    }, {});

    // Total downloads
    const totalDownloads = templateData.reduce((sum, template) => sum + template.downloads, 0);

    return {
      total: templateData.length,
      premium: premiumCount,
      free: freeCount,
      newLast30Days: newTemplatesLast30Days,
      categories: categoryCounts,
      formats: formatCounts,
      totalDownloads: totalDownloads,
    };
  }, [templateData]);

  const renderCharts = () => {
    if (!templateData.length) return null;

    const priceData = [
      { name: t("premium"), value: summaryMetrics.premium },
      { name: t("free"), value: summaryMetrics.free },
    ];

    const categoryData = Object.entries(summaryMetrics.categories).map(
      ([category, count]) => ({
        name: t(category),
        value: count,
      })
    );

    const formatData = Object.entries(summaryMetrics.formats).map(
      ([format, count]) => ({
        name: format,
        value: count,
      })
    );

    const downloadsData = templateData
      .sort((a, b) => b.downloads - a.downloads)
      .slice(0, 5)
      .map((template) => ({
        name: template.title,
        downloads: template.downloads,
      }));

    return (
      <div className="w-full space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <ErrorBoundary>
            <div className="bg-gray-900 p-6 rounded-lg shadow-lg border border-gray-800 h-72">
              <h3 className="text-sm font-semibold mb-4 text-orange-400 flex items-center justify-center">
                <FontAwesomeIcon icon={faChartPie} className="mr-2" />
                {t("templatePricing")}
              </h3>
              <ResponsiveContainer>
                <PieChart>
                  <Pie
                    data={priceData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    outerRadius={80}
                    label={{
                      position: "outside",
                      offset: 10,
                      fill: "#e5e7eb",
                    }}
                  >
                    {priceData.map((_, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={COLORS[index % COLORS.length]}
                      />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#1f2937",
                      borderColor: "#374151",
                      color: "#f9fafb",
                    }}
                  />
                  <Legend
                    verticalAlign="bottom"
                    height={36}
                    wrapperStyle={{ color: "#e5e7eb" }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </ErrorBoundary>

          <ErrorBoundary>
            <div className="bg-gray-900 p-6 rounded-lg shadow-lg border border-gray-800 h-72">
              <h3 className="text-sm font-semibold mb-4 text-orange-400 flex items-center justify-center">
                <FontAwesomeIcon icon={faLayerGroup} className="mr-2" />
                {t("topDownloadedTemplates")}
              </h3>
              <ResponsiveContainer>
                <BarChart data={downloadsData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                  <XAxis
                    dataKey="name"
                    tick={{ fontSize: 12, fill: "#e5e7eb" }}
                  />
                  <YAxis
                    tick={{ fontSize: 12, fill: "#e5e7eb" }}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#1f2937",
                      borderColor: "#374151",
                      color: "#f9fafb",
                    }}
                  />
                  <Legend
                    wrapperStyle={{ color: "#e5e7eb" }}
                  />
                  <Bar
                    dataKey="downloads"
                    name={t("downloads")}
                    fill="#FF6B6B"
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </ErrorBoundary>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-gray-900 p-6 rounded-lg shadow-lg border border-gray-800">
            <h3 className="text-sm font-semibold mb-4 text-orange-400 flex items-center justify-center">
              <FontAwesomeIcon icon={faChartPie} className="mr-2" />
              {t("templateCategories")}
            </h3>
            <ResponsiveContainer width="100%" height={400}>
              <PieChart>
                <Pie
                  data={categoryData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={120}
                  label={{
                    position: "outside",
                    offset: 10,
                    fill: "#e5e7eb",
                  }}
                >
                  {categoryData.map((_, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={COLORS[index % COLORS.length]}
                    />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#1f2937",
                    borderColor: "#374151",
                    color: "#f9fafb",
                  }}
                />
                <Legend
                  layout="vertical"
                  align="right"
                  verticalAlign="middle"
                  wrapperStyle={{ color: "#e5e7eb" }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-gray-900 p-6 rounded-lg shadow-lg border border-gray-800">
            <h3 className="text-sm font-semibold mb-4 text-orange-400 flex items-center justify-center">
              <FontAwesomeIcon icon={faChartPie} className="mr-2" />
              {t("templateFormats")}
            </h3>
            <ResponsiveContainer width="100%" height={400}>
              <PieChart>
                <Pie
                  data={formatData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={120}
                  label={{
                    position: "outside",
                    offset: 10,
                    fill: "#e5e7eb",
                  }}
                >
                  {formatData.map((_, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={COLORS[(index + 2) % COLORS.length]}
                    />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#1f2937",
                    borderColor: "#374151",
                    color: "#f9fafb",
                  }}
                />
                <Legend
                  layout="vertical"
                  align="right"
                  verticalAlign="middle"
                  wrapperStyle={{ color: "#e5e7eb" }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    );
  };

  const currentItems = filteredSortedData.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  // Preview Modal Component
  const PreviewModal = ({ isOpen, onClose, title, description }) => {
    if (!isOpen) return null;

    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
        <div className="bg-gray-800 rounded-lg shadow-lg border border-gray-700 w-full max-w-4xl max-h-[90vh] flex flex-col">
          <div className="flex justify-between items-center border-b border-gray-700 p-4">
            <h3 className="text-xl font-semibold text-orange-400">{title}</h3>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-white transition-colors"
            >
              <FontAwesomeIcon icon={faTimes} size="lg" />
            </button>
          </div>
          <div className="p-6 overflow-y-auto flex-1">
            <div className="prose prose-invert max-w-none">
              {description || t("noDescriptionAvailable")}
            </div>
          </div>
          <div className="flex justify-end p-4 border-t border-gray-700">
            <button
              onClick={onClose}
              className="px-4 py-2 bg-orange-600 text-white rounded hover:bg-orange-700 transition-colors"
            >
              {t("close")}
            </button>
          </div>
        </div>
      </div>
    );
  };

  const openPreviewModal = (template) => {
    setSelectedPreview({
      title: template.title,
      description: template.description,
    });
    setIsPreviewModalOpen(true);
  };

  return (
    <ErrorBoundary>
      <div className="p-4 bg-gray-800 min-h-screen">
        <div className="max-w-7xl mx-auto">
          <div className="mb-6 p-6 bg-gray-900 rounded-lg shadow-lg border border-gray-700 text-center">
            <h1 className="text-orange-500 font-bold text-2xl mb-2">
              {t("Manage Templates")}
            </h1>
            <p className="text-gray-400 text-sm max-w-2xl mx-auto">
              {t("viewEditManageTemplates")}
            </p>
          </div>

          {message && (
            <div
              className={`text-center py-3 px-4 mb-6 rounded-lg shadow-md ${
                messageType === "success"
                  ? "bg-green-900 text-green-100"
                  : "bg-orange-900 text-orange-100"
              }`}
            >
              {message}
            </div>
          )}

          {/* Summary Cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <SummaryCard
              icon={faFileAlt}
              title="totalTemplates"
              value={summaryMetrics.total}
              bgColor="bg-gray-900"
              textColor="text-blue-400"
            />
            <SummaryCard
              icon={faFilePdf}
              title="premiumTemplates"
              value={summaryMetrics.premium}
              bgColor="bg-gray-900"
              textColor="text-purple-400"
            />
            <SummaryCard
              icon={faFileWord}
              title="freeTemplates"
              value={summaryMetrics.free}
              bgColor="bg-gray-900"
              textColor="text-green-400"
            />
            <SummaryCard
              icon={faDownload}
              title="totalDownloads"
              value={summaryMetrics.totalDownloads}
              bgColor="bg-gray-900"
              textColor="text-yellow-400"
            />
          </div>

          {/* Action Bar - Centered */}
          <div className="bg-gray-900 p-6 rounded-lg shadow-lg border border-gray-700 mb-6">
            <div className="flex flex-col items-center gap-4 mb-6">
              <div className="text-orange-400 flex items-center text-lg mb-2">
                <FontAwesomeIcon icon={faFileAlt} className="mr-2" />
                <span className="font-semibold">{t("filteredTemplates")}:</span>
                <span className="ml-2 px-3 py-1 bg-orange-600 text-white rounded-full">
                  {filteredSortedData.length}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 w-full max-w-3xl">
                <div className="relative col-span-1 sm:col-span-2">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <FontAwesomeIcon
                      icon={faSearch}
                      className="text-gray-400"
                    />
                  </div>
                  <input
                    type="text"
                    placeholder={t("searchTemplates")}
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10 pr-4 py-2 w-full text-gray-300 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-600"
                  />
                </div>

                <div className="relative">
                  <button
                    onClick={() => setFilterMenuVisible(!filterMenuVisible)}
                    className="py-2 bg-indigo-600 px-4 rounded-lg text-white flex items-center justify-center hover:bg-indigo-700 transition duration-200 w-full"
                  >
                    <FontAwesomeIcon icon={faFilter} className="mr-2" />
                    Filters
                  </button>
                  {filterMenuVisible && (
                    <div className="absolute right-0 mt-2 bg-gray-800 text-gray-200 shadow-lg rounded-lg p-4 z-10 border border-gray-700 w-64">
                      <h4 className="font-semibold mb-3 pb-2 border-b border-gray-700">
                        {t("advancedFilters")}
                      </h4>

                      <div className="mb-3">
                        <label className="block text-sm font-medium mb-1">
                          {t("category")}
                        </label>
                        <select
                          value={filters.category}
                          onChange={(e) =>
                            setFilters({ ...filters, category: e.target.value })
                          }
                          className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600"
                        >
                          <option value="">{t("allCategories")}</option>
                          <option value="employment-law">{t("employmentLaw")}</option>
                          <option value="property-law">{t("propertyLaw")}</option>
                          <option value="business-law">{t("businessLaw")}</option>
                          <option value="family-law">{t("familyLaw")}</option>
                          <option value="estate-law">{t("estateLaw")}</option>
                          <option value="general">{t("general")}</option>
                          <option value="consumer-law">{t("consumerLaw")}</option>
                        </select>
                      </div>

                      <div className="mb-3">
                        <label className="block text-sm font-medium mb-1">
                          {t("format")}
                        </label>
                        <select
                          value={filters.format}
                          onChange={(e) =>
                            setFilters({ ...filters, format: e.target.value })
                          }
                          className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600"
                        >
                          <option value="">{t("allFormats")}</option>
                          <option value="PDF">PDF</option>
                          <option value="DOCX">DOCX</option>
                        </select>
                      </div>

                      <div className="mb-3">
                        <label className="block text-sm font-medium mb-1">
                          {t("price")}
                        </label>
                        <select
                          value={filters.price}
                          onChange={(e) =>
                            setFilters({ ...filters, price: e.target.value })
                          }
                          className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600"
                        >
                          <option value="">{t("allPrices")}</option>
                          <option value="Free">{t("free")}</option>
                          <option value="Premium">{t("premium")}</option>
                        </select>
                      </div>

                      <div className="mb-3">
                        <label className="block text-sm font-medium mb-1">
                          {t("sortBy")}
                        </label>
                        <div className="flex gap-2">
                          <select
                            value={filters.sortField}
                            onChange={(e) =>
                              setFilters({
                                ...filters,
                                sortField: e.target.value,
                              })
                            }
                            className="flex-1 px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600"
                          >
                            <option value="downloads">{t("downloads")}</option>
                            <option value="title">{t("title")}</option>
                            <option value="rating">{t("rating")}</option>
                            <option value="created_at">{t("dateAdded")}</option>
                          </select>
                          <button
                            onClick={() =>
                              setFilters({
                                ...filters,
                                sortDirection:
                                  filters.sortDirection === "asc"
                                    ? "desc"
                                    : "asc",
                              })
                            }
                            className="px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg hover:bg-gray-600"
                            title={
                              filters.sortDirection === "asc"
                                ? t("ascending")
                                : t("descending")
                            }
                          >
                            <FontAwesomeIcon
                              icon={
                                filters.sortDirection === "asc"
                                  ? faSortAmountUp
                                  : faSortAmountDown
                              }
                            />
                          </button>
                        </div>
                      </div>

                      <div className="flex justify-between mt-4">
                        <button
                          onClick={() => {
                            setFilters({
                              category: "",
                              format: "",
                              price: "",
                              sortField: "downloads",
                              sortDirection: "desc",
                            });
                            setFilterMenuVisible(false);
                          }}
                          className="px-3 py-1 bg-gray-700 text-gray-300 rounded hover:bg-gray-600 text-sm"
                        >
                          {t("reset")}
                        </button>
                        <button
                          onClick={() => setFilterMenuVisible(false)}
                          className="px-3 py-1 bg-indigo-600 text-white rounded hover:bg-indigo-700 text-sm"
                        >
                          {t("apply")}
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                <div className="relative">
                  <button
                    onClick={() => setDownloadMenuVisible(!downloadMenuVisible)}
                    className="py-2 bg-orange-600 px-4 rounded-lg text-white flex items-center justify-center hover:bg-orange-700 transition duration-200 w-full"
                  >
                    <FontAwesomeIcon icon={faDownload} className="mr-2" />
                    Export
                  </button>
                  {downloadMenuVisible && (
                    <div className="absolute right-0 mt-2 bg-gray-800 text-gray-200 shadow-lg rounded-lg p-2 z-10 border border-gray-700 w-32">
                      {Object.keys(handleExport).map((format) => (
                        <button
                          key={format}
                          onClick={() => {
                            handleExport[format]();
                            setDownloadMenuVisible(false);
                          }}
                          className="block w-full px-4 py-2 text-left hover:bg-gray-700 rounded transition"
                        >
                          {format}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              <button
                onClick={() => setIsAddModalOpen(true)}
                className="py-2 bg-blue-600 px-6 rounded-lg text-white flex items-center justify-center hover:bg-blue-700 transition duration-200"
              >
                <FontAwesomeIcon icon={faPlus} className="mr-2" />
                {t("addTemplate")}
              </button>
            </div>

            {/* Active Filters Display */}
            {(filters.category || filters.format || filters.price) && (
              <div className="flex flex-wrap justify-center gap-2 mb-4 bg-gray-800 p-3 rounded-lg border border-gray-700">
                <span className="text-gray-400 text-sm">
                  {t("activeFilters")}:
                </span>
                {filters.category && (
                  <span className="px-2 py-1 bg-indigo-900 text-indigo-200 text-xs rounded-full flex items-center">
                    {t("category")}: {t(filters.category)}
                    <button
                      className="ml-1 text-indigo-300 hover:text-indigo-100"
                      onClick={() => setFilters({ ...filters, category: "" })}
                    >
                      ×
                    </button>
                  </span>
                )}
                {filters.format && (
                  <span className="px-2 py-1 bg-indigo-900 text-indigo-200 text-xs rounded-full flex items-center">
                    {t("format")}: {filters.format}
                    <button
                      className="ml-1 text-indigo-300 hover:text-indigo-100"
                      onClick={() => setFilters({ ...filters, format: "" })}
                    >
                      ×
                    </button>
                  </span>
                )}
                {filters.price && (
                  <span className="px-2 py-1 bg-indigo-900 text-indigo-200 text-xs rounded-full flex items-center">
                    {t("price")}: {filters.price}
                    <button
                      className="ml-1 text-indigo-300 hover:text-indigo-100"
                      onClick={() => setFilters({ ...filters, price: "" })}
                    >
                      ×
                    </button>
                  </span>
                )}
                <button
                  className="px-2 py-1 text-xs text-gray-300 hover:text-gray-100 underline"
                  onClick={() =>
                    setFilters({
                      category: "",
                      format: "",
                      price: "",
                      sortField: "downloads",
                      sortDirection: "desc",
                    })
                  }
                >
                  {t("clearAll")}
                </button>
              </div>
            )}

            <div className="overflow-x-auto rounded-lg shadow-md border border-gray-700">
              <table id="template-table" className="w-full text-sm text-left">
                <thead className="text-xs uppercase bg-orange-800 text-white">
                  <tr>
                    <th className="px-6 py-3 rounded-tl-lg">#</th>
                    <th className="px-6 py-3">
                      <div className="flex items-center">
                        <FontAwesomeIcon icon={faFileAlt} className="mr-2" />
                        {t("title")}
                      </div>
                    </th>
                    <th className="px-6 py-3">
                      <div className="flex items-center">
                        <FontAwesomeIcon icon={faInfoCircle} className="mr-2" />
                        {t("description")}
                      </div>
                    </th>
                    <th className="px-6 py-3">
                      <div className="flex items-center">
                        <FontAwesomeIcon icon={faLayerGroup} className="mr-2" />
                        {t("category")}
                      </div>
                    </th>
                    <th className="px-6 py-3">
                      <div className="flex items-center">
                        <FontAwesomeIcon icon={faFileAlt} className="mr-2" />
                        {t("format")}
                      </div>
                    </th>
                    <th className="px-6 py-3">
                      <div className="flex items-center">
                        <FontAwesomeIcon icon={faDownload} className="mr-2" />
                        {t("downloads")}
                      </div>
                    </th>
                    <th className="px-6 py-3">
                      <div className="flex items-center">
                        <FontAwesomeIcon icon={faStar} className="mr-2" />
                        {t("rating")}
                      </div>
                    </th>
                    <th className="px-6 py-3">
                      <div className="flex items-center">
                        <FontAwesomeIcon icon={faDollarSign} className="mr-2" />
                        {t("price")}
                      </div>
                    </th>
                    <th className="px-6 py-3 rounded-tr-lg">{t("actions")}</th>
                  </tr>
                </thead>
                <tbody>
                  {currentItems.length === 0 ? (
                    <tr>
                      <td
                        colSpan="9"
                        className="text-center py-8 text-gray-400 bg-gray-800"
                      >
                        <div className="flex flex-col items-center">
                          <FontAwesomeIcon
                            icon={faFileAlt}
                            className="text-4xl mb-3 text-gray-600"
                          />
                          <p>{t("noTemplatesFound")}</p>
                          {(filters.category || filters.format || filters.price || searchQuery) && (
                            <button
                              onClick={() => {
                                setFilters({
                                  category: "",
                                  format: "",
                                  price: "",
                                  sortField: "downloads",
                                  sortDirection: "desc",
                                });
                                setSearchQuery("");
                              }}
                              className="mt-2 text-indigo-400 hover:underline"
                            >
                              {t("clearAllFilters")}
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ) : (
                    currentItems.map((template, index) => (
                      <tr
                        key={template.id}
                        className="bg-gray-800 border-b border-gray-700 hover:bg-gray-700 transition duration-200"
                      >
                        <td className="px-6 py-4 text-gray-300">
                          {(currentPage - 1) * itemsPerPage + index + 1}
                        </td>
                        <td className="px-6 py-4 text-gray-300 font-medium">
                          {template.title}
                        </td>
                        <td className="px-6 py-4 text-gray-300">
                          <div className="flex items-center">
                            {template.description ? (
                              <>
                                <span>
                                  {template.description.substring(0, 20)}
                                  {template.description.length > 20 ? "..." : ""}
                                </span>
                                <button
                                  onClick={() => openPreviewModal(template)}
                                  className="ml-2 text-blue-400 hover:text-blue-300"
                                  title={t("viewDescription")}
                                >
                                  <FontAwesomeIcon icon={faEye} size="xs" />
                                </button>
                              </>
                            ) : (
                              <span className="text-gray-500 italic">
                                {t("noDescription")}
                              </span>
                            )}
                          </div>
                        </td>
                        <td className="px-6 py-4 text-gray-300">
                          {template.category_display || template.category}
                        </td>
                        <td className="px-6 py-4">
                          <span className={`${getFormatColor(template.format)}`}>
                            <FontAwesomeIcon
                              icon={getFormatIcon(template.format)}
                              className="mr-1"
                            />
                            {template.format}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-gray-300">
                          {template.downloads}
                        </td>
                        <td className="px-6 py-4 text-gray-300">
                          {template.rating}
                        </td>
                        <td className="px-6 py-4">
                          <span
                            className={`px-2 py-1 rounded-full text-xs font-medium ${getPriceBadgeClass(
                              template.price
                            )}`}
                          >
                            {template.price}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex space-x-2">
                            <button
                              onClick={() => handleDownloadTemplate(template.id)}
                              className="px-2 py-1 bg-green-600 text-white rounded hover:bg-green-700 transition-colors"
                              title={t("download")}
                            >
                              <FontAwesomeIcon icon={faDownload} />
                            </button>

                            <button
                              onClick={() => openEditModal(template)}
                              className="px-2 py-1 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors"
                              title={t("edit")}
                            >
                              <FontAwesomeIcon icon={faEdit} />
                            </button>

                            <button
                              onClick={() => confirmDelete(template.id)}
                              className="px-2 py-1 bg-red-600 text-white rounded hover:bg-red-700 transition-colors"
                              title={t("delete")}
                            >
                              <FontAwesomeIcon icon={faTrash} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>

              {/* Pagination */}
              {filteredSortedData.length > 0 && (
                <div className="flex flex-col sm:flex-row items-center justify-between mt-4 bg-gray-900 p-4 rounded-lg border border-gray-700">
                  <div className="mb-2 sm:mb-0">
                    <span className="text-sm text-gray-400">
                      {t("showing")}{" "}
                      <span className="font-medium text-white">
                        {(currentPage - 1) * itemsPerPage + 1}
                      </span>{" "}
                      {t("to")}{" "}
                      <span className="font-medium text-white">
                        {Math.min(
                          currentPage * itemsPerPage,
                          filteredSortedData.length
                        )}
                      </span>{" "}
                      {t("of")}{" "}
                      <span className="font-medium text-white">
                        {filteredSortedData.length}
                      </span>{" "}
                      {t("results")}
                    </span>
                  </div>

                  <div className="flex items-center space-x-2">
                    <div className="flex items-center">
                      <label
                        htmlFor="itemsPerPage"
                        className="mr-2 text-sm text-gray-400"
                      >
                        {t("itemsPerPage")}:
                      </label>
                      <select
                        id="itemsPerPage"
                        value={itemsPerPage}
                        onChange={(e) => {
                          setItemsPerPage(Number(e.target.value));
                          setCurrentPage(1);
                        }}
                        className="bg-gray-700 border border-gray-600 text-white text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block px-2.5 py-1"
                      >
                        {[5, 10, 20, 50].map((size) => (
                          <option key={size} value={size}>
                            {size}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="flex space-x-1">
                      <button
                        onClick={() => setCurrentPage(1)}
                        disabled={currentPage === 1}
                        className="px-3 py-1 bg-gray-700 text-white rounded-md disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-600"
                      >
                        {"<<"}
                      </button>
                      <button
                        onClick={() =>
                          setCurrentPage((prev) => Math.max(prev - 1, 1))
                        }
                        disabled={currentPage === 1}
                        className="px-3 py-1 bg-gray-700 text-white rounded-md disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-600"
                      >
                        {"<"}
                      </button>

                      {Array.from(
                        {
                          length: Math.ceil(
                            filteredSortedData.length / itemsPerPage
                          ),
                        },
                        (_, i) => i + 1
                      )
                        .slice(
                          Math.max(0, currentPage - 3),
                          Math.min(
                            Math.ceil(filteredSortedData.length / itemsPerPage),
                            currentPage + 2
                          )
                        )
                        .map((page) => (
                          <button
                            key={page}
                            onClick={() => setCurrentPage(page)}
                            className={`px-3 py-1 rounded-md ${
                              currentPage === page
                                ? "bg-orange-600 text-white"
                                : "bg-gray-700 text-white hover:bg-gray-600"
                            }`}
                          >
                            {page}
                          </button>
                        ))}

                      <button
                        onClick={() =>
                          setCurrentPage((prev) =>
                            Math.min(
                              prev + 1,
                              Math.ceil(
                                filteredSortedData.length / itemsPerPage
                              )
                            )
                          )
                        }
                        disabled={
                          currentPage ===
                          Math.ceil(filteredSortedData.length / itemsPerPage)
                        }
                        className="px-3 py-1 bg-gray-700 text-white rounded-md disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-600"
                      >
                        {">"}
                      </button>
                      <button
                        onClick={() =>
                          setCurrentPage(
                            Math.ceil(filteredSortedData.length / itemsPerPage)
                          )
                        }
                        disabled={
                          currentPage ===
                          Math.ceil(filteredSortedData.length / itemsPerPage)
                        }
                        className="px-3 py-1 bg-gray-700 text-white rounded-md disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-600"
                      >
                        {">>"}
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* Charts Section */}
              <div className="mt-8">
                <h2 className="text-xl font-semibold mb-4 text-orange-400 flex items-center">
                  <FontAwesomeIcon icon={faChartPie} className="mr-2" />
                  {t("templateAnalytics")}
                </h2>
                {renderCharts()}
              </div>

              {/* Modals */}
              <AddTemplateModal
                isOpen={isAddModalOpen}
                onClose={() => setIsAddModalOpen(false)}
                onSuccess={handleAddSuccess}
                token={token}
              />

              <EditTemplateModal
                isOpen={isEditModalOpen}
                onClose={() => setIsEditModalOpen(false)}
                template={selectedTemplate}
                onSuccess={handleEditSuccess}
                token={token}
              />

              <ConfirmationModal
                isOpen={isDeleteModalOpen}
                onClose={() => setIsDeleteModalOpen(false)}
                onConfirm={handleDelete}
                title={t("confirmDelete")}
                message={t("areYouSureDeleteTemplate")}
              />

              <PreviewModal
                isOpen={isPreviewModalOpen}
                onClose={() => setIsPreviewModalOpen(false)}
                title={selectedPreview.title}
                description={selectedPreview.description}
              />
            </div>
          </div>
        </div>
      </div>
    </ErrorBoundary>
  );
}

export default Manage_Templates;