package com.minesafe.dto;

import lombok.Data;
import java.time.LocalDate;

@Data
public class WorkerProfileDTO {
    private Long id;
    private String department;
    private String certificationStatus;
    private Integer experienceYears;
    private String emergencyContactName;
    private String emergencyContactPhone;
    private LocalDate lastHealthCheckDate;
}
