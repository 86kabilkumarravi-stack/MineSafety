package com.minesafe.service.impl;

import com.minesafe.dto.LoginRequest;
import com.minesafe.dto.LoginResponse;
import com.minesafe.dto.RegisterRequest;
import com.minesafe.dto.UserDTO;
import com.minesafe.entity.Role;
import com.minesafe.entity.User;
import com.minesafe.entity.WorkerProfile;
import com.minesafe.entity.StaffProfile;
import com.minesafe.exception.DuplicateResourceException;
import com.minesafe.exception.ResourceNotFoundException;
import com.minesafe.repository.RoleRepository;
import com.minesafe.repository.UserRepository;
import com.minesafe.security.JwtService;
import com.minesafe.service.AuthService;
import lombok.RequiredArgsConstructor;
import org.modelmapper.ModelMapper;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AuthServiceImpl implements AuthService {

    private final UserRepository userRepository;
    private final RoleRepository roleRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;
    private final AuthenticationManager authenticationManager;
    private final UserDetailsService userDetailsService;
    private final ModelMapper modelMapper;

    @Override
    public LoginResponse login(LoginRequest request) {
        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(
                        request.getUsername(),
                        request.getPassword()
                )
        );

        User user = userRepository.findByUsernameOrEmail(request.getUsername(), request.getUsername())
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        UserDetails userDetails = userDetailsService.loadUserByUsername(user.getUsername());
        String token = jwtService.generateToken(userDetails);

        UserDTO userDTO = mapToDTO(user);
        return new LoginResponse(token, userDTO);
    }

    @Override
    public UserDTO register(RegisterRequest request) {
        if (userRepository.existsByUsername(request.getUsername())) {
            throw new DuplicateResourceException("Username is already taken");
        }
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new DuplicateResourceException("Email is already registered");
        }

        String requestedRole = request.getRole();
        if (requestedRole == null || requestedRole.trim().isEmpty()) {
            requestedRole = "WORKER";
        }
        String upperRole = requestedRole.toUpperCase();
        final String roleName = upperRole.startsWith("ROLE_") ? upperRole : "ROLE_" + upperRole;

        if (roleName.equals("ROLE_ADMIN")) {
            throw new IllegalArgumentException("Administrator accounts cannot be created via public registration.");
        }

        Role role = roleRepository.findByName(roleName)
                .orElseThrow(() -> new ResourceNotFoundException("Role not found: " + roleName));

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

        if (roleName.equals("ROLE_WORKER")) {
            WorkerProfile workerProfile = WorkerProfile.builder()
                    .user(user)
                    .certificationStatus("PENDING")
                    .experienceYears(0)
                    .build();
            user.setWorkerProfile(workerProfile);
        } else if (roleName.equals("ROLE_STAFF")) {
            StaffProfile staffProfile = StaffProfile.builder()
                    .user(user)
                    .build();
            user.setStaffProfile(staffProfile);
        }

        User savedUser = userRepository.save(user);
        return mapToDTO(savedUser);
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
