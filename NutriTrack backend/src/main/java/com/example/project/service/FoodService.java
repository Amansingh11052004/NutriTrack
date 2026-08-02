package com.example.project.service;

import com.example.project.model.Food;
import com.example.project.model.FoodServing;
import com.example.project.repository.FoodRepository;
import com.example.project.repository.FoodServingRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class FoodService {

    private final FoodRepository foodRepository;
    private final FoodServingRepository foodServingRepository;

    public FoodService(FoodRepository foodRepository,
                       FoodServingRepository foodServingRepository) {
        this.foodRepository = foodRepository;
        this.foodServingRepository = foodServingRepository;
    }

    // Search food by name
    public List<Food> searchFoods(String keyword) {
        return foodRepository.findByNameContainingIgnoreCase(keyword);
    }

    // Get food by ID
    public Optional<Food> getFoodById(Long id) {
        return foodRepository.findById(id);
    }

    // Get all serving options of a food
    public List<FoodServing> getServings(Long foodId) {
        return foodServingRepository.findByFoodId(foodId);
    }

    // Save food
    public Food saveFood(Food food) {
        return foodRepository.save(food);
    }

    // Save serving
    public FoodServing saveServing(FoodServing serving) {
        return foodServingRepository.save(serving);
    }
}