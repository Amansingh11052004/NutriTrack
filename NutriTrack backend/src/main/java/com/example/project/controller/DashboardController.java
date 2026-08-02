package com.example.project.controller;

import com.example.project.service.DashboardService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/dashboard")
@CrossOrigin(origins = "http://localhost:3000")
public class DashboardController {

    @Autowired
    private DashboardService dashboardService;

    @GetMapping("/{userId}")
    public Map<String, Object> getDashboard(@PathVariable Integer userId) {
        return dashboardService.getDashboard(userId);
    }
}