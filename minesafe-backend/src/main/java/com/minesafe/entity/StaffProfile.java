package com.minesafe.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "staff_profiles")
@Getter @Setter
@NoArgsConstructor @AllArgsConstructor
@Builder
public class StaffProfile {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @OneToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", unique = true, nullable = false)
    private User user;

    @Column(length = 100)
    private String department;

    @Column(name = "supervisor_level", length = 50)
    private String supervisorLevel;

    @Column(name = "office_location", length = 100)
    private String officeLocation;
}
