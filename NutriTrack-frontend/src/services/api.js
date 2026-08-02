const BASE_URL = "http://localhost:8080";

// ---------------- AUTH ----------------

export const signup = async (data) => {
  const res = await fetch(`${BASE_URL}/auth/signup`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  if (!res.ok) throw new Error(await res.text());

  return res.text();
};

export const login = async (data) => {
  const res = await fetch(`${BASE_URL}/auth/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  if (!res.ok) throw new Error(await res.text());

  return res.json();
};

// ---------------- FOOD ----------------

// Detect food from image
export const detectFood = async (file) => {
  const formData = new FormData();
  formData.append("image", file);

  const res = await fetch(`${BASE_URL}/food/detect`, {
    method: "POST",
    body: formData,
  });

  if (!res.ok) throw new Error(await res.text());

  return res.text();
};

// AI Nutrition Lookup (Existing)
export const getFoodData = async (foodName) => {
  const res = await fetch(
    `${BASE_URL}/food/get?name=${encodeURIComponent(foodName)}`
  );

  if (!res.ok) throw new Error(await res.text());

  return res.json();
};

// Search food from database
export const searchFoods = async (query) => {
  const res = await fetch(
    `${BASE_URL}/food/search?query=${encodeURIComponent(query)}`
  );

  if (!res.ok) throw new Error(await res.text());

  return res.json();
};

// Get food details
export const getFoodById = async (foodId) => {
  const res = await fetch(`${BASE_URL}/food/${foodId}`);

  if (!res.ok) throw new Error(await res.text());

  return res.json();
};

// Get all serving options of a food
export const getFoodServings = async (foodId) => {
  const res = await fetch(`${BASE_URL}/food/${foodId}/servings`);

  if (!res.ok) throw new Error(await res.text());

  return res.json();
};

// Add meal to diary
export const addFoodLog = async (userId, foodLog) => {
  const res = await fetch(`${BASE_URL}/log/add?userId=${userId}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(foodLog),
  });

  if (!res.ok) throw new Error(await res.text());

  return res.text();
};

// ---------------- DASHBOARD ----------------

export const getDashboard = async (userId) => {
  const res = await fetch(`${BASE_URL}/dashboard/${userId}`);

  if (!res.ok) throw new Error(await res.text());

  return res.json();
};

// ---------------- PROFILE ----------------

export const getProfile = async (userId) => {
  const res = await fetch(`${BASE_URL}/profile/${userId}`);

  if (!res.ok) throw new Error(await res.text());

  return res.json();
};

export const updateProfile = async (userId, profile) => {
  const res = await fetch(`${BASE_URL}/profile/${userId}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(profile),
  });

  if (!res.ok) throw new Error(await res.text());

  return res.json();
};

export const getProfileSummary = async (userId) => {
  const res = await fetch(`${BASE_URL}/profile/${userId}/summary`);

  if (!res.ok) throw new Error(await res.text());

  return res.json();
};

// ---------------- AI ----------------

export const getAiSuggestion = async (userId) => {
  const res = await fetch(`${BASE_URL}/ai/suggestion?userId=${userId}`);

  if (!res.ok) throw new Error(await res.text());

  return res.text();
};

// ---------------- AI CHAT ----------------

export const chatWithAI = async (userId, message) => {
  const res = await fetch(`${BASE_URL}/ai/chat`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      userId,
      message,
    }),
  });

  if (!res.ok) throw new Error(await res.text());

  return res.json();
};