package com.minesafe.repository;

import com.minesafe.entity.Hazard;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface HazardRepository extends JpaRepository<Hazard, Long> {
    List<Hazard> findByStatus(String status);
    List<Hazard> findByReportedById(Long userId);
}
