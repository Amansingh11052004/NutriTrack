package com.example.project.service;

import com.example.project.model.FoodLog;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
public class DashboardService {

    @Autowired
    private FoodLogService foodLogService;

    @Autowired
    private ProfileService profileService;

    @Autowired
    private HealthService healthService;

    @Autowired
    private AiService aiService;

    public Map<String, Object> getDashboard(Integer userId) {

        List<FoodLog> logs = foodLogService.getTodayLogs(userId);

        double calories = 0;
        double protein = 0;
        double fat = 0;
        double carbs = 0;

        for (FoodLog log : logs) {
            calories += log.getCalories();
            protein += log.getProtein();
            fat += log.getFat();
            carbs += log.getCarbs();
        }

        Map<String, Object> response = new HashMap<>();

        response.put("todayCalories", calories);
        response.put("todayProtein", protein);
        response.put("todayFat", fat);
        response.put("todayCarbs", carbs);

        response.put("todayLogs", logs);

        response.put("weeklyData",
                foodLogService.getWeeklyData(userId));

        response.put("bmi",
                profileService.getBMI(userId));

        response.put("dailyCalories",
                profileService.getDailyCalories(userId));

        response.put("proteinGoal",
                profileService.getProteinGoal(userId));

        response.put("suggestion",
                aiService.generateSuggestion(userId));

        return response;
    }
}