package com.example.project.repository;

import com.example.project.model.FoodLog;
import com.example.project.model.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDate;
import java.util.List;

public interface FoodLogRepository extends JpaRepository<FoodLog, Integer> {

    List<FoodLog> findByUserAndDate(User user, LocalDate date);

    List<FoodLog> findByUserAndDateBetween(User user,
                                           LocalDate start,
                                           LocalDate end);

    void deleteByUser(User user);
}