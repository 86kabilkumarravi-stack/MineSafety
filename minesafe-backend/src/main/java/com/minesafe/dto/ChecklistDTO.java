package com.minesafe.dto;

import lombok.Data;
import java.time.LocalDate;

@Data
public class ChecklistDTO {
    private Long id;
    private Long workerId;
    private String workerName;
    private LocalDate date;
    private String shift;
    private Boolean gasLevelCheck;
    private Boolean ventilationCheck;
    private Boolean ppeCheck;
    private Boolean equipmentCheck;
    private Boolean emergencyGearCheck;
    private String comments;
    private Boolean passed;
}
