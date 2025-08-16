/* eslint-disable react/prop-types */
import React, { useState } from 'react';
import axios from 'axios';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faTimes} from '@fortawesome/free-solid-svg-icons';
import { useTranslation } from 'react-i18next';

export const AddTemplateModal = ({ isOpen, onClose, onSuccess, token }) => {
  const { t } = useTranslation();
  const [formData, setFormData] = useState({
    title: '',
    category: 'employment-law',
    format: 'PDF',
    description: '',
    rating: 0.0,
    author: '',
    preview: true,
    price: 'Free',
    template_file: null,
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value, type, checked, files } = e.target;
    if (type === 'file') {
      setFormData({
        ...formData,
        [name]: files[0],
      });
    } else if (type === 'checkbox') {
      setFormData({
        ...formData,
        [name]: checked,
      });
    } else {
      setFormData({
        ...formData,
        [name]: value,
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');

    try {
      const formDataToSend = new FormData();
      for (const key in formData) {
        if (formData[key] !== null) {
          formDataToSend.append(key, formData[key]);
        }
      }

      const response = await axios.post(
        'http://127.0.0.1:8000/templates/create/',
        formDataToSend,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'multipart/form-data',
          },
        }
      );
      onSuccess(response.data);
      onClose();
    } catch (err) {
      console.log("Error: ", err);
      setError(err.response?.data?.errors?.title || t('errorOccurred'));
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
      <div className="bg-gray-800 rounded-lg shadow-lg border border-gray-700 w-full max-w-2xl">
        <div className="flex justify-between items-center border-b border-gray-700 p-4">
          <h3 className="text-xl font-semibold text-orange-400">{t('addTemplate')}</h3>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white transition-colors"
          >
            <FontAwesomeIcon icon={faTimes} size="lg" />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="p-6">
          {error && (
            <div className="mb-4 p-3 bg-red-900 text-red-100 rounded-lg">
              {error}
            </div>
          )}
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="mb-4">
              <label className="block text-gray-300 text-sm mb-2" htmlFor="title">
                {t('title')} *
              </label>
              <input
                type="text"
                id="title"
                name="title"
                value={formData.title}
                onChange={handleChange}
                className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-600"
                required
              />
            </div>
            
            <div className="mb-4">
              <label className="block text-gray-300 text-sm mb-2" htmlFor="category">
                {t('category')} *
              </label>
              <select
                id="category"
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-600"
                required
              >
                <option value="employment-law">{t('employmentLaw')}</option>
                <option value="property-law">{t('propertyLaw')}</option>
                <option value="business-law">{t('businessLaw')}</option>
                <option value="family-law">{t('familyLaw')}</option>
                <option value="estate-law">{t('estateLaw')}</option>
                <option value="general">{t('general')}</option>
                <option value="consumer-law">{t('consumerLaw')}</option>
              </select>
            </div>
            
            <div className="mb-4">
              <label className="block text-gray-300 text-sm mb-2" htmlFor="format">
                {t('format')} *
              </label>
              <select
                id="format"
                name="format"
                value={formData.format}
                onChange={handleChange}
                className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-600"
                required
              >
                <option value="PDF">PDF</option>
                <option value="DOCX">DOCX</option>
              </select>
            </div>
            
            <div className="mb-4">
              <label className="block text-gray-300 text-sm mb-2" htmlFor="price">
                {t('price')} *
              </label>
              <select
                id="price"
                name="price"
                value={formData.price}
                onChange={handleChange}
                className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-600"
                required
              >
                <option value="Free">{t('free')}</option>
                <option value="Premium">{t('premium')}</option>
              </select>
            </div>
          </div>
          
          <div className="mb-4">
            <label className="block text-gray-300 text-sm mb-2" htmlFor="description">
              {t('description')} *
            </label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows="4"
              className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-600"
              required
            />
          </div>
          
          <div className="mb-4">
            <label className="block text-gray-300 text-sm mb-2" htmlFor="author">
              {t('author')} *
            </label>
            <input
              type="text"
              id="author"
              name="author"
              value={formData.author}
              onChange={handleChange}
              className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-600"
              required
            />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="mb-4 flex items-center">
              <input
                type="checkbox"
                id="preview"
                name="preview"
                checked={formData.preview}
                onChange={handleChange}
                className="mr-2 h-5 w-5 text-orange-600 rounded focus:ring-orange-600"
              />
              <label htmlFor="preview" className="text-gray-300 text-sm">
                {t('enablePreview')}
              </label>
            </div>
            
            <div className="mb-4">
              <label className="block text-gray-300 text-sm mb-2" htmlFor="rating">
                {t('rating')} (0-5)
              </label>
              <input
                type="number"
                id="rating"
                name="rating"
                min="0"
                max="5"
                step="0.1"
                value={formData.rating}
                onChange={handleChange}
                className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-600"
              />
            </div>
          </div>
          
          <div className="mb-4">
            <label className="block text-gray-300 text-sm mb-2" htmlFor="template_file">
              {t('templateFile')} *
            </label>
            <input
              type="file"
              id="template_file"
              name="template_file"
              onChange={handleChange}
              className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-600"
              required
            />
          </div>
          
          <div className="flex justify-end space-x-3 mt-6">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-gray-700 text-white rounded hover:bg-gray-600 transition-colors"
            >
              {t('cancel')}
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-4 py-2 bg-orange-600 text-white rounded hover:bg-orange-700 transition-colors disabled:opacity-50"
            >
              {isSubmitting ? t('saving') + '...' : t('save')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export const EditTemplateModal = ({ isOpen, onClose, template, onSuccess, token }) => {
  const { t } = useTranslation();
  const [formData, setFormData] = useState(template || {
    title: '',
    category: 'employment-law',
    format: 'PDF',
    description: '',
    rating: 0.0,
    author: '',
    preview: true,
    price: 'Free',
    template_file: null,
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  React.useEffect(() => {
    if (template) {
      setFormData(template);
    }
  }, [template]);

  const handleChange = (e) => {
    const { name, value, type, checked, files } = e.target;
    if (type === 'file') {
      setFormData({
        ...formData,
        [name]: files[0],
      });
    } else if (type === 'checkbox') {
      setFormData({
        ...formData,
        [name]: checked,
      });
    } else {
      setFormData({
        ...formData,
        [name]: value,
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');

    try {
      const formDataToSend = new FormData();
      for (const key in formData) {
        if (formData[key] !== null) {
          formDataToSend.append(key, formData[key]);
        }
      }

      const response = await axios.put(
        `http://127.0.0.1:8000/templates/${template.id}/update/`,
        formDataToSend,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'multipart/form-data',
          },
        }
      );
      onSuccess(response.data);
      onClose();
    } catch (err) {
      setError(err.response?.data.message || t('errorOccurred'));
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
      <div className="bg-gray-800 rounded-lg shadow-lg border border-gray-700 w-full max-w-2xl">
        <div className="flex justify-between items-center border-b border-gray-700 p-4">
          <h3 className="text-xl font-semibold text-orange-400">{t('editTemplate')}</h3>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white transition-colors"
          >
            <FontAwesomeIcon icon={faTimes} size="lg" />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="p-6">
          {error && (
            <div className="mb-4 p-3 bg-red-900 text-red-100 rounded-lg">
              {error}
            </div>
          )}
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="mb-4">
              <label className="block text-gray-300 text-sm mb-2" htmlFor="title">
                {t('title')} *
              </label>
              <input
                type="text"
                id="title"
                name="title"
                value={formData.title}
                onChange={handleChange}
                className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-600"
                required
              />
            </div>
            
            <div className="mb-4">
              <label className="block text-gray-300 text-sm mb-2" htmlFor="category">
                {t('category')} *
              </label>
              <select
                id="category"
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-600"
                required
              >
                <option value="employment-law">{t('employmentLaw')}</option>
                <option value="property-law">{t('propertyLaw')}</option>
                <option value="business-law">{t('businessLaw')}</option>
                <option value="family-law">{t('familyLaw')}</option>
                <option value="estate-law">{t('estateLaw')}</option>
                <option value="general">{t('general')}</option>
                <option value="consumer-law">{t('consumerLaw')}</option>
              </select>
            </div>
            
            <div className="mb-4">
              <label className="block text-gray-300 text-sm mb-2" htmlFor="format">
                {t('format')} *
              </label>
              <select
                id="format"
                name="format"
                value={formData.format}
                onChange={handleChange}
                className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-600"
                required
              >
                <option value="PDF">PDF</option>
                <option value="DOCX">DOCX</option>
              </select>
            </div>
            
            <div className="mb-4">
              <label className="block text-gray-300 text-sm mb-2" htmlFor="price">
                {t('price')} *
              </label>
              <select
                id="price"
                name="price"
                value={formData.price}
                onChange={handleChange}
                className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-600"
                required
              >
                <option value="Free">{t('free')}</option>
                <option value="Premium">{t('premium')}</option>
              </select>
            </div>
          </div>
          
          <div className="mb-4">
            <label className="block text-gray-300 text-sm mb-2" htmlFor="description">
              {t('description')} *
            </label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows="4"
              className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-600"
              required
            />
          </div>
          
          <div className="mb-4">
            <label className="block text-gray-300 text-sm mb-2" htmlFor="author">
              {t('author')} *
            </label>
            <input
              type="text"
              id="author"
              name="author"
              value={formData.author}
              onChange={handleChange}
              className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-600"
              required
            />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="mb-4 flex items-center">
              <input
                type="checkbox"
                id="preview"
                name="preview"
                checked={formData.preview}
                onChange={handleChange}
                className="mr-2 h-5 w-5 text-orange-600 rounded focus:ring-orange-600"
              />
              <label htmlFor="preview" className="text-gray-300 text-sm">
                {t('enablePreview')}
              </label>
            </div>
            
            <div className="mb-4">
              <label className="block text-gray-300 text-sm mb-2" htmlFor="rating">
                {t('rating')} (0-5)
              </label>
              <input
                type="number"
                id="rating"
                name="rating"
                min="0"
                max="5"
                step="0.1"
                value={formData.rating}
                onChange={handleChange}
                className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-600"
              />
            </div>
          </div>
          
          <div className="mb-4">
            <label className="block text-gray-300 text-sm mb-2" htmlFor="template_file">
              {t('templateFile')} (Leave empty to keep current file)
            </label>
            <input
              type="file"
              id="template_file"
              name="template_file"
              onChange={handleChange}
              className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-600"
            />
            {template && template.template_file_url && (
              <div className="mt-2 text-sm text-gray-400">
                Current file: <a href={template.template_file_url} target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:underline">
                  {template.template_file_url.split('/').pop()}
                </a>
              </div>
            )}
          </div>
          
          <div className="flex justify-end space-x-3 mt-6">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-gray-700 text-white rounded hover:bg-gray-600 transition-colors"
            >
              {t('cancel')}
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-4 py-2 bg-orange-600 text-white rounded hover:bg-orange-700 transition-colors disabled:opacity-50"
            >
              {isSubmitting ? t('updating') + '...' : t('update')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export const ConfirmationModal = ({ isOpen, onClose, onConfirm, title, message }) => {
  const { t } = useTranslation();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
      <div className="bg-gray-800 rounded-lg shadow-lg border border-gray-700 w-full max-w-md">
        <div className="flex justify-between items-center border-b border-gray-700 p-4">
          <h3 className="text-xl font-semibold text-orange-400">{title}</h3>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white transition-colors"
          >
            <FontAwesomeIcon icon={faTimes} size="lg" />
          </button>
        </div>
        <div className="p-6">
          <p className="text-gray-300 mb-6">{message}</p>
          <div className="flex justify-end space-x-3">
            <button
              onClick={onClose}
              className="px-4 py-2 bg-gray-700 text-white rounded hover:bg-gray-600 transition-colors"
            >
              {t('cancel')}
            </button>
            <button
              onClick={() => {
                onConfirm();
                onClose();
              }}
              className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition-colors"
            >
              {t('confirm')}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};