package com.example.project.repository;

import com.example.project.model.Food;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface FoodRepository extends JpaRepository<Food, Long> {

    List<Food> findByNameContainingIgnoreCase(String keyword);

    Optional<Food> findByNameIgnoreCase(String name);
}