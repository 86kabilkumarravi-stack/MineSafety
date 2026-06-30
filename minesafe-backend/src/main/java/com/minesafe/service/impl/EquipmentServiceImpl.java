package com.minesafe.service.impl;

import com.minesafe.dto.EquipmentDTO;
import com.minesafe.entity.Equipment;
import com.minesafe.exception.DuplicateResourceException;
import com.minesafe.exception.ResourceNotFoundException;
import com.minesafe.repository.EquipmentRepository;
import com.minesafe.service.EquipmentService;
import lombok.RequiredArgsConstructor;
import org.modelmapper.ModelMapper;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class EquipmentServiceImpl implements EquipmentService {

    private final EquipmentRepository equipmentRepository;
    private final ModelMapper modelMapper;

    @Override
    public List<EquipmentDTO> getAllEquipment() {
        return equipmentRepository.findAll().stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }

    @Override
    public EquipmentDTO getEquipmentById(Long id) {
        Equipment equipment = equipmentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Equipment not found with id: " + id));
        return mapToDTO(equipment);
    }

    @Override
    public EquipmentDTO createEquipment(EquipmentDTO equipmentDTO) {
        if (equipmentRepository.existsBySerialNumber(equipmentDTO.getSerialNumber())) {
            throw new DuplicateResourceException("SerialNumber is already registered");
        }
        Equipment equipment = modelMapper.map(equipmentDTO, Equipment.class);
        if (equipment.getStatus() == null) {
            equipment.setStatus("AVAILABLE");
        }
        return mapToDTO(equipmentRepository.save(equipment));
    }

    @Override
    public EquipmentDTO updateEquipment(Long id, EquipmentDTO equipmentDTO) {
        Equipment equipment = equipmentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Equipment not found with id: " + id));

        if (equipmentDTO.getSerialNumber() != null && !equipmentDTO.getSerialNumber().equals(equipment.getSerialNumber())) {
            if (equipmentRepository.existsBySerialNumber(equipmentDTO.getSerialNumber())) {
                throw new DuplicateResourceException("SerialNumber is already registered");
            }
            equipment.setSerialNumber(equipmentDTO.getSerialNumber());
        }

        if (equipmentDTO.getName() != null) equipment.setName(equipmentDTO.getName());
        if (equipmentDTO.getType() != null) equipment.setType(equipmentDTO.getType());
        if (equipmentDTO.getStatus() != null) equipment.setStatus(equipmentDTO.getStatus());
        if (equipmentDTO.getCondition() != null) equipment.setCondition(equipmentDTO.getCondition());

        return mapToDTO(equipmentRepository.save(equipment));
    }

    @Override
    public void deleteEquipment(Long id) {
        if (!equipmentRepository.existsById(id)) {
            throw new ResourceNotFoundException("Equipment not found with id: " + id);
        }
        equipmentRepository.deleteById(id);
    }

    private EquipmentDTO mapToDTO(Equipment equipment) {
        return modelMapper.map(equipment, EquipmentDTO.class);
    }
}
