package com.minesafe.service;

import com.minesafe.dto.TaskDTO;
import com.minesafe.enums.TaskStatus;
import java.util.List;

public interface TaskService {
    TaskDTO createTask(TaskDTO taskDTO, String creatorUsername, String ipAddress);
    List<TaskDTO> getTasksForWorker(String workerUsername);
    List<TaskDTO> getTasksCreatedBySupervisor(String supervisorUsername);
    TaskDTO updateTaskStatus(Long taskId, TaskStatus status, String username, String ipAddress);
    List<TaskDTO> getAllTasks();
}
