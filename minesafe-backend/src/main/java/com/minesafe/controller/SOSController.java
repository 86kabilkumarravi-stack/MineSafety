package com.minesafe.controller;

import com.minesafe.dto.SOSAlertDTO;
import com.minesafe.service.SOSService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.security.Principal;
import java.util.List;

@RestController
@RequestMapping("/api/sos")
@RequiredArgsConstructor
public class SOSController {

    private final SOSService sosService;

    @GetMapping
    public ResponseEntity<List<SOSAlertDTO>> getAllSOSAlerts() {
        return ResponseEntity.ok(sosService.getAllSOSAlerts());
    }

    @GetMapping("/active")
    public ResponseEntity<List<SOSAlertDTO>> getActiveSOSAlerts() {
        return ResponseEntity.ok(sosService.getActiveSOSAlerts());
    }

    @PostMapping
    public ResponseEntity<SOSAlertDTO> triggerSOS(@RequestBody SOSAlertDTO alertDTO, Principal principal) {
        String username = principal.getName();
        return ResponseEntity.ok(sosService.triggerSOS(alertDTO, username));
    }

    @PutMapping("/{id}/status")
    public ResponseEntity<SOSAlertDTO> updateSOSStatus(@PathVariable Long id, @RequestParam String status) {
        return ResponseEntity.ok(sosService.updateSOSStatus(id, status));
    }
}
