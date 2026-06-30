package com.minesafe.dto;

import lombok.Data;
import java.time.LocalDateTime;

@Data
public class HazardDTO {
    private Long id;
    private String title;
    private String description;
    private String location;
    private String severity; // LOW, MEDIUM, HIGH, CRITICAL
    private String status; // REPORTED, UNDER_REVIEW, RESOLVED
    private Long reportedById;
    private String reportedByName;
    private LocalDateTime reportedDate;
    private String remarks;
}
