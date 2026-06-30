package com.minesafe.service.impl;

import com.minesafe.dto.*;
import com.minesafe.entity.Checklist;
import com.minesafe.entity.User;
import com.minesafe.exception.ResourceNotFoundException;
import com.minesafe.repository.*;
import com.minesafe.service.DashboardService;
import lombok.RequiredArgsConstructor;
import org.modelmapper.ModelMapper;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class DashboardServiceImpl implements DashboardService {

    private final UserRepository userRepository;
    private final EquipmentRepository equipmentRepository;
    private final AssignmentRepository assignmentRepository;
    private final VideoRepository videoRepository;
    private final HazardRepository hazardRepository;
    private final ChecklistRepository checklistRepository;
    private final SOSRepository sosRepository;
    private final ModelMapper modelMapper;

    @Override
    public DashboardDTO getAdminDashboard() {
        DashboardDTO dto = new DashboardDTO();
        
        dto.setTotalStaff((long) userRepository.findByRoleName("ROLE_STAFF").size());
        dto.setTotalWorkers((long) userRepository.findByRoleName("ROLE_WORKER").size());
        dto.setActiveSOSCount((long) sosRepository.findByStatus("ACTIVE").size());
        dto.setTotalEquipment(equipmentRepository.count());
        
        dto.setRecentHazards(getRecentHazardsList());
        dto.setRecentSOSAlerts(getRecentSOSAlertsList());
        dto.setRecentChecklists(getRecentChecklistsList());

        return dto;
    }

    @Override
    public DashboardDTO getStaffDashboard() {
        DashboardDTO dto = new DashboardDTO();
        
        long total = equipmentRepository.count();
        long assigned = assignmentRepository.findByStatus("ACTIVE").size();
        long maintenance = equipmentRepository.findAll().stream()
                .filter(e -> "UNDER_MAINTENANCE".equals(e.getStatus()))
                .count();
        long available = total - assigned - maintenance;
        if (available < 0) available = 0;

        dto.setTotalEquipment(total);
        dto.setAssignedEquipment(assigned);
        dto.setUnderMaintenance(maintenance);
        dto.setAvailableEquipment(available);

        dto.setPendingHazardsCount(hazardRepository.findAll().stream()
                .filter(h -> !"RESOLVED".equals(h.getStatus()))
                .count());

        dto.setPendingChecklistsCount(checklistRepository.findAll().stream()
                .filter(c -> !c.getPassed())
                .count());

        dto.setActiveSOSCount((long) sosRepository.findByStatus("ACTIVE").size());

        dto.setRecentHazards(getRecentHazardsList());
        dto.setRecentSOSAlerts(getRecentSOSAlertsList());
        dto.setRecentChecklists(getRecentChecklistsList());

        return dto;
    }

    @Override
    public DashboardDTO getWorkerDashboard(String username) {
        User worker = userRepository.findByUsername(username)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with username: " + username));

        DashboardDTO dto = new DashboardDTO();
        
        dto.setMyAssignedEquipmentCount((long) assignmentRepository.findByUserIdAndStatus(worker.getId(), "ACTIVE").size());
        
        Optional<Checklist> daily = checklistRepository.findByWorkerIdAndDate(worker.getId(), LocalDate.now());
        dto.setSubmittedChecklistToday(daily.isPresent());

        dto.setWatchVideosCount(videoRepository.count());
        dto.setReportedHazardsCount((long) hazardRepository.findByReportedById(worker.getId()).size());
        
        dto.setRecentHazards(getRecentHazardsList());
        dto.setRecentSOSAlerts(getRecentSOSAlertsList());

        return dto;
    }

    private List<HazardDTO> getRecentHazardsList() {
        return hazardRepository.findAll().stream()
                .sorted((a, b) -> b.getReportedDate().compareTo(a.getReportedDate()))
                .limit(5)
                .map(this::mapHazardToDTO)
                .collect(Collectors.toList());
    }

    private List<SOSAlertDTO> getRecentSOSAlertsList() {
        return sosRepository.findAll().stream()
                .sorted((a, b) -> b.getAlertTime().compareTo(a.getAlertTime()))
                .limit(5)
                .map(this::mapSOSToDTO)
                .collect(Collectors.toList());
    }

    private List<ChecklistDTO> getRecentChecklistsList() {
        return checklistRepository.findAll().stream()
                .sorted((a, b) -> b.getDate().compareTo(a.getDate()))
                .limit(5)
                .map(this::mapChecklistToDTO)
                .collect(Collectors.toList());
    }

    private HazardDTO mapHazardToDTO(com.minesafe.entity.Hazard hazard) {
        HazardDTO dto = modelMapper.map(hazard, HazardDTO.class);
        if (hazard.getReportedBy() != null) {
            dto.setReportedById(hazard.getReportedBy().getId());
            dto.setReportedByName(hazard.getReportedBy().getName());
        }
        return dto;
    }

    private SOSAlertDTO mapSOSToDTO(com.minesafe.entity.SOSAlert alert) {
        SOSAlertDTO dto = modelMapper.map(alert, SOSAlertDTO.class);
        if (alert.getWorker() != null) {
            dto.setWorkerId(alert.getWorker().getId());
            dto.setWorkerName(alert.getWorker().getName());
            dto.setWorkerContactNumber(alert.getWorker().getContactNumber());
        }
        return dto;
    }

    private ChecklistDTO mapChecklistToDTO(Checklist checklist) {
        ChecklistDTO dto = modelMapper.map(checklist, ChecklistDTO.class);
        if (checklist.getWorker() != null) {
            dto.setWorkerId(checklist.getWorker().getId());
            dto.setWorkerName(checklist.getWorker().getName());
        }
        return dto;
    }
}
