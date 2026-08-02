package com.example.project.dto;

public class LoginResponse {

    private String message;
    private int userId;
    private String name;

    public LoginResponse() {
    }

    public LoginResponse(String message, int userId, String name) {
        this.message = message;
        this.userId = userId;
        this.name = name;
    }

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }

    public int getUserId() {
        return userId;
    }

    public void setUserId(int userId) {
        this.userId = userId;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }
}