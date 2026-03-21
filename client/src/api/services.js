import api from './axios';

// ─── Auth API ──────────────────────────────────────────────

export const registerUser = async ({ name, email, password }) => {
  const { data } = await api.post('/auth/register', { name, email, password });
  return data;
};

export const loginUser = async ({ email, password }) => {
  const { data } = await api.post('/auth/login', { email, password });
  return data;
};

export const getMe = async () => {
  const { data } = await api.get('/auth/me');
  return data;
};

// ─── Properties API ────────────────────────────────────────

export const getProperties = async () => {
  const { data } = await api.get('/properties');
  return data;
};

export const getPropertyById = async (id) => {
  const { data } = await api.get(`/properties/${id}`);
  return data;
};

// ─── Favourites API ────────────────────────────────────────

export const getFavourites = async () => {
  const { data } = await api.get('/favourites');
  return data;
};

export const addFavourite = async (propertyData) => {
  const { data } = await api.post('/favourites', propertyData);
  return data;
};

export const removeFavourite = async (favouriteId) => {
  const { data } = await api.delete(`/favourites/${favouriteId}`);
  return data;
};
