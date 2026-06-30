package com.minesafe.config;

import com.minesafe.entity.Role;
import com.minesafe.entity.User;
import com.minesafe.entity.WorkerProfile;
import com.minesafe.entity.StaffProfile;
import com.minesafe.entity.AdminProfile;
import com.minesafe.repository.RoleRepository;
import com.minesafe.repository.UserRepository;
import com.minesafe.repository.EquipmentRepository;
import com.minesafe.entity.Equipment;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class DatabaseSeeder implements CommandLineRunner {

    private final RoleRepository roleRepository;
    private final UserRepository userRepository;
    private final EquipmentRepository equipmentRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) throws Exception {
        Role adminRole = getOrCreateRole("ROLE_ADMIN");
        Role staffRole = getOrCreateRole("ROLE_STAFF");
        Role workerRole = getOrCreateRole("ROLE_WORKER");

        if (!userRepository.existsByUsername("admin")) {
            User admin = User.builder()
                    .username("admin")
                    .email("admin@gmail.com")
                    .password(passwordEncoder.encode("admin123"))
                    .role(adminRole)
                    .name("Main System Administrator")
                    .contactNumber("+1234567890")
                    .designation("System Administrator")
                    .shift("Day")
                    .status("ACTIVE")
                    .isActive(true)
                    .build();

            AdminProfile adminProfile = AdminProfile.builder()
                    .user(admin)
                    .adminLevel("SUPER_ADMIN")
                    .responsibilities("Full System Administration")
                    .build();
            admin.setAdminProfile(adminProfile);

            userRepository.save(admin);
        } else {
            User admin = userRepository.findByUsername("admin").get();
            admin.setEmail("admin@gmail.com");
            admin.setPassword(passwordEncoder.encode("admin123"));
            admin.setRole(adminRole);
            admin.setStatus("ACTIVE");
            if (admin.getAdminProfile() == null) {
                AdminProfile adminProfile = AdminProfile.builder()
                        .user(admin)
                        .adminLevel("SUPER_ADMIN")
                        .responsibilities("Full System Administration")
                        .build();
                admin.setAdminProfile(adminProfile);
            }
            userRepository.save(admin);
        }

        if (!userRepository.existsByUsername("staff")) {
            User staff = User.builder()
                    .username("staff")
                    .email("staff@minesafe.com")
                    .password(passwordEncoder.encode("staff123"))
                    .role(staffRole)
                    .name("Alex Supervisor")
                    .contactNumber("+1987654321")
                    .designation("Safety Coordinator")
                    .shift("Day")
                    .status("ACTIVE")
                    .isActive(true)
                    .build();

            StaffProfile staffProfile = StaffProfile.builder()
                    .user(staff)
                    .department("Safety Management")
                    .supervisorLevel("LEVEL_2")
                    .officeLocation("Building B Room 101")
                    .build();
            staff.setStaffProfile(staffProfile);

            userRepository.save(staff);
        } else {
            User staff = userRepository.findByUsername("staff").get();
            staff.setStatus("ACTIVE");
            if (staff.getStaffProfile() == null) {
                StaffProfile staffProfile = StaffProfile.builder()
                        .user(staff)
                        .department("Safety Management")
                        .supervisorLevel("LEVEL_2")
                        .officeLocation("Building B Room 101")
                        .build();
                staff.setStaffProfile(staffProfile);
            }
            userRepository.save(staff);
        }

        if (!userRepository.existsByUsername("worker")) {
            User worker = User.builder()
                    .username("worker")
                    .email("worker@minesafe.com")
                    .password(passwordEncoder.encode("worker123"))
                    .role(workerRole)
                    .name("Bob Miner")
                    .contactNumber("+15550199")
                    .designation("Underground Miner")
                    .shift("Night")
                    .status("ACTIVE")
                    .isActive(true)
                    .build();

            WorkerProfile workerProfile = WorkerProfile.builder()
                    .user(worker)
                    .department("Underground Mining")
                    .certificationStatus("CERTIFIED")
                    .experienceYears(5)
                    .emergencyContactName("Jane Miner")
                    .emergencyContactPhone("+15550200")
                    .build();
            worker.setWorkerProfile(workerProfile);

            userRepository.save(worker);
        } else {
            User worker = userRepository.findByUsername("worker").get();
            worker.setStatus("ACTIVE");
            if (worker.getWorkerProfile() == null) {
                WorkerProfile workerProfile = WorkerProfile.builder()
                        .user(worker)
                        .department("Underground Mining")
                        .certificationStatus("CERTIFIED")
                        .experienceYears(5)
                        .emergencyContactName("Jane Miner")
                        .emergencyContactPhone("+15550200")
                        .build();
                worker.setWorkerProfile(workerProfile);
            }
            userRepository.save(worker);
        }

        // Seed default mining equipment
        if (equipmentRepository.count() == 0) {
            seedEquipment("Safety Hard Hat with LED Lamp", "PPE", "EQ-PPE-001", "AVAILABLE", "GOOD");
            seedEquipment("Oxygen Self-Rescuer (SCSR)", "Emergency Gear", "EQ-EMG-011", "AVAILABLE", "GOOD");
            seedEquipment("Portable Multi-Gas Detector", "Electronics", "EQ-ELC-021", "AVAILABLE", "GOOD");
            seedEquipment("Full-Body Safety Harness", "PPE", "EQ-PPE-031", "AVAILABLE", "GOOD");
            seedEquipment("Intrinsically Safe LED Cap Lamp", "Lighting", "EQ-LGT-041", "AVAILABLE", "GOOD");
            seedEquipment("Half-Mask Dust Respirator", "PPE", "EQ-PPE-051", "AVAILABLE", "GOOD");
            seedEquipment("Heavy-Duty Steel Toe Boots", "PPE", "EQ-PPE-061", "AVAILABLE", "GOOD");
            seedEquipment("Subsurface Communication Radio", "Electronics", "EQ-ELC-071", "AVAILABLE", "GOOD");
        }
    }

    private void seedEquipment(String name, String type, String serialNumber, String status, String condition) {
        if (!equipmentRepository.existsBySerialNumber(serialNumber)) {
            equipmentRepository.save(Equipment.builder()
                    .name(name)
                    .type(type)
                    .serialNumber(serialNumber)
                    .status(status)
                    .condition(condition)
                    .build());
        }
    }

    private Role getOrCreateRole(String name) {
        return roleRepository.findByName(name)
                .orElseGet(() -> roleRepository.save(Role.builder().name(name).build()));
    }
}
