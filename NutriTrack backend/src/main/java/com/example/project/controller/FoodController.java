package com.example.project.controller;

import com.example.project.model.Food;
import com.example.project.model.FoodServing;
import com.example.project.service.FoodDataService;
import com.example.project.service.FoodService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/food")
@CrossOrigin(origins = "http://localhost:3000")
public class FoodController {

    private final FoodDataService foodDataService;
    private final FoodService foodService;

    public FoodController(FoodDataService foodDataService,
                          FoodService foodService) {
        this.foodDataService = foodDataService;
        this.foodService = foodService;
    }

    // Existing API (AI/API Nutrition Lookup)
    @GetMapping("/get")
    public Object getFood(@RequestParam String name) {
        return foodDataService.getFoodData(name);
    }

    // Search foods from database
    @GetMapping("/search")
    public ResponseEntity<List<Food>> searchFoods(@RequestParam String query) {
        return ResponseEntity.ok(foodService.searchFoods(query));
    }

    // Get food details
    @GetMapping("/{id}")
    public ResponseEntity<Food> getFoodById(@PathVariable Long id) {
        return foodService.getFoodById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // Get all serving options
    @GetMapping("/{id}/servings")
    public ResponseEntity<List<FoodServing>> getServings(@PathVariable Long id) {
        return ResponseEntity.ok(foodService.getServings(id));
    }

    // Add new food
    @PostMapping
    public ResponseEntity<Food> addFood(@RequestBody Food food) {
        return ResponseEntity.ok(foodService.saveFood(food));
    }

    // Add serving
    @PostMapping("/serving")
    public ResponseEntity<FoodServing> addServing(@RequestBody FoodServing serving) {
        return ResponseEntity.ok(foodService.saveServing(serving));
    }
}