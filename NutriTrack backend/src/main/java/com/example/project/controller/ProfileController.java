package com.example.project.controller;

import com.example.project.model.User;
import com.example.project.service.ProfileService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/profile")
@CrossOrigin(origins = "http://localhost:3000")
public class ProfileController {

    @Autowired
    private ProfileService profileService;

    // GET USER PROFILE
    @GetMapping("/{userId}")
    public User getProfile(@PathVariable Integer userId) {
        return profileService.getProfile(userId);
    }

    // UPDATE USER PROFILE
    @PutMapping("/{userId}")
    public User updateProfile(@PathVariable Integer userId,
                              @RequestBody User user) {

        return profileService.updateProfile(userId, user);
    }

    // PROFILE SUMMARY
    @GetMapping("/{userId}/summary")
    public Map<String, Object> getSummary(@PathVariable Integer userId) {

        User user = profileService.getProfile(userId);

        Map<String, Object> response = new HashMap<>();

        response.put("user", user);
        response.put("bmi", profileService.getBMI(userId));
        response.put("dailyCalories", profileService.getDailyCalories(userId));
        response.put("proteinGoal", profileService.getProteinGoal(userId));

        return response;
    }
}