import axios from 'axios';

const axiosInstance = axios.create({

  baseURL: 'http://localhost:5555/api/',// Change this to your API base URL

//   baseURL: 'http://3.110.85.4:5555/api',// Change this to your API base URL

  withCredentials: true, // Include credentials in requests 
  //process.env.REACT_APP_BASE_URL ||
});

// Attach the stored JWT to every request
axiosInstance.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// On an expired/invalid session, clear storage and send the user back to login
axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      localStorage.clear();
      if (window.location.pathname !== "/") {
        window.location.href = "/";
      }
    }
    return Promise.reject(error);
  }
);

export default axiosInstance;
