import axios from "axios";

const configuredUrl = process.env.REACT_APP_SERVER_URL || "http://localhost:5000";
const serverOrigin = configuredUrl.trim().replace(/\/+$/, "").replace(/\/api$/i, "");

const api = axios.create({
  baseURL: `${serverOrigin}/api`,
  headers: { "Content-Type": "application/json" },
  timeout: 20000,
});

export default api;



// import axios from "axios";

// // Set REACT_APP_API_URL to your Render backend origin, for example:
// // https://your-backend.onrender.com
// const configuredUrl = process.env.REACT_APP_API_URL || "http://localhost:5000";
// const normalizedUrl = configuredUrl.trim().replace(/\/+$/, "");
// const apiBaseURL = normalizedUrl.endsWith("/api")
//   ? normalizedUrl
//   : `${normalizedUrl}/api`;

// const api = axios.create({
//   baseURL: apiBaseURL,
//   timeout: 20000,
//   headers: { "Content-Type": "application/json" },
// });

// api.interceptors.response.use(
//   (response) => response,
//   (error) => {
//     if (error.response) {
//       // Keep the server's useful validation/404 message for the UI.
//       error.userMessage =
//         error.response.data?.message ||
//         error.response.data?.msg ||
//         `Request failed (${error.response.status}).`;
//     } else if (error.request) {
//       error.userMessage =
//         "The API could not be reached. Check the backend URL and Render service status.";
//     } else {
//       error.userMessage = error.message || "An unexpected request error occurred.";
//     }
//     return Promise.reject(error);
//   }
// );

// export default api;
