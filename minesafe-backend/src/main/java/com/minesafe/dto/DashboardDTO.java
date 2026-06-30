package com.minesafe.dto;

import lombok.Data;
import java.util.List;

@Data
public class DashboardDTO {
    // Admin stats
    private Long totalStaff;
    private Long totalWorkers;
    private Long activeSOSCount;
    
    // Staff stats
    private Long totalEquipment;
    private Long availableEquipment;
    private Long assignedEquipment;
    private Long underMaintenance;
    private Long pendingHazardsCount;
    private Long pendingChecklistsCount;
    
    // Worker stats
    private Long myAssignedEquipmentCount;
    private Boolean submittedChecklistToday;
    private Long watchVideosCount;
    private Long reportedHazardsCount;
    
    // Recent items
    private List<HazardDTO> recentHazards;
    private List<SOSAlertDTO> recentSOSAlerts;
    private List<ChecklistDTO> recentChecklists;
}
