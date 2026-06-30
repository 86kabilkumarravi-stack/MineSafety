package com.minesafe.service.impl;

import com.minesafe.dto.HazardDTO;
import com.minesafe.entity.Hazard;
import com.minesafe.entity.User;
import com.minesafe.exception.ResourceNotFoundException;
import com.minesafe.repository.HazardRepository;
import com.minesafe.repository.UserRepository;
import com.minesafe.service.HazardService;
import lombok.RequiredArgsConstructor;
import org.modelmapper.ModelMapper;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class HazardServiceImpl implements HazardService {

    private final HazardRepository hazardRepository;
    private final UserRepository userRepository;
    private final ModelMapper modelMapper;

    @Override
    public List<HazardDTO> getAllHazards() {
        return hazardRepository.findAll().stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }

    @Override
    public List<HazardDTO> getHazardsByReporterId(Long reporterId) {
        return hazardRepository.findByReportedById(reporterId).stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }

    @Override
    public HazardDTO createHazard(HazardDTO hazardDTO, String username) {
        User reporter = userRepository.findByUsername(username)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with username: " + username));

        Hazard hazard = Hazard.builder()
                .title(hazardDTO.getTitle())
                .description(hazardDTO.getDescription())
                .location(hazardDTO.getLocation())
                .severity(hazardDTO.getSeverity())
                .status("REPORTED")
                .reportedBy(reporter)
                .reportedDate(LocalDateTime.now())
                .build();

        return mapToDTO(hazardRepository.save(hazard));
    }

    @Override
    public HazardDTO updateHazard(Long id, HazardDTO hazardDTO) {
        Hazard hazard = hazardRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Hazard not found with id: " + id));

        if (hazardDTO.getStatus() != null) {
            hazard.setStatus(hazardDTO.getStatus());
        }
        if (hazardDTO.getRemarks() != null) {
            hazard.setRemarks(hazardDTO.getRemarks());
        }
        if (hazardDTO.getSeverity() != null) {
            hazard.setSeverity(hazardDTO.getSeverity());
        }

        return mapToDTO(hazardRepository.save(hazard));
    }

    private HazardDTO mapToDTO(Hazard hazard) {
        HazardDTO dto = modelMapper.map(hazard, HazardDTO.class);
        if (hazard.getReportedBy() != null) {
            dto.setReportedById(hazard.getReportedBy().getId());
            dto.setReportedByName(hazard.getReportedBy().getName());
        }
        return dto;
    }
}
