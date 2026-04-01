import axios from "axios";

const API = axios.create({
  baseURL: "https://contact-backend-5x30.onrender.com"
});

// ✅ FIXED (NO EXTRA /)
export const getContacts = (userEmail) =>
  API.get(`/contacts?userEmail=${userEmail}`);

// ✅ Get by ID
export const getContactById = (id) =>
  API.get(`/contacts/${id}`);

// ✅ Add
export const addContact = (contact) =>
  API.post(`/contacts`, contact);

// ✅ Update
export const updateContact = (id, contact) =>
  API.put(`/contacts/${id}`, contact);

// ✅ Delete
export const deleteContact = (id) =>
  API.delete(`/contacts/${id}`);

export const loginUser = (data) =>
  axios.post("https://contact-backend-5x30.onrender.com/auth/login", data);

export const registerUser = (data) =>
  axios.post("https://contact-backend-5x30.onrender.com/auth/register", data);

// ✅ Search
export const searchContacts = (name, userEmail) =>
  API.get(`/contacts/search?name=${name}&userEmail=${userEmail}`);

// ✅ Upload
export const uploadImage = (file) => {
  const formData = new FormData();
  formData.append("file", file);

  return axios.post("https://contact-backend-5x30.onrender.com/upload", formData);
};

export default API;