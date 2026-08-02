package com.example.project.service;

import com.example.project.model.FoodLog;
import com.example.project.model.User;
import com.example.project.repository.FoodLogRepository;
import com.example.project.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.HashMap;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

@Service
public class FoodLogService {

    @Autowired
    private FoodLogRepository repo;

    @Autowired
    private UserRepository userRepository;

    // SAVE FOOD
    public void save(FoodLog log, Integer userId) {

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        log.setUser(user);
        log.setDate(LocalDate.now());

        repo.save(log);
    }

    // CLEAR LOGS OF CURRENT USER
    public void clearAllLogs(Integer userId) {

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        repo.deleteByUser(user);
    }

    // TODAY LOGS OF CURRENT USER
    public List<FoodLog> getTodayLogs(Integer userId) {

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        return repo.findByUserAndDate(user, LocalDate.now());
    }

    // WEEKLY DATA
    public Map<String, Map<String, Double>> getWeeklyData(Integer userId) {

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        LocalDate today = LocalDate.now();
        LocalDate start = today.minusDays(6);

        List<FoodLog> logs = repo.findByUserAndDateBetween(user, start, today);

        Map<String, Map<String, Double>> result = new LinkedHashMap<>();

        for (int i = 0; i < 7; i++) {

            LocalDate date = start.plusDays(i);

            Map<String, Double> day = new HashMap<>();

            day.put("calories", 0.0);
            day.put("protein", 0.0);
            day.put("fat", 0.0);
            day.put("carbs", 0.0);

            result.put(date.toString(), day);
        }

        for (FoodLog log : logs) {

            String date = log.getDate().toString();

            Map<String, Double> day = result.get(date);

            if (day != null) {

                day.put("calories", day.get("calories") + log.getCalories());
                day.put("protein", day.get("protein") + log.getProtein());
                day.put("fat", day.get("fat") + log.getFat());
                day.put("carbs", day.get("carbs") + log.getCarbs());
            }
        }

        return result;
    }
}