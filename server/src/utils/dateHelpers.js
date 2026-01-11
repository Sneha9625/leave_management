/**
 * Calculate the number of days between two dates
 * @param {Date} startDate 
 * @param {Date} endDate 
 * @returns {number} Number of days (inclusive)
 */
const calculateDuration = (startDate, endDate) => {
  const start = new Date(startDate);
  const end = new Date(endDate);
  const diffTime = Math.abs(end - start);
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
};

/**
 * Format date to YYYY-MM-DD
 * @param {Date} date 
 * @returns {string}
 */
const formatDate = (date) => {
  return new Date(date).toISOString().split('T')[0];
};

/**
 * Check if a date is in the past
 * @param {Date} date 
 * @returns {boolean}
 */
const isPastDate = (date) => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return new Date(date) < today;
};

/**
 * Check if a date range is valid
 * @param {Date} startDate 
 * @param {Date} endDate 
 * @returns {boolean}
 */
const isValidDateRange = (startDate, endDate) => {
  return new Date(startDate) <= new Date(endDate);
};

module.exports = {
  calculateDuration,
  formatDate,
  isPastDate,
  isValidDateRange
};
