package com.example.project.controller;

import com.example.project.model.FoodLog;
import com.example.project.service.FoodLogService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/log")
@CrossOrigin(origins = "http://localhost:3000")
public class FoodLogController {

    @Autowired
    private FoodLogService service;

    // ADD FOOD
    @PostMapping("/add")
    public String addFood(@RequestParam Integer userId,
                          @RequestBody FoodLog log) {

        service.save(log, userId);
        return "Food Saved Successfully";
    }

    // TODAY LOGS
    @GetMapping("/today")
    public List<FoodLog> getToday(@RequestParam Integer userId) {

        return service.getTodayLogs(userId);
    }

    // WEEKLY DATA
    @GetMapping("/weekly")
    public Map<String, Map<String, Double>> getWeekly(@RequestParam Integer userId) {

        return service.getWeeklyData(userId);
    }

    // CLEAR CURRENT USER LOGS
    @DeleteMapping("/clear")
    public String clearLogs(@RequestParam Integer userId) {

        service.clearAllLogs(userId);
        return "Food Logs Cleared Successfully";
    }
}