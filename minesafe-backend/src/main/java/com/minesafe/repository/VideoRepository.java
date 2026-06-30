package com.minesafe.repository;

import com.minesafe.entity.SafetyVideo;
import org.springframework.data.jpa.repository.JpaRepository;

public interface VideoRepository extends JpaRepository<SafetyVideo, Long> {
}
