package com.minesafe.controller;

import com.minesafe.dto.IncidentDTO;
import com.minesafe.dto.NotificationDTO;
import com.minesafe.dto.SafetyReportDTO;
import com.minesafe.dto.TaskDTO;
import com.minesafe.enums.IncidentStatus;
import com.minesafe.service.IncidentService;
import com.minesafe.service.NotificationService;
import com.minesafe.service.SafetyReportService;
import com.minesafe.service.TaskService;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import java.security.Principal;
import java.util.List;

@RestController
@RequestMapping("/api/staff")
@PreAuthorize("hasRole('STAFF') or hasRole('ADMIN')")
@RequiredArgsConstructor
public class StaffController {

    private final TaskService taskService;
    private final IncidentService incidentService;
    private final SafetyReportService safetyReportService;
    private final NotificationService notificationService;

    @PostMapping("/tasks")
    public ResponseEntity<TaskDTO> assignTask(
            @Valid @RequestBody TaskDTO taskDTO,
            Principal principal,
            HttpServletRequest request) {
        String ip = request.getRemoteAddr();
        return ResponseEntity.ok(taskService.createTask(taskDTO, principal.getName(), ip));
    }

    @GetMapping("/tasks")
    public ResponseEntity<List<TaskDTO>> getSupervisedTasks(Principal principal) {
        return ResponseEntity.ok(taskService.getTasksCreatedBySupervisor(principal.getName()));
    }

    @PutMapping("/incidents/{id}/status")
    public ResponseEntity<IncidentDTO> updateIncidentStatus(
            @PathVariable Long id,
            @RequestParam IncidentStatus status,
            Principal principal,
            HttpServletRequest request) {
        String ip = request.getRemoteAddr();
        return ResponseEntity.ok(incidentService.updateIncidentStatus(id, status, principal.getName(), ip));
    }

    @GetMapping("/incidents")
    public ResponseEntity<List<IncidentDTO>> getAllIncidents() {
        return ResponseEntity.ok(incidentService.getAllIncidents());
    }

    @PutMapping("/reports/{id}/check")
    public ResponseEntity<SafetyReportDTO> reviewSafetyReport(
            @PathVariable Long id,
            @RequestBody SafetyReportDTO reviewDTO,
            Principal principal,
            HttpServletRequest request) {
        String ip = request.getRemoteAddr();
        return ResponseEntity.ok(safetyReportService.checkReport(id, reviewDTO, principal.getName(), ip));
    }

    @GetMapping("/reports")
    public ResponseEntity<List<SafetyReportDTO>> getAllReports() {
        return ResponseEntity.ok(safetyReportService.getAllReports());
    }

    @GetMapping("/notifications")
    public ResponseEntity<List<NotificationDTO>> getMyNotifications(Principal principal) {
        return ResponseEntity.ok(notificationService.getUserNotifications(principal.getName()));
    }
}
