package com.minesafe.service;

import com.minesafe.dto.SOSAlertDTO;
import java.util.List;

public interface SOSService {
    SOSAlertDTO triggerSOS(SOSAlertDTO alertDTO, String username);
    List<SOSAlertDTO> getActiveSOSAlerts();
    List<SOSAlertDTO> getAllSOSAlerts();
    SOSAlertDTO updateSOSStatus(Long id, String status);
}
