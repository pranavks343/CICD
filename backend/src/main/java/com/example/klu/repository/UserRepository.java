package com.example.klu.repository;

import com.example.klu.model.Role;
import com.example.klu.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface UserRepository extends JpaRepository<User, Long> {
    
    Optional<User> findByEmail(String email);
    
    List<User> findByRole(Role role);
    
    List<User> findByIsActiveTrue();
    
    List<User> findByRoleAndIsActiveTrue(Role role);
    
    @Query("SELECT u FROM User u WHERE u.role = :role AND u.isActive = true ORDER BY u.name ASC")
    List<User> findActiveUsersByRole(@Param("role") Role role);
    
    @Query("SELECT u FROM User u WHERE u.isActive = true ORDER BY u.createdAt DESC")
    List<User> findAllActiveUsersOrderByCreatedDate();
    
    boolean existsByEmail(String email);
    
    long countByRole(Role role);
    
    long countByIsActiveTrue();
}
