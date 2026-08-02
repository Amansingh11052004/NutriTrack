import { useEffect, useMemo, useState } from "react";
import { getDashboard } from "../services/api";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Legend,
  Tooltip,
} from "chart.js";

import AiChat from "../components/AiChat";
import "../styles/dashboard.css";

ChartJS.register(
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Legend,
  Tooltip
);

function Dashboard() {

  const [logs, setLogs] = useState([]);
  const [weeklyData, setWeeklyData] = useState({});
  const [suggestion, setSuggestion] = useState("");

  const [profile, setProfile] = useState(null);

  const [totalCalories, setTotalCalories] = useState(0);
  const [totalProtein, setTotalProtein] = useState(0);
  const [totalFat, setTotalFat] = useState(0);
  const [totalCarbs, setTotalCarbs] = useState(0);

  useEffect(() => {
    loadDashboard();
  }, []);

  async function loadDashboard() {

    try {

      const userId = localStorage.getItem("userId");

      if (!userId) return;

      const data = await getDashboard(userId);

      setLogs(data.todayLogs || []);

      setWeeklyData(data.weeklyData || {});

      setSuggestion(data.suggestion || "");

      setTotalCalories(Number(data.todayCalories || 0));

      setTotalProtein(Number(data.todayProtein || 0));

      setTotalFat(Number(data.todayFat || 0));

      setTotalCarbs(Number(data.todayCarbs || 0));

      setProfile({

        bmi: Number(data.bmi || 0),

        dailyCalories: Number(data.dailyCalories || 2000),

        proteinGoal: Number(data.proteinGoal || 100)

      });

    } catch (err) {

      console.log(err);

    }

  }

  const CAL_GOAL = profile?.dailyCalories || 2000;
  const PROTEIN_GOAL = profile?.proteinGoal || 100;
  const FAT_GOAL = 70;
  const CARB_GOAL = 300;

  const mealGroups = useMemo(() => {

    const groups = {

      Breakfast: [],
      Lunch: [],
      Snack: [],
      Dinner: []

    };

    logs.forEach(item => {

      const meal = item.mealType
        ? item.mealType.charAt(0).toUpperCase() +
          item.mealType.slice(1).toLowerCase()
        : "Snack";

      if (!groups[meal]) {

        groups[meal] = [];

      }

      groups[meal].push(item);

    });

    return groups;

  }, [logs]);

  const labels = Object.keys(weeklyData);

  const chartData = {

    labels,

    datasets: [

      {

        label: "Calories",

        data: labels.map(label =>
          weeklyData[label]?.calories ?? 0
        ),

        borderColor: "#27ae60",

        backgroundColor: "#27ae60",

        tension: 0.4,

        fill: false

      }

    ]

  };

  const chartOptions = {

    responsive: true,

    maintainAspectRatio: false,

    plugins: {

      legend: {

        display: false

      }

    },

    scales: {

      x: {

        grid: {

          display: false

        }

      },

      y: {

        beginAtZero: true,

        grid: {

          color: "#edf2f7"

        }

      }

    }

  };

  function greeting() {

    const hour = new Date().getHours();

    if (hour < 12) return "Good Morning ☀️";

    if (hour < 17) return "Good Afternoon 🌤";

    return "Good Evening 🌙";

  }

  return (

    <div className="dashboard">

      <div className="dashboard-header">

        <div>

          <h1>{greeting()}</h1>

          <p>Track your nutrition. Improve every day.</p>

        </div>

      </div>

      <div className="stats-grid">
              <Metric
          emoji="🔥"
          title="Calories"
          value={totalCalories}
          goal={CAL_GOAL}
          unit=" kcal"
          color="green"
        />

        <Metric
          emoji="💪"
          title="Protein"
          value={totalProtein}
          goal={PROTEIN_GOAL}
          unit=" g"
          color="blue"
        />

        <Metric
          emoji="🥑"
          title="Fat"
          value={totalFat}
          goal={FAT_GOAL}
          unit=" g"
          color="orange"
        />

        <Metric
          emoji="🍚"
          title="Carbs"
          value={totalCarbs}
          goal={CARB_GOAL}
          unit=" g"
          color="purple"
        />

      </div>

      <div className="info-grid">

        <div className="health-card">

          <h2>❤️ Health Overview</h2>

          {profile && (

            <>

              <div className="bmi-number">

                {profile.bmi.toFixed(1)}

              </div>

              <div className="bmi-status">

                {

                  profile.bmi < 18.5
                    ? "Underweight"

                    : profile.bmi < 25
                    ? "Normal"

                    : "Overweight"

                }

              </div>

              <div className="goal-text">

                🎯 Daily Goal

                <strong>

                  {" "}

                  {CAL_GOAL} kcal

                </strong>

              </div>

              <div className="goal-text">

                💪 Protein Goal

                <strong>

                  {" "}

                  {PROTEIN_GOAL} g

                </strong>

              </div>

            </>

          )}

        </div>

        <div className="ai-card">

          <div className="card-header">

            <h2>

              🤖 Today's AI Insights

            </h2>

          </div>

          <div className="ai-message">

            {

              suggestion
                .split("\n")
                .filter(line => line.trim() !== "")
                .map((line, index) => (

                  <div
                    className="insight-item"
                    key={index}
                  >

                    <span>

                      ✅

                    </span>

                    <span>

                      {line.replace("•", "")}

                    </span>

                  </div>

                ))

            }

          </div>

        </div>

      </div>

      <div className="bottom-grid">

        <div className="meals-card">

  <h2>🍽 Today's Meals</h2>

  <div className="meal-scroll">

    {logs.length === 0 ? (

      <div className="empty-state">

        🍽 No meals logged today.

        <br />

        Start tracking your first meal.

      </div>

    ) : (

      <>

        <MealSection
          title="🍳 Breakfast"
          items={mealGroups.Breakfast}
        />

        <MealSection
          title="🍛 Lunch"
          items={mealGroups.Lunch}
        />

        <MealSection
          title="🍎 Snack"
          items={mealGroups.Snack}
        />

        <MealSection
          title="🍽 Dinner"
          items={mealGroups.Dinner}
        />

      </>

    )}

  </div>

</div>

        <div className="chart-card">

          <h2>

            📈 Weekly Calories

          </h2>

          <div className="chart-wrapper">

            <Line
              data={chartData}
              options={chartOptions}
            />

          </div>

        </div>

      </div>

      <div className="chat-section">

        <AiChat />

      </div>

    </div>

  );

}

function MealSection({

  title,
  items

}) {

  if (!items || items.length === 0) {

    return null;

  }

  return (

    <div className="meal-section">

      <h3>

        {title}

      </h3>

      {

        items.map((item,index)=>(

          <div
            className="meal-item"
            key={index}
          >

            <div>

              <strong>

                {item.food}

              </strong>

              <div className="meal-macros">

                <span>

                  🔥 {Number(item.calories).toFixed(0)} kcal

                </span>

                <span>

                  💪 {item.protein} g

                </span>

                <span>

                  🍚 {item.carbs} g

                </span>

                <span>

                  🥑 {item.fat} g

                </span>

              </div>

            </div>

          </div>

        ))

      }

    </div>

  );

}

function Metric({
    emoji,
  title,
  value,
  goal,
  color,
  unit = ""

}) {

  const progress = Math.min(

    (Number(value) / goal) * 100,

    100

  );

  return (

    <div className="metric-card">

      <div className="metric-top">

        <div className="metric-icon">

          {emoji}

        </div>

        <div className="metric-title">

          {title}

        </div>

      </div>

      <div className={`metric-value ${color}`}>

        {Number(value).toFixed(0)}

        {unit}

      </div>

      <div className="metric-goal">

        Goal {goal}

        {unit}

      </div>

      <div className="progress">

        <div

          className={`progress-fill ${color}`}

          style={{

            width: `${progress}%`

          }}

        />

      </div>

      <div className="progress-text">

        {progress.toFixed(0)}%

      </div>

    </div>

  );
}
export default Dashboard;
