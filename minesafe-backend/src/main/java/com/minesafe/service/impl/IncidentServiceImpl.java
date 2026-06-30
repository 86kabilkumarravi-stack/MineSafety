package com.minesafe.service.impl;

import com.minesafe.dto.IncidentDTO;
import com.minesafe.entity.Incident;
import com.minesafe.entity.User;
import com.minesafe.enums.IncidentStatus;
import com.minesafe.exception.ResourceNotFoundException;
import com.minesafe.repository.IncidentRepository;
import com.minesafe.repository.UserRepository;
import com.minesafe.service.AuditLogService;
import com.minesafe.service.IncidentService;
import com.minesafe.service.NotificationService;
import lombok.RequiredArgsConstructor;
import org.modelmapper.ModelMapper;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class IncidentServiceImpl implements IncidentService {

    private final IncidentRepository incidentRepository;
    private final UserRepository userRepository;
    private final NotificationService notificationService;
    private final AuditLogService auditLogService;
    private final ModelMapper modelMapper;

    @Override
    @Transactional
    public IncidentDTO reportIncident(IncidentDTO incidentDTO, String reporterUsername, String ipAddress) {
        User reporter = userRepository.findByUsername(reporterUsername)
                .orElseThrow(() -> new ResourceNotFoundException("Reporter user not found: " + reporterUsername));

        Incident incident = Incident.builder()
                .title(incidentDTO.getTitle())
                .description(incidentDTO.getDescription())
                .location(incidentDTO.getLocation())
                .reportedBy(reporter)
                .severity(incidentDTO.getSeverity())
                .incidentDate(incidentDTO.getIncidentDate() != null ? incidentDTO.getIncidentDate() : LocalDateTime.now())
                .status(IncidentStatus.REPORTED)
                .build();

        Incident savedIncident = incidentRepository.save(incident);

        // Notify supervisors and admins
        List<User> supervisors = userRepository.findAll().stream()
                .filter(u -> u.getRole().getName().equals("ROLE_STAFF") || u.getRole().getName().equals("ROLE_ADMIN"))
                .collect(Collectors.toList());

        for (User supervisor : supervisors) {
            notificationService.sendNotification(
                    supervisor.getId(),
                    "New Incident Reported",
                    "Severity: " + incident.getSeverity().name() + " incident reported at " + incident.getLocation() + " by " + reporter.getFullName(),
                    "ALERT"
            );
        }

        // Audit Log
        auditLogService.logAction(
                "REPORT_INCIDENT",
                reporterUsername,
                "Incident",
                savedIncident.getId(),
                null,
                "Title: " + savedIncident.getTitle() + ", Severity: " + savedIncident.getSeverity().name(),
                ipAddress
        );

        return mapToDTO(savedIncident);
    }

    @Override
    public List<IncidentDTO> getIncidentsReportedByUser(String username) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new ResourceNotFoundException("User not found: " + username));
        return incidentRepository.findByReportedBy(user).stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional
    public IncidentDTO updateIncidentStatus(Long incidentId, IncidentStatus status, String supervisorUsername, String ipAddress) {
        Incident incident = incidentRepository.findById(incidentId)
                .orElseThrow(() -> new ResourceNotFoundException("Incident not found with ID: " + incidentId));

        String oldStatus = incident.getStatus().name();
        incident.setStatus(status);
        Incident updatedIncident = incidentRepository.save(incident);

        // Notify reporter
        notificationService.sendNotification(
                incident.getReportedBy().getId(),
                "Incident Status Update",
                "Your reported incident '" + incident.getTitle() + "' is now " + status.name(),
                "INFO"
        );

        // Audit Log
        auditLogService.logAction(
                "UPDATE_INCIDENT_STATUS",
                supervisorUsername,
                "Incident",
                incident.getId(),
                "status: " + oldStatus,
                "status: " + status.name(),
                ipAddress
        );

        return mapToDTO(updatedIncident);
    }

    @Override
    public List<IncidentDTO> getAllIncidents() {
        return incidentRepository.findAll().stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }

    private IncidentDTO mapToDTO(Incident incident) {
        IncidentDTO dto = modelMapper.map(incident, IncidentDTO.class);
        dto.setReportedById(incident.getReportedBy().getId());
        dto.setReportedByName(incident.getReportedBy().getFullName());
        return dto;
    }
}
