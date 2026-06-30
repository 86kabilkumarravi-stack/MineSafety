package com.minesafe.repository;

import com.minesafe.entity.User;
import com.minesafe.entity.WorkerProfile;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.Optional;

@Repository
public interface WorkerProfileRepository extends JpaRepository<WorkerProfile, Long> {
    Optional<WorkerProfile> findByUser(User user);
    Optional<WorkerProfile> findByUserId(Long userId);
}
