package com.minesafe.dto;

import lombok.Data;

@Data
public class UserDTO {
    private Long id;
    private String username;
    private String email;
    private String roleName;
    private String name;
    private String fullName;
    private String contactNumber;
    private String designation;
    private String shift;
    private String status;
    private Boolean isActive;
    private java.time.LocalDateTime createdAt;
    private java.time.LocalDateTime updatedAt;
}
