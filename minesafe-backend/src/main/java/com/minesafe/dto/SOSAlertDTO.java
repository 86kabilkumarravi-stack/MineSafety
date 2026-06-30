package com.minesafe.dto;

import lombok.Data;
import java.time.LocalDateTime;

@Data
public class SOSAlertDTO {
    private Long id;
    private Long workerId;
    private String workerName;
    private String workerContactNumber;
    private LocalDateTime alertTime;
    private String location;
    private String status; // ACTIVE, ACKNOWLEDGED, RESOLVED
    private String message;
}
