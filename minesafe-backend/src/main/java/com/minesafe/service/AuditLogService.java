package com.minesafe.service;

import com.minesafe.dto.AuditLogDTO;
import java.util.List;

public interface AuditLogService {
    void logAction(String action, String performedBy, String entityName, Long entityId, String oldValue, String newValue, String ipAddress);
    List<AuditLogDTO> getAllLogs();
}
