import axios from 'axios';

const API_URL = 'http://192.168.14.120:5000/api';

export const getDashboardData = async (token) => {
  try {
    const res = await axios.get(`${API_URL}/dashboard`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    return res.data;
  } catch (err) {
    throw err.response?.data || { message: err.message };
  }
};

export const getExpenses = async (token) => {
  try {
    const res = await axios.get(`${API_URL}/expenses`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    return res.data;
  } catch (err) {
    throw err.response?.data || { message: err.message };
  }
};

export const addExpense = async (expense, token) => {
  try {
    const res = await axios.post(`${API_URL}/expenses`, expense, {
      headers: { Authorization: `Bearer ${token}` }
    });
    return res.data;
  } catch (err) {
    throw err.response?.data || { message: err.message };
  }
};

export const getCategories = async (token) => {
  try {
    const res = await axios.get(`${API_URL}/categories`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    return res.data;
  } catch (err) {
    throw err.response?.data || { message: err.message };
  }
};
