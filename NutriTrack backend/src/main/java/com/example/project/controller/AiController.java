package com.example.project.controller;

import com.example.project.dto.ChatRequest;
import com.example.project.dto.ChatResponse;
import com.example.project.service.AiService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/ai")
@CrossOrigin(origins = "*")
public class AiController {

    @Autowired
    private AiService aiService;

    @GetMapping("/suggestion")
    public String getSuggestion(@RequestParam Integer userId) {
        return aiService.generateSuggestion(userId);
    }

    @PostMapping("/chat")
    public ChatResponse chat(@RequestBody ChatRequest request) {

        String reply = aiService.chat(
                request.getUserId(),
                request.getMessage()
        );

        return new ChatResponse(reply);
    }
}