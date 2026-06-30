package com.minesafe.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class EquipmentDTO {
    private Long id;

    @NotBlank(message = "Name is required")
    private String name;

    private String type;

    @NotBlank(message = "Serial number is required")
    private String serialNumber;

    @NotBlank(message = "Status is required")
    private String status; // AVAILABLE, ASSIGNED, UNDER_MAINTENANCE

    private String condition; // GOOD, FAULTY, NEEDS_SERVICE
}
