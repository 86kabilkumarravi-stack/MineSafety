package com.minesafe.controller;

import com.minesafe.dto.AssignmentDTO;
import com.minesafe.dto.UserDTO;
import com.minesafe.service.AssignmentService;
import com.minesafe.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.security.Principal;
import java.util.List;

@RestController
@RequestMapping("/api/assignments")
@RequiredArgsConstructor
public class AssignmentController {

    private final AssignmentService assignmentService;
    private final UserService userService;

    @GetMapping
    public ResponseEntity<List<AssignmentDTO>> getAllAssignments() {
        return ResponseEntity.ok(assignmentService.getAllAssignments());
    }

    @GetMapping("/my")
    public ResponseEntity<List<AssignmentDTO>> getMyAssignments(Principal principal) {
        String username = principal.getName();
        List<UserDTO> users = userService.getAllUsers(null);
        UserDTO current = users.stream()
                .filter(u -> u.getUsername().equals(username))
                .findFirst()
                .orElseThrow(() -> new RuntimeException("Current user not found"));
        return ResponseEntity.ok(assignmentService.getAssignmentsByUserId(current.getId()));
    }

    @PostMapping
    public ResponseEntity<AssignmentDTO> createAssignment(@RequestBody AssignmentDTO assignmentDTO) {
        return ResponseEntity.ok(assignmentService.createAssignment(assignmentDTO));
    }

    @PutMapping("/return/{id}")
    public ResponseEntity<AssignmentDTO> returnEquipment(@PathVariable Long id) {
        return ResponseEntity.ok(assignmentService.returnEquipment(id));
    }
}
