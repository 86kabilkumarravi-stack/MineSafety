package com.minesafe.repository;

import com.minesafe.entity.Incident;
import com.minesafe.entity.User;
import com.minesafe.enums.IncidentStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface IncidentRepository extends JpaRepository<Incident, Long> {
    List<Incident> findByReportedBy(User user);
    List<Incident> findByStatus(IncidentStatus status);
}
