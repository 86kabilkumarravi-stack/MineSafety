package com.minesafe.service.impl;

import com.minesafe.dto.SafetyReportDTO;
import com.minesafe.entity.SafetyReport;
import com.minesafe.entity.User;
import com.minesafe.enums.ReportStatus;
import com.minesafe.exception.ResourceNotFoundException;
import com.minesafe.repository.SafetyReportRepository;
import com.minesafe.repository.UserRepository;
import com.minesafe.service.AuditLogService;
import com.minesafe.service.NotificationService;
import com.minesafe.service.SafetyReportService;
import lombok.RequiredArgsConstructor;
import org.modelmapper.ModelMapper;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class SafetyReportServiceImpl implements SafetyReportService {

    private final SafetyReportRepository safetyReportRepository;
    private final UserRepository userRepository;
    private final NotificationService notificationService;
    private final AuditLogService auditLogService;
    private final ModelMapper modelMapper;

    @Override
    @Transactional
    public SafetyReportDTO submitReport(SafetyReportDTO reportDTO, String workerUsername, String ipAddress) {
        User worker = userRepository.findByUsername(workerUsername)
                .orElseThrow(() -> new ResourceNotFoundException("Worker user not found: " + workerUsername));

        SafetyReport report = SafetyReport.builder()
                .title(reportDTO.getTitle())
                .description(reportDTO.getDescription())
                .submittedBy(worker)
                .status(ReportStatus.SUBMITTED)
                .build();

        SafetyReport savedReport = safetyReportRepository.save(report);

        // Notify supervisors
        List<User> supervisors = userRepository.findAll().stream()
                .filter(u -> u.getRole().getName().equals("ROLE_STAFF"))
                .collect(Collectors.toList());

        for (User supervisor : supervisors) {
            notificationService.sendNotification(
                    supervisor.getId(),
                    "New Safety Report Submitted",
                    "Safety checklist report '" + report.getTitle() + "' was submitted by " + worker.getFullName(),
                    "INFO"
            );
        }

        // Audit Log
        auditLogService.logAction(
                "SUBMIT_SAFETY_REPORT",
                workerUsername,
                "SafetyReport",
                savedReport.getId(),
                null,
                "Title: " + savedReport.getTitle(),
                ipAddress
        );

        return mapToDTO(savedReport);
    }

    @Override
    public List<SafetyReportDTO> getReportsForWorker(String workerUsername) {
        User worker = userRepository.findByUsername(workerUsername)
                .orElseThrow(() -> new ResourceNotFoundException("Worker not found: " + workerUsername));
        return safetyReportRepository.findBySubmittedBy(worker).stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional
    public SafetyReportDTO checkReport(Long reportId, SafetyReportDTO reviewDTO, String supervisorUsername, String ipAddress) {
        SafetyReport report = safetyReportRepository.findById(reportId)
                .orElseThrow(() -> new ResourceNotFoundException("Safety report not found with ID: " + reportId));

        User supervisor = userRepository.findByUsername(supervisorUsername)
                .orElseThrow(() -> new ResourceNotFoundException("Supervisor not found: " + supervisorUsername));

        String oldStatus = report.getStatus().name();
        report.setCheckedBy(supervisor);
        report.setStatus(reviewDTO.getStatus());
        report.setFindings(reviewDTO.getFindings());
        report.setRecommendation(reviewDTO.getRecommendation());

        SafetyReport updatedReport = safetyReportRepository.save(report);

        // Notify worker
        notificationService.sendNotification(
                report.getSubmittedBy().getId(),
                "Safety Report Reviewed",
                "Your safety report '" + report.getTitle() + "' has been " + report.getStatus().name() + " by supervisor " + supervisor.getFullName(),
                "INFO"
        );

        // Audit Log
        auditLogService.logAction(
                "REVIEW_SAFETY_REPORT",
                supervisorUsername,
                "SafetyReport",
                report.getId(),
                "status: " + oldStatus,
                "status: " + report.getStatus().name() + ", Findings: " + report.getFindings(),
                ipAddress
        );

        return mapToDTO(updatedReport);
    }

    @Override
    public List<SafetyReportDTO> getAllReports() {
        return safetyReportRepository.findAll().stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }

    private SafetyReportDTO mapToDTO(SafetyReport report) {
        SafetyReportDTO dto = modelMapper.map(report, SafetyReportDTO.class);
        dto.setSubmittedById(report.getSubmittedBy().getId());
        dto.setSubmittedByName(report.getSubmittedBy().getFullName());
        if (report.getCheckedBy() != null) {
            dto.setCheckedById(report.getCheckedBy().getId());
            dto.setCheckedByName(report.getCheckedBy().getFullName());
        }
        return dto;
    }
}
