package com.minesafe.entity;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDate;

@Entity
@Table(name = "worker_profiles")
@Getter @Setter
@NoArgsConstructor @AllArgsConstructor
@Builder
public class WorkerProfile {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @OneToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", unique = true, nullable = false)
    private User user;

    @Column(length = 100)
    private String department;

    @Column(name = "certification_status", length = 100)
    private String certificationStatus;

    @Column(name = "experience_years")
    private Integer experienceYears;

    @Column(name = "emergency_contact_name", length = 100)
    private String emergencyContactName;

    @Column(name = "emergency_contact_phone", length = 20)
    private String emergencyContactPhone;

    @Column(name = "last_health_check_date")
    private LocalDate lastHealthCheckDate;
}
