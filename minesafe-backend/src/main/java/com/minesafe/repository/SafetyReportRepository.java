package com.minesafe.repository;

import com.minesafe.entity.SafetyReport;
import com.minesafe.entity.User;
import com.minesafe.enums.ReportStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface SafetyReportRepository extends JpaRepository<SafetyReport, Long> {
    List<SafetyReport> findBySubmittedBy(User user);
    List<SafetyReport> findByStatus(ReportStatus status);
}
