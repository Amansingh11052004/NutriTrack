package com.example.project.service;

import com.example.project.dto.LoginResponse;
import com.example.project.model.User;
import com.example.project.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class AuthService {

    @Autowired
    private UserRepository userRepository;

    public String register(User user) {

        if (user.getEmail() == null || user.getPassword() == null) {
            return "Invalid data";
        }

        if (userRepository.findByEmail(user.getEmail()) != null) {
            return "User already exists";
        }

        userRepository.save(user);
        return "User registered successfully";
    }

    public LoginResponse login(String email, String password) {

        User user = userRepository.findByEmail(email);

        if (user == null) {
            return new LoginResponse("User not found", -1, null);
        }

        if (!user.getPassword().equals(password)) {
            return new LoginResponse("Invalid password", -1, null);
        }

        return new LoginResponse(
                "Login successful",
                user.getId(),
                user.getName()
        );
    }
}