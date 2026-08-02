package com.example.project.service;

import com.example.project.model.FoodLog;
import com.example.project.model.User;
import com.example.project.repository.FoodLogRepository;
import com.example.project.repository.UserRepository;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;

import java.time.LocalDate;
import java.util.List;

@Service
public class AiService {

    @Value("${groq.api.key}")
    private String apiKey;

    @Value("${groq.model}")
    private String model;

    private final UserRepository userRepository;
    private final FoodLogRepository foodLogRepository;
    private final RestClient restClient;
    private final ObjectMapper objectMapper;

    public AiService(UserRepository userRepository,
                     FoodLogRepository foodLogRepository) {

        this.userRepository = userRepository;
        this.foodLogRepository = foodLogRepository;
        this.restClient = RestClient.create();
        this.objectMapper = new ObjectMapper();
    }

    // =========================
    // Dashboard AI Insights
    // =========================

    public String generateSuggestion(Integer userId) {

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        List<FoodLog> logs =
                foodLogRepository.findByUserAndDate(user, LocalDate.now());

        double calories = logs.stream()
                .mapToDouble(FoodLog::getCalories)
                .sum();

        double protein = logs.stream()
                .mapToDouble(FoodLog::getProtein)
                .sum();

        double carbs = logs.stream()
                .mapToDouble(FoodLog::getCarbs)
                .sum();

        double fat = logs.stream()
                .mapToDouble(FoodLog::getFat)
                .sum();

        String prompt = """
                You are NutriTrack AI.
                
                Analyze today's nutrition.
                
                User Details
                
                Age: %d
                Weight: %.1f kg
                Height: %.1f cm
                Goal: %s
                
                Today's Intake
                
                Calories: %.0f kcal
                Protein: %.1f g
                Carbs: %.1f g
                Fat: %.1f g
                
                Instructions
                
                • Return exactly 3 bullet points.
                
                • Maximum 12 words each.
                
                • Only discuss calories, protein, carbs and fat.
                
                • Never mention water.
                
                • Never mention sleep.
                
                • Never mention exercise.
                
                • Never mention vitamins.
                
                • If protein is low suggest protein-rich foods.
                
                • If calories are high suggest reducing calorie intake.
                
                • If carbs are high suggest reducing rice, bread or sugar.
                
                • If fat is high suggest avoiding fried foods.
                
                • If everything is balanced appreciate briefly.
                
                Return only bullet points.
                """.formatted(
                user.getAge(),
                user.getWeight(),
                user.getHeight(),
                user.getGoal(),
                calories,
                protein,
                carbs,
                fat
        );

        return callGroq(prompt);
    }

    // =========================
// Common Groq API Caller
// =========================

    private String callGroq(String prompt) {

        String requestBody = """
                {
                  "model":"%s",
                  "messages":[
                    {
                      "role":"system",
                      "content":"You are NutriTrack AI, an expert nutrition and diet assistant."
                    },
                    {
                      "role":"user",
                      "content":"%s"
                    }
                  ],
                  "temperature":0.4,
                  "max_tokens":600
                }
                """.formatted(
                model,
                prompt.replace("\"", "\\\"")
                        .replace("\n", "\\n")
        );

        try {

            String response = restClient.post()
                    .uri("https://api.groq.com/openai/v1/chat/completions")
                    .header(HttpHeaders.AUTHORIZATION, "Bearer " + apiKey)
                    .header(HttpHeaders.CONTENT_TYPE, MediaType.APPLICATION_JSON_VALUE)
                    .body(requestBody)
                    .retrieve()
                    .body(String.class);

            JsonNode root = objectMapper.readTree(response);

            return root
                    .path("choices")
                    .get(0)
                    .path("message")
                    .path("content")
                    .asText()
                    .trim();

        } catch (Exception e) {

            e.printStackTrace();

            return "Sorry, I'm unable to answer right now. Please try again.";
        }
    }
    // =========================
// AI Nutrition Chat
// =========================

    public String chat(Integer userId, String message) {

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        List<FoodLog> logs =
                foodLogRepository.findByUserAndDate(user, LocalDate.now());

        double calories = logs.stream()
                .mapToDouble(FoodLog::getCalories)
                .sum();

        double protein = logs.stream()
                .mapToDouble(FoodLog::getProtein)
                .sum();

        double carbs = logs.stream()
                .mapToDouble(FoodLog::getCarbs)
                .sum();

        double fat = logs.stream()
                .mapToDouble(FoodLog::getFat)
                .sum();

        String prompt = """
                You are NutriTrack AI, a professional nutrition and diet assistant.
                
                You ONLY answer questions related to:
                
                • Nutrition
                • Calories
                • Protein
                • Carbohydrates
                • Fat
                • Weight loss
                • Weight gain
                • Muscle building
                • Meal planning
                • Healthy eating
                • BMI
                • Fitness nutrition
                • Indian foods
                • Vitamins and minerals
                • Sports nutrition
                
                If the user asks anything unrelated
                (like programming, movies, politics, cricket, exams etc.)
                
                Reply ONLY:
                
                "I'm Nutri AI. I can help with nutrition, diet, fitness, calories, protein and healthy eating."
                
                ------------------------
                
                User Profile
                
                Age : %d
                
                Height : %.1f cm
                
                Weight : %.1f kg
                
                Goal : %s
                
                ------------------------
                
                Today's Nutrition
                
                Calories : %.0f kcal
                
                Protein : %.1f g
                
                Carbs : %.1f g
                
                Fat : %.1f g
                
                ------------------------
                
                User Question
                
                %s
                
                ------------------------
                
                Instructions
                
                Give personalized advice using today's nutrition.
                
                If protein is low,
                recommend protein-rich foods.
                
                If calories are already high,
                avoid recommending high-calorie foods.
                
                Prefer Indian food suggestions whenever suitable.
                
                Be friendly.
                
                Keep answers between 80 and 150 words.
                
                Never mention that you are an AI language model.
                
                Never invent medical diagnoses.
                
                If asked for a meal plan,
                generate breakfast, lunch, snack and dinner.
                
                """.formatted(
                user.getAge(),
                user.getHeight(),
                user.getWeight(),
                user.getGoal(),
                calories,
                protein,
                carbs,
                fat,
                message
        );

        return callGroq(prompt);
    }
}