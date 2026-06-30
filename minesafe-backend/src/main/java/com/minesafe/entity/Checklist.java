package com.minesafe.entity;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDate;

@Entity
@Table(name = "checklists")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Checklist {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "worker_id", nullable = false)
    private User worker;

    @Column(nullable = false)
    private LocalDate date;

    private String shift;

    @Column(name = "gas_level_check")
    private Boolean gasLevelCheck;

    @Column(name = "ventilation_check")
    private Boolean ventilationCheck;

    @Column(name = "ppe_check")
    private Boolean ppeCheck;

    @Column(name = "equipment_check")
    private Boolean equipmentCheck;

    @Column(name = "emergency_gear_check")
    private Boolean emergencyGearCheck;

    private String comments;

    @Column(nullable = false)
    private Boolean passed;
}
