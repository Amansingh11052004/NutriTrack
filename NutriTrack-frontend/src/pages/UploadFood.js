import { useEffect, useRef, useState } from "react";
import {
  searchFoods,
  getFoodServings,
  getFoodData,
  addFoodLog,
} from "../services/api";
import "../styles/upload.css";
import toast from "react-hot-toast";

function UploadFood() {

  const userId = localStorage.getItem("userId");

  const [search, setSearch] = useState("");
  const [foods, setFoods] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);

  const [selectedFood, setSelectedFood] = useState(null);

  const [servings, setServings] = useState([]);
  const [selectedServing, setSelectedServing] = useState(null);

  const [quantity, setQuantity] = useState(1);

  const [mealType, setMealType] = useState("Lunch");

  const [loading, setLoading] = useState(false);

  const [result, setResult] = useState(null);

  const searchRef = useRef(null);

  /* ---------------- Search ---------------- */

  useEffect(() => {

    const timer = setTimeout(async () => {

      if (search.trim().length < 2) {
        setFoods([]);
        setShowSuggestions(false);
        return;
      }

      try {

        const response = await searchFoods(search);

        setFoods(response);
        setShowSuggestions(true);

      } catch (err) {

        console.log(err);

      }

    }, 300);

    return () => clearTimeout(timer);

  }, [search]);

  /* ---------------- Close Suggestions ---------------- */

  useEffect(() => {

    function handleClickOutside(e) {

      if (
        searchRef.current &&
        !searchRef.current.contains(e.target)
      ) {
        setShowSuggestions(false);
      }

    }

    document.addEventListener("mousedown", handleClickOutside);

    return () =>
      document.removeEventListener(
        "mousedown",
        handleClickOutside
      );

  }, []);

  /* ---------------- Select Food ---------------- */

  const selectFood = async (food) => {

    setSelectedFood(food);
    setSearch(food.name);
    setShowSuggestions(false);

    try {

      const servingList = await getFoodServings(food.id);
      console.log("Serving List:", servingList);

      console.log("Serving List:", JSON.stringify(servingList, null, 2));
setServings(servingList);

      if (servingList.length > 0) {

        setSelectedServing(servingList[0]);

        setResult({

          food: food.name,

          calories: servingList[0].calories,

          protein: servingList[0].protein,

          carbs: servingList[0].carbs,

          fat: servingList[0].fat,

        });

      } else {

        const ai = await getFoodData(food.name);

        setResult(ai);

      }

    } catch {

      const ai = await getFoodData(food.name);

      setResult(ai);

    }

  };

  /* ---------------- Quantity Update ---------------- */

  useEffect(() => {
  if (!selectedServing || !selectedFood) return;

  console.log("Quantity:", quantity);
  console.log("Calories from serving:", selectedServing.calories);
  console.log("Multiplication:", selectedServing.calories * quantity);

  setResult({
    food: selectedFood.name,
    calories: (selectedServing.calories * quantity).toFixed(1),
    protein: (selectedServing.protein * quantity).toFixed(1),
    carbs: (selectedServing.carbs * quantity).toFixed(1),
    fat: (selectedServing.fat * quantity).toFixed(1),
  });
}, [selectedServing, selectedFood, quantity]);

useEffect(() => {
  console.log("Result State:", result);
}, [result]);

  /* ---------------- Add Meal ---------------- */

  const handleAddMeal = async () => {

    if (!result) return;

    setLoading(true);

    try {

      await addFoodLog(userId, {

        food: result.food,

        calories: Number(result.calories),

        protein: Number(result.protein),

        carbs: Number(result.carbs),

        fat: Number(result.fat),

        mealType,

      });

      toast.success("Meal added successfully!");

      setSearch("");
      setFoods([]);
      setSelectedFood(null);
      setServings([]);
      setSelectedServing(null);
      setQuantity(1);
      setResult(null);

    } catch {

      alert("Unable to add meal.");

    }

    setLoading(false);

  };
    return (
    <div className="upload-page">
      <div className="upload-layout">

        {/* LEFT PANEL */}

        <div className="upload-panel">

          <div className="upload-header">
            <h1>Add Food</h1>
            <p>Search your meal and add it to your diary.</p>
          </div>

          {/* SEARCH */}

          <div className="search-section" ref={searchRef}>

            <label>Search Food</label>

            <div className="search-input">

              <span className="search-icon">🔍</span>

              <input
                type="text"
                placeholder="Search Rice, Paneer, Milk..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />

            </div>

            {showSuggestions && foods.length > 0 && (

              <div className="suggestions">

                {foods.map(food => (

                  <div
                    key={food.id}
                    className="food-card"
                    onClick={() => selectFood(food)}
                  >

                    <div className="food-avatar">
                      🍽️
                    </div>

                    <div className="food-info">

                      <h4>{food.name}</h4>

                      <span>{food.category}</span>

                    </div>

                    <div className="food-arrow">
                      →
                    </div>

                  </div>

                ))}

              </div>

            )}

          </div>

          {/* SELECTED FOOD */}

          {selectedFood && (

            <div className="selected-card">

              <div className="selected-left">

                <div className="selected-image">

                  🍛

                </div>

                <div>

                  <h3>{selectedFood.name}</h3>

                  <p>{selectedFood.category}</p>

                </div>

              </div>

              <div className="selected-status">

                Selected

              </div>

            </div>

          )}

          {/* SERVING */}

          {servings.length > 0 && (

            <div className="field">

              <label>Serving Size</label>

              <select
                value={selectedServing?.id}
                onChange={(e) => {

                  const selected = servings.find(
                    s => s.id === Number(e.target.value)
                  );

                  setSelectedServing(selected);

                }}
              >

                {servings.map(s => (

                  <option
                    key={s.id}
                    value={s.id}
                  >

                    {s.servingName}

                  </option>

                ))}

              </select>

            </div>

          )}

          {/* QUANTITY */}

          <div className="field">

            <label>Quantity</label>

            <div className="quantity">

              <button
                type="button"
                onClick={() => {

                  if (quantity > 1)
                    setQuantity(quantity - 1);

                }}
              >

                −

              </button>

              <div className="quantity-value">

                {quantity}

              </div>

              <button
                type="button"
                onClick={() =>
                  setQuantity(quantity + 1)
                }
              >

                +

              </button>

            </div>

          </div>

          {/* MEAL TYPE */}

          <div className="field">

            <label>Meal Type</label>

            <div className="meal-grid">

              {["Breakfast", "Lunch", "Dinner", "Snack"]
                .map(type => (

                <button
                  key={type}
                  type="button"
                  className={
                    mealType === type
                      ? "meal-btn active"
                      : "meal-btn"
                  }
                  onClick={() =>
                    setMealType(type)
                  }
                >

                  {type}

                </button>

              ))}

            </div>

          </div>
                  </div>

        {/* RIGHT PANEL */}

        <div className="nutrition-panel">

          {result ? (

            <>

              <div className="nutrition-top">

                <div className="nutrition-logo">
                  🥗
                </div>

                <div>

                  <h2>{result.food}</h2>

                  <p>Nutrition Summary</p>

                </div>

              </div>

              <div className="nutrition-grid">

                <div className="nutrition-box calories">

                  <span className="value">
                    {result.calories}
                  </span>

                  <span className="label">
                    Calories
                  </span>

                </div>

                <div className="nutrition-box protein">

                  <span className="value">
                    {result.protein}
                  </span>

                  <span className="label">
                    Protein (g)
                  </span>

                </div>

                <div className="nutrition-box carbs">

                  <span className="value">
                    {result.carbs}
                  </span>

                  <span className="label">
                    Carbs (g)
                  </span>

                </div>

                <div className="nutrition-box fat">

                  <span className="value">
                    {result.fat}
                  </span>

                  <span className="label">
                    Fat (g)
                  </span>

                </div>

              </div>

              <div className="summary-card">

                <div className="summary-row">

                  <span>Total Calories</span>

                  <strong>{result.calories} kcal</strong>

                </div>

                <div className="summary-row">

                  <span>Meal</span>

                  <strong>{mealType}</strong>

                </div>

                <div className="summary-row">

                  <span>Quantity</span>

                  <strong>{quantity}</strong>

                </div>

              </div>

              <button
                className="save-meal-btn"
                onClick={handleAddMeal}
                disabled={loading}
              >

                {loading
                  ? "Adding..."
                  : "➕ Add To Diary"}

              </button>

            </>

          ) : (

            <div className="empty-card">

              <div className="empty-circle">

                🍎

              </div>

              <h2>

                Search a Food

              </h2>

              <p>

                Search for any food item to see
                its nutrition information and
                add it to your diary.

              </p>

            </div>

          )}

        </div>

      </div>

    </div>

  );

}

export default UploadFood;