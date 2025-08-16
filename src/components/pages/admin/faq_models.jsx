/* eslint-disable react/prop-types */
// FAQModals.js
import React, { useState } from 'react';
import axios from 'axios';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faTimes } from '@fortawesome/free-solid-svg-icons';
import { useTranslation } from 'react-i18next';

export const AddFAQModal = ({ isOpen, onClose, onSuccess, token }) => {
  const { t } = useTranslation();
  const [formData, setFormData] = useState({
    question: '',
    answer: '',
    category: 'getting-started',
    popular: false,
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');

    try {
      const response = await axios.post(
        'http://127.0.0.1:8000/faq/create/',
        formData,
        {
          headers: { Authorization: `Bearer ${token}` },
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
      <div className="bg-gray-800 rounded-lg shadow-lg border border-gray-700 w-full max-w-md">
        <div className="flex justify-between items-center border-b border-gray-700 p-4">
          <h3 className="text-xl font-semibold text-orange-400">{t('addFAQ')}</h3>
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
          
          <div className="mb-4">
            <label className="block text-gray-300 text-sm mb-2" htmlFor="question">
              {t('question')}
            </label>
            <input
              type="text"
              id="question"
              name="question"
              value={formData.question}
              onChange={handleChange}
              className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-600"
              required
            />
          </div>
          
          <div className="mb-4">
            <label className="block text-gray-300 text-sm mb-2" htmlFor="answer">
              {t('answer')}
            </label>
            <textarea
              id="answer"
              name="answer"
              value={formData.answer}
              onChange={handleChange}
              rows="5"
              className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-600"
              required
            />
          </div>
          
          <div className="mb-4">
            <label className="block text-gray-300 text-sm mb-2" htmlFor="category">
              {t('category')}
            </label>
            <select
              id="category"
              name="category"
              value={formData.category}
              onChange={handleChange}
              className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-600"
            >
              <option value="getting-started">{t('gettingStarted')}</option>
              <option value="legal-services">{t('legalServices')}</option>
              <option value="billing">{t('billingPayments')}</option>
              <option value="lawyers">{t('findingLawyers')}</option>
              <option value="technical">{t('technicalSupport')}</option>
            </select>
          </div>
          
          <div className="mb-4 flex items-center">
            <input
              type="checkbox"
              id="popular"
              name="popular"
              checked={formData.popular}
              onChange={handleChange}
              className="mr-2 h-5 w-5 text-orange-600 rounded focus:ring-orange-600"
            />
            <label htmlFor="popular" className="text-gray-300 text-sm">
              {t('markAsPopular')}
            </label>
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

export const EditFAQModal = ({ isOpen, onClose, faq, onSuccess, token }) => {
  const { t } = useTranslation();
  const [formData, setFormData] = useState(faq || {
    question: '',
    answer: '',
    category: 'getting-started',
    popular: false,
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  React.useEffect(() => {
    if (faq) {
      setFormData(faq);
    }
  }, [faq]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');

    try {
      const response = await axios.put(
        `http://127.0.0.1:8000/faq/${faq.id}/update/`,
        formData,
        {
          headers: { Authorization: `Bearer ${token}` },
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
      <div className="bg-gray-800 rounded-lg shadow-lg border border-gray-700 w-full max-w-md">
        <div className="flex justify-between items-center border-b border-gray-700 p-4">
          <h3 className="text-xl font-semibold text-orange-400">{t('editFAQ')}</h3>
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
          
          <div className="mb-4">
            <label className="block text-gray-300 text-sm mb-2" htmlFor="question">
              {t('question')}
            </label>
            <input
              type="text"
              id="question"
              name="question"
              value={formData.question}
              onChange={handleChange}
              className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-600"
              required
            />
          </div>
          
          <div className="mb-4">
            <label className="block text-gray-300 text-sm mb-2" htmlFor="answer">
              {t('answer')}
            </label>
            <textarea
              id="answer"
              name="answer"
              value={formData.answer}
              onChange={handleChange}
              rows="5"
              className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-600"
              required
            />
          </div>
          
          <div className="mb-4">
            <label className="block text-gray-300 text-sm mb-2" htmlFor="category">
              {t('category')}
            </label>
            <select
              id="category"
              name="category"
              value={formData.category}
              onChange={handleChange}
              className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-600"
            >
              <option value="getting-started">{t('gettingStarted')}</option>
              <option value="legal-services">{t('legalServices')}</option>
              <option value="billing">{t('billingPayments')}</option>
              <option value="lawyers">{t('findingLawyers')}</option>
              <option value="technical">{t('technicalSupport')}</option>
            </select>
          </div>
          
          <div className="mb-4 flex items-center">
            <input
              type="checkbox"
              id="popular"
              name="popular"
              checked={formData.popular}
              onChange={handleChange}
              className="mr-2 h-5 w-5 text-orange-600 rounded focus:ring-orange-600"
            />
            <label htmlFor="popular" className="text-gray-300 text-sm">
              {t('markAsPopular')}
            </label>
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