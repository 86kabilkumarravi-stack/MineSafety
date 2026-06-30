package com.minesafe.service;

import com.minesafe.dto.HazardDTO;
import java.util.List;

public interface HazardService {
    List<HazardDTO> getAllHazards();
    List<HazardDTO> getHazardsByReporterId(Long reporterId);
    HazardDTO createHazard(HazardDTO hazardDTO, String username);
    HazardDTO updateHazard(Long id, HazardDTO hazardDTO);
}
