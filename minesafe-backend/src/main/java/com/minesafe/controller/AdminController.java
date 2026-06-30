package com.minesafe.controller;

import com.minesafe.dto.AuditLogDTO;
import com.minesafe.dto.RegisterRequest;
import com.minesafe.dto.UserDTO;
import com.minesafe.service.AuditLogService;
import com.minesafe.service.UserService;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import java.security.Principal;
import java.util.List;

@RestController
@RequestMapping("/api/admin")
@PreAuthorize("hasRole('ADMIN')")
@RequiredArgsConstructor
public class AdminController {

    private final UserService userService;
    private final AuditLogService auditLogService;

    @PostMapping("/users")
    public ResponseEntity<UserDTO> createUser(
            @Valid @RequestBody RegisterRequest request,
            Principal principal,
            HttpServletRequest httpServletRequest) {
        String ip = httpServletRequest.getRemoteAddr();
        UserDTO userDTO = userService.createUser(request);
        
        auditLogService.logAction(
                "ADMIN_CREATE_USER",
                principal.getName(),
                "User",
                userDTO.getId(),
                null,
                "Username: " + userDTO.getUsername() + ", Role: " + request.getRole(),
                ip
        );
        
        return ResponseEntity.ok(userDTO);
    }

    @GetMapping("/users")
    public ResponseEntity<List<UserDTO>> getAllUsers(@RequestParam(required = false) String role) {
        return ResponseEntity.ok(userService.getAllUsers(role));
    }

    @PutMapping("/users/{id}")
    public ResponseEntity<UserDTO> updateUser(
            @PathVariable Long id,
            @RequestBody UserDTO userDTO,
            Principal principal,
            HttpServletRequest httpServletRequest) {
        String ip = httpServletRequest.getRemoteAddr();
        
        // Fetch old user details for audit logs
        UserDTO oldUser = userService.getUserById(id);
        UserDTO updatedUser = userService.updateUser(id, userDTO);
        
        auditLogService.logAction(
                "ADMIN_UPDATE_USER",
                principal.getName(),
                "User",
                id,
                "Username: " + oldUser.getUsername() + ", Active: " + oldUser.getIsActive(),
                "Username: " + updatedUser.getUsername() + ", Active: " + updatedUser.getIsActive(),
                ip
        );
        
        return ResponseEntity.ok(updatedUser);
    }

    @DeleteMapping("/users/{id}")
    public ResponseEntity<Void> deleteUser(
            @PathVariable Long id,
            Principal principal,
            HttpServletRequest httpServletRequest) {
        String ip = httpServletRequest.getRemoteAddr();
        UserDTO oldUser = userService.getUserById(id);
        userService.deleteUser(id);
        
        auditLogService.logAction(
                "ADMIN_DELETE_USER",
                principal.getName(),
                "User",
                id,
                "Username: " + oldUser.getUsername(),
                null,
                ip
        );
        
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/audit-logs")
    public ResponseEntity<List<AuditLogDTO>> getAuditLogs() {
        return ResponseEntity.ok(auditLogService.getAllLogs());
    }
}
