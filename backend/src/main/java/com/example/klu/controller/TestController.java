package com.example.klu.controller;

import org.springframework.web.bind.annotation.*;
import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/test")
@CrossOrigin(origins = {"http://localhost:3000", "http://localhost:5173"})
public class TestController {

    @GetMapping
    public Map<String, Object> basicTest() {
        Map<String, Object> response = new HashMap<>();
        response.put("message", "Test endpoint is working!");
        response.put("timestamp", LocalDateTime.now());
        response.put("status", "success");
        return response;
    }

    @GetMapping("/hello")
    public Map<String, String> hello() {
        Map<String, String> response = new HashMap<>();
        response.put("message", "Hello from Spring Boot!");
        response.put("greeting", "Welcome to the test API");
        return response;
    }

    @GetMapping("/info")
    public Map<String, Object> getInfo() {
        Map<String, Object> response = new HashMap<>();
        response.put("application", "KLU Application");
        response.put("version", "1.0.0");
        response.put("environment", "development");
        response.put("server", "Spring Boot");
        response.put("timestamp", LocalDateTime.now());
        return response;
    }

    @GetMapping("/health")
    public Map<String, Object> healthCheck() {
        Map<String, Object> response = new HashMap<>();
        response.put("status", "UP");
        response.put("database", "Connected");
        response.put("timestamp", LocalDateTime.now());
        return response;
    }

    @PostMapping("/echo")
    public Map<String, Object> echo(@RequestBody(required = false) Map<String, Object> data) {
        Map<String, Object> response = new HashMap<>();
        response.put("message", "Echo endpoint");
        response.put("received_data", data);
        response.put("timestamp", LocalDateTime.now());
        return response;
    }

    @GetMapping("/users/sample")
    public Map<String, Object> getSampleUsers() {
        Map<String, Object> response = new HashMap<>();
        response.put("users", new Object[]{
            Map.of("id", 1, "username", "john_doe", "email", "john@example.com", "role", "USER"),
            Map.of("id", 2, "username", "admin_user", "email", "admin@example.com", "role", "ADMIN"),
            Map.of("id", 3, "username", "test_user", "email", "test@example.com", "role", "USER")
        });
        response.put("count", 3);
        response.put("timestamp", LocalDateTime.now());
        return response;
    }
}




