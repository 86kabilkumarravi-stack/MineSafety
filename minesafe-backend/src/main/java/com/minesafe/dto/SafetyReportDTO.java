package com.minesafe.dto;

import com.minesafe.enums.ReportStatus;
import lombok.Data;
import java.time.LocalDateTime;

@Data
public class SafetyReportDTO {
    private Long id;
    private String title;
    private String description;
    private Long submittedById;
    private String submittedByName;
    private Long checkedById;
    private String checkedByName;
    private ReportStatus status;
    private String findings;
    private String recommendation;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
