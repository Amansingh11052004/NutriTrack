package com.example.project.service;

import com.example.project.model.User;
import com.example.project.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class ProfileService {

    @Autowired
    private UserRepository userRepository;

    // Get User Profile
    public User getProfile(Integer userId) {
        return userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));
    }

    // Update Profile
    public User updateProfile(Integer userId, User updatedUser) {

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        user.setName(updatedUser.getName());
        user.setAge(updatedUser.getAge());
        user.setHeight(updatedUser.getHeight());
        user.setWeight(updatedUser.getWeight());
        user.setGoal(updatedUser.getGoal());
        user.setDisease(updatedUser.getDisease());

        return userRepository.save(user);
    }

    // BMI
    public double getBMI(Integer userId) {

        User user = getProfile(userId);

        if (user.getHeight() == null || user.getWeight() == null) {
            return 0;
        }

        double height = user.getHeight() / 100.0;

        return Math.round((user.getWeight() / (height * height)) * 100.0) / 100.0;
    }

    // Daily Calories Goal
    public int getDailyCalories(Integer userId) {

        User user = getProfile(userId);

        if (user.getWeight() == null)
            return 2000;

        if (user.getGoal() == null)
            return 2200;

        switch (user.getGoal().toLowerCase()) {

            case "weight loss":
                return (int) (user.getWeight() * 25);

            case "muscle gain":
                return (int) (user.getWeight() * 35);

            default:
                return (int) (user.getWeight() * 30);
        }
    }

    // Protein Goal
    public int getProteinGoal(Integer userId) {

        User user = getProfile(userId);

        if (user.getWeight() == null)
            return 80;

        if (user.getGoal() == null)
            return (int) (user.getWeight() * 1.2);

        switch (user.getGoal().toLowerCase()) {

            case "weight loss":
                return (int) (user.getWeight() * 1.6);

            case "muscle gain":
                return (int) (user.getWeight() * 2.0);

            default:
                return (int) (user.getWeight() * 1.2);
        }
    }
}