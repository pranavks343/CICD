package com.example.klu.config;

import com.example.klu.model.Role;
import com.example.klu.model.User;
import com.example.klu.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
public class DataInitializer implements CommandLineRunner {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) throws Exception {
        // Initialize users if they don't exist
        if (userRepository.count() == 0) {
            createInitialUsers();
        }
    }

    private void createInitialUsers() {
        // Create Admin user
        if (!userRepository.existsByEmail("admin@healthvault.com")) {
            User admin = new User(
                "admin@healthvault.com",
                passwordEncoder.encode("password123"),
                "Admin Michael Smith",
                Role.ADMIN,
                "Administration"
            );
            userRepository.save(admin);
            System.out.println("Created admin user: admin@healthvault.com");
        }

        // Create Doctor user
        if (!userRepository.existsByEmail("doctor@healthvault.com")) {
            User doctor = new User(
                "doctor@healthvault.com",
                passwordEncoder.encode("password123"),
                "Dr. Sarah Johnson",
                Role.DOCTOR,
                "Internal Medicine"
            );
            userRepository.save(doctor);
            System.out.println("Created doctor user: doctor@healthvault.com");
        }

        // Create Nurse user
        if (!userRepository.existsByEmail("nurse@healthvault.com")) {
            User nurse = new User(
                "nurse@healthvault.com",
                passwordEncoder.encode("password123"),
                "Nurse Emily Davis",
                Role.NURSE,
                "Emergency Care"
            );
            userRepository.save(nurse);
            System.out.println("Created nurse user: nurse@healthvault.com");
        }

        // Create additional test users
        createAdditionalTestUsers();
    }

    private void createAdditionalTestUsers() {
        // Additional doctors
        if (!userRepository.existsByEmail("doctor2@healthvault.com")) {
            User doctor2 = new User(
                "doctor2@healthvault.com",
                passwordEncoder.encode("password123"),
                "Dr. James Wilson",
                Role.DOCTOR,
                "Cardiology"
            );
            userRepository.save(doctor2);
        }

        if (!userRepository.existsByEmail("doctor3@healthvault.com")) {
            User doctor3 = new User(
                "doctor3@healthvault.com",
                passwordEncoder.encode("password123"),
                "Dr. Lisa Chen",
                Role.DOCTOR,
                "Pediatrics"
            );
            userRepository.save(doctor3);
        }

        // Additional nurses
        if (!userRepository.existsByEmail("nurse2@healthvault.com")) {
            User nurse2 = new User(
                "nurse2@healthvault.com",
                passwordEncoder.encode("password123"),
                "Nurse Robert Brown",
                Role.NURSE,
                "Intensive Care Unit"
            );
            userRepository.save(nurse2);
        }

        if (!userRepository.existsByEmail("nurse3@healthvault.com")) {
            User nurse3 = new User(
                "nurse3@healthvault.com",
                passwordEncoder.encode("password123"),
                "Nurse Maria Garcia",
                Role.NURSE,
                "Surgery"
            );
            userRepository.save(nurse3);
        }

        // Additional admin
        if (!userRepository.existsByEmail("admin2@healthvault.com")) {
            User admin2 = new User(
                "admin2@healthvault.com",
                passwordEncoder.encode("password123"),
                "Admin Jennifer Taylor",
                Role.ADMIN,
                "IT Administration"
            );
            userRepository.save(admin2);
        }

        System.out.println("Created additional test users");
    }
}
