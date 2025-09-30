// src/api.js
import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:8080/api', // adjust if your Spring Boot backend runs on a different port
});

export default API;
