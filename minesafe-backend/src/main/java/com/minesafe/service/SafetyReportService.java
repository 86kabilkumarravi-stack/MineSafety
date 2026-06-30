package com.minesafe.service;

import com.minesafe.dto.SafetyReportDTO;
import java.util.List;

public interface SafetyReportService {
    SafetyReportDTO submitReport(SafetyReportDTO reportDTO, String workerUsername, String ipAddress);
    List<SafetyReportDTO> getReportsForWorker(String workerUsername);
    SafetyReportDTO checkReport(Long reportId, SafetyReportDTO reviewDTO, String supervisorUsername, String ipAddress);
    List<SafetyReportDTO> getAllReports();
}
