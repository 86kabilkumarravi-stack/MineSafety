package com.minesafe.service;

import com.minesafe.dto.AssignmentDTO;
import java.util.List;

public interface AssignmentService {
    List<AssignmentDTO> getAllAssignments();
    List<AssignmentDTO> getAssignmentsByUserId(Long userId);
    AssignmentDTO createAssignment(AssignmentDTO assignmentDTO);
    AssignmentDTO returnEquipment(Long assignmentId);
}
