package com.minesafe.controller;

import com.minesafe.dto.ChecklistDTO;
import com.minesafe.service.ChecklistService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.security.Principal;
import java.util.List;

@RestController
@RequestMapping("/api/checklists")
@RequiredArgsConstructor
public class ChecklistController {

    private final ChecklistService checklistService;

    @GetMapping
    public ResponseEntity<List<ChecklistDTO>> getAllChecklists() {
        return ResponseEntity.ok(checklistService.getAllChecklists());
    }

    @PostMapping
    public ResponseEntity<ChecklistDTO> submitChecklist(@RequestBody ChecklistDTO checklistDTO, Principal principal) {
        String username = principal.getName();
        return ResponseEntity.ok(checklistService.submitChecklist(checklistDTO, username));
    }

    @GetMapping("/{workerId}")
    public ResponseEntity<List<ChecklistDTO>> getChecklistsByWorkerId(@PathVariable Long workerId) {
        return ResponseEntity.ok(checklistService.getChecklistsByWorkerId(workerId));
    }
}
