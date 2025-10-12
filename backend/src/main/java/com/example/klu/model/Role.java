package com.example.klu.model;

import com.fasterxml.jackson.annotation.JsonCreator;
import com.fasterxml.jackson.annotation.JsonValue;

public enum Role {
    ADMIN("admin"),
    DOCTOR("doctor"),
    NURSE("nurse");

    private final String value;

    Role(String value) {
        this.value = value;
    }

    @JsonValue
    public String getValue() {
        return value;
    }

    @JsonCreator
    public static Role fromString(String role) {
        if (role == null) {
            throw new IllegalArgumentException("Role cannot be null");
        }
        
        for (Role r : Role.values()) {
            // Match against both the enum name (DOCTOR) and value (doctor)
            if (r.name().equalsIgnoreCase(role) || r.value.equalsIgnoreCase(role)) {
                return r;
            }
        }
        throw new IllegalArgumentException("Unknown role: " + role);
    }

    @Override
    public String toString() {
        return value;
    }
}
