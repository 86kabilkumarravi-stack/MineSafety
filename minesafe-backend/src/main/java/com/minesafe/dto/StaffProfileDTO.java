package com.minesafe.dto;

import lombok.Data;

@Data
public class StaffProfileDTO {
    private Long id;
    private String department;
    private String supervisorLevel;
    private String officeLocation;
}
