package com.minesafe.repository;

import com.minesafe.entity.AdminProfile;
import com.minesafe.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.Optional;

@Repository
public interface AdminProfileRepository extends JpaRepository<AdminProfile, Long> {
    Optional<AdminProfile> findByUser(User user);
    Optional<AdminProfile> findByUserId(Long userId);
}
