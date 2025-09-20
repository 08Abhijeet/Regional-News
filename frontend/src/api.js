import axios from 'axios';

const API_URL = 'http://localhost:5000';

export const translateText = async (text) => {
  const res = await axios.post(`${API_URL}/translate`, { text });
  return res.data.translated;
};

export const summarizeText = async (text) => {
  const res = await axios.post(`${API_URL}/summarize`, { text });
  return res.data.summary;
};

export const uploadArticles = async (formData) => {
  const res = await axios.post(`${API_URL}/upload-articles`, formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
  return res.data;
};