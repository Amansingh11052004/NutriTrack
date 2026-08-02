import { useEffect, useState } from "react";
import {
  getProfile,
  updateProfile,
  getProfileSummary,
} from "../services/api";
import "../styles/profile.css";

function Profile() {
  const [form, setForm] = useState({
    name: "",
    age: "",
    height: "",
    weight: "",
    goal: "Maintain",
    disease: "",
  });

  const [summary, setSummary] = useState(null);

  const userId = localStorage.getItem("userId");

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    try {
      const profile = await getProfile(userId);

      setForm({
        name: profile.name || "",
        age: profile.age || "",
        height: profile.height || "",
        weight: profile.weight || "",
        goal: profile.goal || "Maintain",
        disease: profile.disease || "",
      });

      const result = await getProfileSummary(userId);
      setSummary(result);
    } catch (err) {
      console.error(err);
      alert("Unable to load profile.");
    }
  };

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSave = async () => {
    try {
      await updateProfile(userId, form);

      const result = await getProfileSummary(userId);

      setSummary(result);

      alert("Profile updated successfully.");
    } catch (err) {
      console.error(err);
      alert("Failed to update profile.");
    }
  };

  return (
    <div className="profile-container">

      <div className="profile-card">

        <h2>👤 My Profile</h2>

        <input
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handleChange}
        />

        <input
          name="age"
          type="number"
          placeholder="Age"
          value={form.age}
          onChange={handleChange}
        />

        <input
          name="height"
          type="number"
          placeholder="Height (cm)"
          value={form.height}
          onChange={handleChange}
        />

        <input
          name="weight"
          type="number"
          placeholder="Weight (kg)"
          value={form.weight}
          onChange={handleChange}
        />

        <select
          name="goal"
          value={form.goal}
          onChange={handleChange}
        >
          <option value="Lose Weight">Lose Weight</option>
          <option value="Maintain">Maintain</option>
          <option value="Gain Weight">Gain Weight</option>
        </select>

        <input
          name="disease"
          placeholder="Disease (optional)"
          value={form.disease}
          onChange={handleChange}
        />

        <button onClick={handleSave}>
          Save Profile
        </button>

      </div>

      <div className="profile-result">

        <h2>Health Summary</h2>

        {summary ? (
          <div className="result-box">

            <p>
              <strong>BMI:</strong> {summary.bmi}
            </p>

            <p>
              <strong>Daily Calories:</strong>{" "}
              {summary.dailyCalories} kcal
            </p>

            <p>
              <strong>Protein Goal:</strong>{" "}
              {summary.proteinGoal} g
            </p>

          </div>
        ) : (
          <p>Loading...</p>
        )}

      </div>

    </div>
  );
}

export default Profile;