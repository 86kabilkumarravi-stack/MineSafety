package com.minesafe.service.impl;

import com.minesafe.dto.RegisterRequest;
import com.minesafe.dto.UserDTO;
import com.minesafe.entity.Role;
import com.minesafe.entity.User;
import com.minesafe.entity.WorkerProfile;
import com.minesafe.entity.StaffProfile;
import com.minesafe.entity.AdminProfile;
import com.minesafe.exception.DuplicateResourceException;
import com.minesafe.exception.ResourceNotFoundException;
import com.minesafe.repository.RoleRepository;
import com.minesafe.repository.UserRepository;
import com.minesafe.service.UserService;
import lombok.RequiredArgsConstructor;
import org.modelmapper.ModelMapper;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class UserServiceImpl implements UserService {

    private final UserRepository userRepository;
    private final RoleRepository roleRepository;
    private final PasswordEncoder passwordEncoder;
    private final ModelMapper modelMapper;

    @Override
    public List<UserDTO> getAllUsers(String roleName) {
        List<User> users;
        if (roleName != null && !roleName.isEmpty()) {
            String targetRole = roleName;
            if (!targetRole.startsWith("ROLE_")) {
                targetRole = "ROLE_" + targetRole.toUpperCase();
            }
            users = userRepository.findByRoleName(targetRole);
        } else {
            users = userRepository.findAll();
        }
        return users.stream().map(this::mapToDTO).collect(Collectors.toList());
    }

    @Override
    public UserDTO getUserById(Long id) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with id: " + id));
        return mapToDTO(user);
    }

    @Override
    public UserDTO createUser(RegisterRequest request) {
        if (userRepository.existsByUsername(request.getUsername())) {
            throw new DuplicateResourceException("Username is already taken");
        }
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new DuplicateResourceException("Email is already registered");
        }

        String roleName = request.getRole();
        if (roleName == null || roleName.trim().isEmpty()) {
            throw new IllegalArgumentException("Role is required");
        }
        if (!roleName.startsWith("ROLE_")) {
            roleName = "ROLE_" + roleName.toUpperCase();
        }
        Role role = roleRepository.findByName(roleName)
                .orElseThrow(() -> new ResourceNotFoundException("Role not found: " + request.getRole()));

        String displayName = request.getFullName() != null ? request.getFullName() : request.getName();

        User user = User.builder()
                .username(request.getUsername())
                .email(request.getEmail())
                .password(passwordEncoder.encode(request.getPassword()))
                .role(role)
                .name(displayName)
                .contactNumber(request.getContactNumber())
                .designation(request.getDesignation())
                .shift(request.getShift())
                .status("ACTIVE")
                .isActive(true)
                .build();

        switch (role.getName()) {
            case "ROLE_WORKER" -> {
                WorkerProfile workerProfile = WorkerProfile.builder()
                        .user(user)
                        .certificationStatus("PENDING")
                        .experienceYears(0)
                        .build();
                user.setWorkerProfile(workerProfile);
            }
            case "ROLE_STAFF" -> {
                StaffProfile staffProfile = StaffProfile.builder()
                        .user(user)
                        .build();
                user.setStaffProfile(staffProfile);
            }
            case "ROLE_ADMIN" -> {
                AdminProfile adminProfile = AdminProfile.builder()
                        .user(user)
                        .build();
                user.setAdminProfile(adminProfile);
            }
        }

        return mapToDTO(userRepository.save(user));
    }

    @Override
    public UserDTO updateUser(Long id, UserDTO userDTO) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with id: " + id));

        org.springframework.security.core.Authentication authentication = 
                org.springframework.security.core.context.SecurityContextHolder.getContext().getAuthentication();
        
        boolean isAdmin = false;
        String currentUsername = "";
        if (authentication != null) {
            isAdmin = authentication.getAuthorities().stream()
                    .anyMatch(auth -> auth.getAuthority().equals("ROLE_ADMIN"));
            currentUsername = authentication.getName();
        }

        if (!isAdmin) {
            // Non-admin can only update their own profile info, and only name, contact number, & email
            if (!user.getUsername().equals(currentUsername)) {
                throw new org.springframework.security.access.AccessDeniedException("You are not authorized to update this profile");
            }
            if (userDTO.getFullName() != null) user.setName(userDTO.getFullName());
            else if (userDTO.getName() != null) user.setName(userDTO.getName());
            
            if (userDTO.getContactNumber() != null) user.setContactNumber(userDTO.getContactNumber());
            
            if (userDTO.getEmail() != null && !userDTO.getEmail().equals(user.getEmail())) {
                if (userRepository.existsByEmail(userDTO.getEmail())) {
                    throw new DuplicateResourceException("Email is already registered");
                }
                user.setEmail(userDTO.getEmail());
            }
        } else {
            // Admin can update all fields
            if (userDTO.getFullName() != null) user.setName(userDTO.getFullName());
            else if (userDTO.getName() != null) user.setName(userDTO.getName());
            
            if (userDTO.getContactNumber() != null) user.setContactNumber(userDTO.getContactNumber());
            if (userDTO.getDesignation() != null) user.setDesignation(userDTO.getDesignation());
            if (userDTO.getShift() != null) user.setShift(userDTO.getShift());
            
            if (userDTO.getStatus() != null) user.setStatus(userDTO.getStatus());
            if (userDTO.getIsActive() != null) user.setActive(userDTO.getIsActive());

            if (userDTO.getRoleName() != null) {
                String reqRole = userDTO.getRoleName();
                if (!reqRole.startsWith("ROLE_")) {
                    reqRole = "ROLE_" + reqRole.toUpperCase();
                }
                Role role = roleRepository.findByName(reqRole)
                        .orElseThrow(() -> new ResourceNotFoundException("Role not found: " + userDTO.getRoleName()));
                user.setRole(role);
            }
            if (userDTO.getEmail() != null && !userDTO.getEmail().equals(user.getEmail())) {
                if (userRepository.existsByEmail(userDTO.getEmail())) {
                    throw new DuplicateResourceException("Email is already registered");
                }
                user.setEmail(userDTO.getEmail());
            }
        }

        return mapToDTO(userRepository.save(user));
    }

    @Override
    public void deleteUser(Long id) {
        if (!userRepository.existsById(id)) {
            throw new ResourceNotFoundException("User not found with id: " + id);
        }
        userRepository.deleteById(id);
    }

    private UserDTO mapToDTO(User user) {
        UserDTO dto = modelMapper.map(user, UserDTO.class);
        dto.setRoleName(user.getRole().getName());
        dto.setFullName(user.getFullName());
        dto.setIsActive(user.isActive());
        dto.setCreatedAt(user.getCreatedAt());
        dto.setUpdatedAt(user.getUpdatedAt());
        return dto;
    }
}
