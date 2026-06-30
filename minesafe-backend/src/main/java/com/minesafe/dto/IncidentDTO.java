package com.minesafe.dto;

import com.minesafe.enums.IncidentStatus;
import com.minesafe.enums.SeverityLevel;
import lombok.Data;
import java.time.LocalDateTime;

@Data
public class IncidentDTO {
    private Long id;
    private String title;
    private String description;
    private String location;
    private Long reportedById;
    private String reportedByName;
    private SeverityLevel severity;
    private IncidentStatus status;
    private LocalDateTime incidentDate;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
