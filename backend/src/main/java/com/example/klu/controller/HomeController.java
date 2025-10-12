package com.example.klu.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import com.example.klu.service.UserService;

import java.time.LocalDateTime;
import java.util.*;

@RestController
@CrossOrigin(origins = {"http://localhost:3000", "http://localhost:5173", "http://localhost:3002"})
public class HomeController {

    @Autowired
    private UserService userService;

    @GetMapping("/")
    public Map<String, Object> home() {
        Map<String, Object> response = new LinkedHashMap<>();
        
        response.put("application", "Health Vault System API");
        response.put("version", "1.0.0");
        response.put("status", "Running");
        response.put("timestamp", LocalDateTime.now());
        
        // Database info
        try {
            long userCount = userService.getUserCount();
            Map<String, Object> database = new LinkedHashMap<>();
            database.put("status", "Connected");
            database.put("totalUsers", userCount);
            response.put("database", database);
        } catch (Exception e) {
            Map<String, Object> database = new LinkedHashMap<>();
            database.put("status", "Error");
            database.put("message", e.getMessage());
            response.put("database", database);
        }
        
        // Available endpoints
        Map<String, Object> endpoints = new LinkedHashMap<>();
        
        // Test endpoints
        List<Map<String, String>> testEndpoints = new ArrayList<>();
        testEndpoints.add(createEndpoint("GET", "/api/test", "Basic test endpoint"));
        testEndpoints.add(createEndpoint("GET", "/api/test/hello", "Hello message"));
        testEndpoints.add(createEndpoint("GET", "/api/test/health", "Health check"));
        testEndpoints.add(createEndpoint("GET", "/api/test/info", "Application info"));
        endpoints.put("test", testEndpoints);
        
        // Auth endpoints
        List<Map<String, String>> authEndpoints = new ArrayList<>();
        authEndpoints.add(createEndpoint("POST", "/api/auth/login", "User login"));
        authEndpoints.add(createEndpoint("POST", "/api/auth/register", "User registration"));
        authEndpoints.add(createEndpoint("POST", "/api/auth/logout", "User logout"));
        endpoints.put("auth", authEndpoints);
        
        // User endpoints
        List<Map<String, String>> userEndpoints = new ArrayList<>();
        userEndpoints.add(createEndpoint("GET", "/api/users", "Get all users"));
        userEndpoints.add(createEndpoint("GET", "/api/users/count", "Get user count"));
        userEndpoints.add(createEndpoint("GET", "/api/users/{id}", "Get user by ID"));
        userEndpoints.add(createEndpoint("GET", "/api/users/email/{email}", "Get user by email"));
        userEndpoints.add(createEndpoint("GET", "/api/users/role/{role}", "Get users by role"));
        userEndpoints.add(createEndpoint("PUT", "/api/users/{id}", "Update user"));
        userEndpoints.add(createEndpoint("DELETE", "/api/users/{id}", "Delete user"));
        endpoints.put("users", userEndpoints);
        
        response.put("endpoints", endpoints);
        
        // Quick links
        Map<String, String> quickLinks = new LinkedHashMap<>();
        quickLinks.put("frontend", "http://localhost:3000");
        quickLinks.put("testEndpoint", "http://localhost:8080/api/test");
        quickLinks.put("healthCheck", "http://localhost:8080/api/test/health");
        quickLinks.put("userCount", "http://localhost:8080/api/users/count");
        response.put("quickLinks", quickLinks);
        
        // Test credentials
        Map<String, String> testCredentials = new LinkedHashMap<>();
        testCredentials.put("admin", "admin@healthvault.com / password123");
        testCredentials.put("doctor", "doctor@healthvault.com / password123");
        testCredentials.put("nurse", "nurse@healthvault.com / password123");
        response.put("testCredentials", testCredentials);
        
        return response;
    }
    
    @GetMapping("/api")
    public Map<String, Object> apiRoot() {
        Map<String, Object> response = new LinkedHashMap<>();
        response.put("message", "Welcome to Health Vault System API");
        response.put("version", "1.0.0");
        response.put("documentation", "Visit http://localhost:8080/ for full API documentation");
        response.put("endpoints", Arrays.asList(
            "/api/test - Test endpoints",
            "/api/auth - Authentication endpoints",
            "/api/users - User management endpoints"
        ));
        return response;
    }
    
    private Map<String, String> createEndpoint(String method, String path, String description) {
        Map<String, String> endpoint = new LinkedHashMap<>();
        endpoint.put("method", method);
        endpoint.put("path", path);
        endpoint.put("description", description);
        return endpoint;
    }
}

