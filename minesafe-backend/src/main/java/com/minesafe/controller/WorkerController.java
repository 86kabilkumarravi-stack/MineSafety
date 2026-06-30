package com.minesafe.controller;

import com.minesafe.dto.IncidentDTO;
import com.minesafe.dto.NotificationDTO;
import com.minesafe.dto.SafetyReportDTO;
import com.minesafe.dto.TaskDTO;
import com.minesafe.enums.TaskStatus;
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
@RequestMapping("/api/worker")
@PreAuthorize("hasRole('WORKER')")
@RequiredArgsConstructor
public class WorkerController {

    private final TaskService taskService;
    private final IncidentService incidentService;
    private final SafetyReportService safetyReportService;
    private final NotificationService notificationService;

    @GetMapping("/tasks")
    public ResponseEntity<List<TaskDTO>> getAssignedTasks(Principal principal) {
        return ResponseEntity.ok(taskService.getTasksForWorker(principal.getName()));
    }

    @PutMapping("/tasks/{id}/status")
    public ResponseEntity<TaskDTO> updateTaskStatus(
            @PathVariable Long id,
            @RequestParam TaskStatus status,
            Principal principal,
            HttpServletRequest request) {
        String ip = request.getRemoteAddr();
        return ResponseEntity.ok(taskService.updateTaskStatus(id, status, principal.getName(), ip));
    }

    @PostMapping("/incidents")
    public ResponseEntity<IncidentDTO> reportIncident(
            @Valid @RequestBody IncidentDTO incidentDTO,
            Principal principal,
            HttpServletRequest request) {
        String ip = request.getRemoteAddr();
        return ResponseEntity.ok(incidentService.reportIncident(incidentDTO, principal.getName(), ip));
    }

    @GetMapping("/incidents")
    public ResponseEntity<List<IncidentDTO>> getMyIncidents(Principal principal) {
        return ResponseEntity.ok(incidentService.getIncidentsReportedByUser(principal.getName()));
    }

    @PostMapping("/reports")
    public ResponseEntity<SafetyReportDTO> submitSafetyReport(
            @Valid @RequestBody SafetyReportDTO reportDTO,
            Principal principal,
            HttpServletRequest request) {
        String ip = request.getRemoteAddr();
        return ResponseEntity.ok(safetyReportService.submitReport(reportDTO, principal.getName(), ip));
    }

    @GetMapping("/reports")
    public ResponseEntity<List<SafetyReportDTO>> getMyReports(Principal principal) {
        return ResponseEntity.ok(safetyReportService.getReportsForWorker(principal.getName()));
    }

    @GetMapping("/notifications")
    public ResponseEntity<List<NotificationDTO>> getMyNotifications(Principal principal) {
        return ResponseEntity.ok(notificationService.getUserNotifications(principal.getName()));
    }

    @PutMapping("/notifications/{id}/read")
    public ResponseEntity<Void> markNotificationAsRead(@PathVariable Long id) {
        notificationService.markAsRead(id);
        return ResponseEntity.ok().build();
    }
}
