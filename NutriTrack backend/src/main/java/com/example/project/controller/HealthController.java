package com.example.project.controller;

import com.example.project.model.FoodLog;
import com.example.project.service.FoodLogService;
import com.example.project.service.HealthService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/health")
@CrossOrigin(origins = "http://localhost:3000")
public class HealthController {

    @Autowired
    private FoodLogService foodLogService;

    @Autowired
    private HealthService healthService;

    @GetMapping("/suggestion")
    public String getSuggestion(@RequestParam Integer userId) {
        List<FoodLog> logs = foodLogService.getTodayLogs(userId);
        return healthService.generateSuggestion(logs);
    }
}