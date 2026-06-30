package com.minesafe.service;

import com.minesafe.dto.IncidentDTO;
import com.minesafe.enums.IncidentStatus;
import java.util.List;

public interface IncidentService {
    IncidentDTO reportIncident(IncidentDTO incidentDTO, String reporterUsername, String ipAddress);
    List<IncidentDTO> getIncidentsReportedByUser(String username);
    IncidentDTO updateIncidentStatus(Long incidentId, IncidentStatus status, String supervisorUsername, String ipAddress);
    List<IncidentDTO> getAllIncidents();
}
