package com.minesafe.repository;

import com.minesafe.entity.EquipmentAssignment;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface AssignmentRepository extends JpaRepository<EquipmentAssignment, Long> {
    List<EquipmentAssignment> findByUserId(Long userId);
    List<EquipmentAssignment> findByUserIdAndStatus(Long userId, String status);
    List<EquipmentAssignment> findByStatus(String status);
}
