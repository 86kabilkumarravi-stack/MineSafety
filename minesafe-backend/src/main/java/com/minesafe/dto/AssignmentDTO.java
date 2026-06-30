package com.minesafe.dto;

import lombok.Data;
import java.time.LocalDateTime;

@Data
public class AssignmentDTO {
    private Long id;
    private Long userId;
    private String userName;
    private String userRealName;
    private Long equipmentId;
    private String equipmentName;
    private String equipmentSerialNumber;
    private LocalDateTime assignedDate;
    private LocalDateTime returnDate;
    private String status; // ACTIVE, RETURNED
    private String remarks;
}
