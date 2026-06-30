package com.minesafe.service;

import com.minesafe.dto.ChecklistDTO;
import java.util.List;

public interface ChecklistService {
    ChecklistDTO submitChecklist(ChecklistDTO checklistDTO, String username);
    List<ChecklistDTO> getChecklistsByWorkerId(Long workerId);
    List<ChecklistDTO> getAllChecklists();
}
