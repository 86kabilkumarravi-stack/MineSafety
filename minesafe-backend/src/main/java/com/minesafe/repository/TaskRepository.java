package com.minesafe.repository;

import com.minesafe.entity.Task;
import com.minesafe.entity.User;
import com.minesafe.enums.TaskStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface TaskRepository extends JpaRepository<Task, Long> {
    List<Task> findByAssignedTo(User worker);
    List<Task> findByAssignedToAndStatus(User worker, TaskStatus status);
    List<Task> findByAssignedBy(User supervisor);
}
