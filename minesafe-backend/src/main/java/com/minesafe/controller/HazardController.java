package com.minesafe.controller;

import com.minesafe.dto.HazardDTO;
import com.minesafe.service.HazardService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.security.Principal;
import java.util.List;

@RestController
@RequestMapping("/api/hazards")
@RequiredArgsConstructor
public class HazardController {

    private final HazardService hazardService;

    @GetMapping
    public ResponseEntity<List<HazardDTO>> getAllHazards() {
        return ResponseEntity.ok(hazardService.getAllHazards());
    }

    @PostMapping
    public ResponseEntity<HazardDTO> createHazard(@RequestBody HazardDTO hazardDTO, Principal principal) {
        String username = principal.getName();
        return ResponseEntity.ok(hazardService.createHazard(hazardDTO, username));
    }

    @PutMapping("/{id}")
    public ResponseEntity<HazardDTO> updateHazard(@PathVariable Long id, @RequestBody HazardDTO hazardDTO) {
        return ResponseEntity.ok(hazardService.updateHazard(id, hazardDTO));
    }
}
