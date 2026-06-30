package com.minesafe.repository;

import com.minesafe.entity.Checklist;
import org.springframework.data.jpa.repository.JpaRepository;
import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

public interface ChecklistRepository extends JpaRepository<Checklist, Long> {
    List<Checklist> findByWorkerId(Long workerId);
    Optional<Checklist> findByWorkerIdAndDate(Long workerId, LocalDate date);
}
