package com.minesafe.controller;

import com.minesafe.dto.DashboardDTO;
import com.minesafe.service.DashboardService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.security.Principal;

@RestController
@RequestMapping("/api/dashboard")
@RequiredArgsConstructor
public class DashboardController {

    private final DashboardService dashboardService;

    @GetMapping("/admin")
    public ResponseEntity<DashboardDTO> getAdminDashboard() {
        return ResponseEntity.ok(dashboardService.getAdminDashboard());
    }

    @GetMapping("/staff")
    public ResponseEntity<DashboardDTO> getStaffDashboard() {
        return ResponseEntity.ok(dashboardService.getStaffDashboard());
    }

    @GetMapping("/worker")
    public ResponseEntity<DashboardDTO> getWorkerDashboard(Principal principal) {
        String username = principal.getName();
        return ResponseEntity.ok(dashboardService.getWorkerDashboard(username));
    }
}
