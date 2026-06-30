package com.minesafe.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "equipment")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Equipment {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String name;

    private String type; // PPE, Safety Gear, Electronics, etc.

    @Column(name = "serial_number", unique = true, nullable = false)
    private String serialNumber;

    @Column(nullable = false)
    private String status; // AVAILABLE, ASSIGNED, UNDER_MAINTENANCE

    @Column(name = "equip_condition")
    private String condition; // GOOD, FAULTY, NEEDS_SERVICE
}
