package com.minesafe.repository;

import com.minesafe.entity.Equipment;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface EquipmentRepository extends JpaRepository<Equipment, Long> {
    Optional<Equipment> findBySerialNumber(String serialNumber);
    Boolean existsBySerialNumber(String serialNumber);
}
