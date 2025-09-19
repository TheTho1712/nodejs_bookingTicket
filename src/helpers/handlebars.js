const moment = require('moment');

module.exports = {
  formatDate: function (date) {
        if (!date) return '';
        const d = new Date(date);
        const year = d.getFullYear();
        const month = String(d.getMonth() + 1).padStart(2, '0');
        const day = String(d.getDate()).padStart(2, '0');
        return `${year}-${month}-${day}`;
    },
  
  breakLine: function (text) {
    return text.replace(/\n/g, '<br>');
  },

  eq: function (a, b) {
    return a === b;
  },

  ifEquals: function (arg1, arg2, options) {
      return arg1 == arg2 ? options.fn(this) : options.inverse(this);
  },

  includes: function (array, item) {
    return Array.isArray(array) && array.includes(item);
  },

  formatTime: function (time) {
    if (!time) return '';
    const date = new Date(time);
    return date.toLocaleTimeString('vi-VN', {
        hour: '2-digit',
        minute: '2-digit'
    });
  },
  
  formatCurrency: function (amount) {
    return new Intl.NumberFormat('vi-VN', { 
        style: 'currency', 
        currency: 'VND',
        minimumFractionDigits: 0
    }).format(amount);
  },
  
  multiply: function (a, b) {
    return a * b;
  },
  
  subtract: function (a, b) {
    return a - b;
  }
};