package com.example.klu.service;

import com.example.klu.dto.*;
import com.example.klu.model.Role;
import com.example.klu.model.User;
import com.example.klu.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
public class UserService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    public AuthResponse login(LoginRequest loginRequest) {
        Optional<User> userOpt = userRepository.findByEmail(loginRequest.getEmail());
        
        if (userOpt.isEmpty()) {
            return new AuthResponse(false, "User not found");
        }
        
        User user = userOpt.get();
        
        if (!user.getIsActive()) {
            return new AuthResponse(false, "Account is deactivated");
        }
        
        if (!passwordEncoder.matches(loginRequest.getPassword(), user.getPassword())) {
            return new AuthResponse(false, "Invalid password");
        }
        
        UserDto userDto = convertToDto(user);
        return new AuthResponse(true, "Login successful", userDto);
    }

    public AuthResponse register(RegisterRequest registerRequest) {
        if (userRepository.existsByEmail(registerRequest.getEmail())) {
            return new AuthResponse(false, "Email already exists");
        }
        
        User user = new User();
        user.setEmail(registerRequest.getEmail());
        user.setPassword(passwordEncoder.encode(registerRequest.getPassword()));
        user.setName(registerRequest.getName());
        user.setRole(registerRequest.getRole());
        user.setDepartment(registerRequest.getDepartment());
        user.setIsActive(true);
        
        User savedUser = userRepository.save(user);
        UserDto userDto = convertToDto(savedUser);
        
        return new AuthResponse(true, "Registration successful", userDto);
    }

    public List<UserDto> getAllUsers() {
        return userRepository.findAllActiveUsersOrderByCreatedDate()
                .stream()
                .map(this::convertToDto)
                .collect(Collectors.toList());
    }

    public List<UserDto> getUsersByRole(Role role) {
        return userRepository.findActiveUsersByRole(role)
                .stream()
                .map(this::convertToDto)
                .collect(Collectors.toList());
    }

    public Optional<UserDto> getUserById(Long id) {
        return userRepository.findById(id)
                .map(this::convertToDto);
    }

    public Optional<UserDto> getUserByEmail(String email) {
        return userRepository.findByEmail(email)
                .map(this::convertToDto);
    }

    public UserDto updateUser(Long id, RegisterRequest updateRequest) {
        Optional<User> userOpt = userRepository.findById(id);
        if (userOpt.isEmpty()) {
            throw new RuntimeException("User not found");
        }
        
        User user = userOpt.get();
        user.setName(updateRequest.getName());
        user.setRole(updateRequest.getRole());
        user.setDepartment(updateRequest.getDepartment());
        
        // Only update password if provided
        if (updateRequest.getPassword() != null && !updateRequest.getPassword().trim().isEmpty()) {
            user.setPassword(passwordEncoder.encode(updateRequest.getPassword()));
        }
        
        User savedUser = userRepository.save(user);
        return convertToDto(savedUser);
    }

    public void deleteUser(Long id) {
        Optional<User> userOpt = userRepository.findById(id);
        if (userOpt.isPresent()) {
            User user = userOpt.get();
            user.setIsActive(false);
            userRepository.save(user);
        }
    }

    public void activateUser(Long id) {
        Optional<User> userOpt = userRepository.findById(id);
        if (userOpt.isPresent()) {
            User user = userOpt.get();
            user.setIsActive(true);
            userRepository.save(user);
        }
    }

    public long getUserCount() {
        return userRepository.countByIsActiveTrue();
    }

    public long getUserCountByRole(Role role) {
        return userRepository.countByRole(role);
    }

    private UserDto convertToDto(User user) {
        return new UserDto(
                user.getId(),
                user.getEmail(),
                user.getName(),
                user.getRole(),
                user.getDepartment(),
                user.getCreatedAt(),
                user.getUpdatedAt(),
                user.getIsActive()
        );
    }
}
