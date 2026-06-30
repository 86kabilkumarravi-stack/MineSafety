package com.minesafe.service.impl;

import com.minesafe.dto.ChecklistDTO;
import com.minesafe.entity.Checklist;
import com.minesafe.entity.User;
import com.minesafe.exception.DuplicateResourceException;
import com.minesafe.exception.ResourceNotFoundException;
import com.minesafe.repository.ChecklistRepository;
import com.minesafe.repository.UserRepository;
import com.minesafe.service.ChecklistService;
import lombok.RequiredArgsConstructor;
import org.modelmapper.ModelMapper;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ChecklistServiceImpl implements ChecklistService {

    private final ChecklistRepository checklistRepository;
    private final UserRepository userRepository;
    private final ModelMapper modelMapper;

    @Override
    public ChecklistDTO submitChecklist(ChecklistDTO checklistDTO, String username) {
        User worker = userRepository.findByUsername(username)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with username: " + username));

        LocalDate today = LocalDate.now();

        Optional<Checklist> existing = checklistRepository.findByWorkerIdAndDate(worker.getId(), today);
        if (existing.isPresent()) {
            throw new DuplicateResourceException("You have already submitted your daily checklist for today (" + today + ")");
        }

        boolean gas = Boolean.TRUE.equals(checklistDTO.getGasLevelCheck());
        boolean vent = Boolean.TRUE.equals(checklistDTO.getVentilationCheck());
        boolean ppe = Boolean.TRUE.equals(checklistDTO.getPpeCheck());
        boolean equip = Boolean.TRUE.equals(checklistDTO.getEquipmentCheck());
        boolean gear = Boolean.TRUE.equals(checklistDTO.getEmergencyGearCheck());
        
        boolean passed = gas && vent && ppe && equip && gear;

        Checklist checklist = Checklist.builder()
                .worker(worker)
                .date(today)
                .shift(checklistDTO.getShift() != null ? checklistDTO.getShift() : worker.getShift())
                .gasLevelCheck(gas)
                .ventilationCheck(vent)
                .ppeCheck(ppe)
                .equipmentCheck(equip)
                .emergencyGearCheck(gear)
                .comments(checklistDTO.getComments())
                .passed(passed)
                .build();

        return mapToDTO(checklistRepository.save(checklist));
    }

    @Override
    public List<ChecklistDTO> getChecklistsByWorkerId(Long workerId) {
        return checklistRepository.findByWorkerId(workerId).stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }

    @Override
    public List<ChecklistDTO> getAllChecklists() {
        return checklistRepository.findAll().stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }

    private ChecklistDTO mapToDTO(Checklist checklist) {
        ChecklistDTO dto = modelMapper.map(checklist, ChecklistDTO.class);
        if (checklist.getWorker() != null) {
            dto.setWorkerId(checklist.getWorker().getId());
            dto.setWorkerName(checklist.getWorker().getName());
        }
        return dto;
    }
}
