package com.minesafe.service.impl;

import com.minesafe.dto.SOSAlertDTO;
import com.minesafe.entity.SOSAlert;
import com.minesafe.entity.User;
import com.minesafe.exception.ResourceNotFoundException;
import com.minesafe.repository.SOSRepository;
import com.minesafe.repository.UserRepository;
import com.minesafe.service.SOSService;
import lombok.RequiredArgsConstructor;
import org.modelmapper.ModelMapper;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class SOSServiceImpl implements SOSService {

    private final SOSRepository sosRepository;
    private final UserRepository userRepository;
    private final ModelMapper modelMapper;

    @Override
    public SOSAlertDTO triggerSOS(SOSAlertDTO alertDTO, String username) {
        User worker = userRepository.findByUsername(username)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with username: " + username));

        SOSAlert alert = SOSAlert.builder()
                .worker(worker)
                .alertTime(LocalDateTime.now())
                .location(alertDTO.getLocation() != null ? alertDTO.getLocation() : "Unknown Shaft")
                .status("ACTIVE")
                .message(alertDTO.getMessage() != null ? alertDTO.getMessage() : "Emergency Help Required!")
                .build();

        return mapToDTO(sosRepository.save(alert));
    }

    @Override
    public List<SOSAlertDTO> getActiveSOSAlerts() {
        return sosRepository.findByStatus("ACTIVE").stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }

    @Override
    public List<SOSAlertDTO> getAllSOSAlerts() {
        return sosRepository.findAll().stream()
                .map(this::mapToDTO)
                .sorted((a, b) -> b.getAlertTime().compareTo(a.getAlertTime()))
                .collect(Collectors.toList());
    }

    @Override
    public SOSAlertDTO updateSOSStatus(Long id, String status) {
        SOSAlert alert = sosRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("SOS Alert not found with id: " + id));

        alert.setStatus(status.toUpperCase());
        return mapToDTO(sosRepository.save(alert));
    }

    private SOSAlertDTO mapToDTO(SOSAlert alert) {
        SOSAlertDTO dto = modelMapper.map(alert, SOSAlertDTO.class);
        if (alert.getWorker() != null) {
            dto.setWorkerId(alert.getWorker().getId());
            dto.setWorkerName(alert.getWorker().getName());
            dto.setWorkerContactNumber(alert.getWorker().getContactNumber());
        }
        return dto;
    }
}
