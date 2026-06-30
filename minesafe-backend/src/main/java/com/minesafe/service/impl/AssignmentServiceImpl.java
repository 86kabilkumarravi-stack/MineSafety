package com.minesafe.service.impl;

import com.minesafe.dto.AssignmentDTO;
import com.minesafe.entity.Equipment;
import com.minesafe.entity.EquipmentAssignment;
import com.minesafe.entity.User;
import com.minesafe.exception.DuplicateResourceException;
import com.minesafe.exception.ResourceNotFoundException;
import com.minesafe.repository.AssignmentRepository;
import com.minesafe.repository.EquipmentRepository;
import com.minesafe.repository.UserRepository;
import com.minesafe.service.AssignmentService;
import lombok.RequiredArgsConstructor;
import org.modelmapper.ModelMapper;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class AssignmentServiceImpl implements AssignmentService {

    private final AssignmentRepository assignmentRepository;
    private final UserRepository userRepository;
    private final EquipmentRepository equipmentRepository;
    private final ModelMapper modelMapper;

    @Override
    public List<AssignmentDTO> getAllAssignments() {
        return assignmentRepository.findAll().stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }

    @Override
    public List<AssignmentDTO> getAssignmentsByUserId(Long userId) {
        return assignmentRepository.findByUserId(userId).stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional
    public AssignmentDTO createAssignment(AssignmentDTO assignmentDTO) {
        User user = userRepository.findById(assignmentDTO.getUserId())
                .orElseThrow(() -> new ResourceNotFoundException("User not found with id: " + assignmentDTO.getUserId()));

        Equipment equipment = equipmentRepository.findById(assignmentDTO.getEquipmentId())
                .orElseThrow(() -> new ResourceNotFoundException("Equipment not found with id: " + assignmentDTO.getEquipmentId()));

        if (!"AVAILABLE".equals(equipment.getStatus())) {
            throw new DuplicateResourceException("Equipment is currently not available (status: " + equipment.getStatus() + ")");
        }

        equipment.setStatus("ASSIGNED");
        equipmentRepository.save(equipment);

        EquipmentAssignment assignment = EquipmentAssignment.builder()
                .user(user)
                .equipment(equipment)
                .assignedDate(LocalDateTime.now())
                .status("ACTIVE")
                .remarks(assignmentDTO.getRemarks())
                .build();

        return mapToDTO(assignmentRepository.save(assignment));
    }

    @Override
    @Transactional
    public AssignmentDTO returnEquipment(Long assignmentId) {
        EquipmentAssignment assignment = assignmentRepository.findById(assignmentId)
                .orElseThrow(() -> new ResourceNotFoundException("Assignment not found with id: " + assignmentId));

        if ("RETURNED".equals(assignment.getStatus())) {
            throw new DuplicateResourceException("Equipment has already been returned for this assignment");
        }

        assignment.setReturnDate(LocalDateTime.now());
        assignment.setStatus("RETURNED");

        Equipment equipment = assignment.getEquipment();
        equipment.setStatus("AVAILABLE");
        equipmentRepository.save(equipment);

        return mapToDTO(assignmentRepository.save(assignment));
    }

    private AssignmentDTO mapToDTO(EquipmentAssignment assignment) {
        AssignmentDTO dto = modelMapper.map(assignment, AssignmentDTO.class);
        dto.setUserId(assignment.getUser().getId());
        dto.setUserName(assignment.getUser().getUsername());
        dto.setUserRealName(assignment.getUser().getName());
        dto.setEquipmentId(assignment.getEquipment().getId());
        dto.setEquipmentName(assignment.getEquipment().getName());
        dto.setEquipmentSerialNumber(assignment.getEquipment().getSerialNumber());
        return dto;
    }
}
