package com.minesafe.service;

import com.minesafe.dto.DashboardDTO;

public interface DashboardService {
    DashboardDTO getAdminDashboard();
    DashboardDTO getStaffDashboard();
    DashboardDTO getWorkerDashboard(String username);
}
