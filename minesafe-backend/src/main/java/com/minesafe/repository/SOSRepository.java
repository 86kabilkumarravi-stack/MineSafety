package com.minesafe.repository;

import com.minesafe.entity.SOSAlert;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface SOSRepository extends JpaRepository<SOSAlert, Long> {
    List<SOSAlert> findByStatus(String status);
    List<SOSAlert> findByWorkerId(Long workerId);
}
