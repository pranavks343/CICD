package com.example.klu.model;

public enum Role {
    ADMIN("admin"),
    DOCTOR("doctor"),
    NURSE("nurse");

    private final String value;

    Role(String value) {
        this.value = value;
    }

    public String getValue() {
        return value;
    }

    public static Role fromString(String role) {
        for (Role r : Role.values()) {
            if (r.value.equalsIgnoreCase(role)) {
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
