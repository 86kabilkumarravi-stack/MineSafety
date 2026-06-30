package com.minesafe.service.impl;

import com.minesafe.dto.TaskDTO;
import com.minesafe.entity.Task;
import com.minesafe.entity.User;
import com.minesafe.enums.TaskStatus;
import com.minesafe.exception.ResourceNotFoundException;
import com.minesafe.repository.TaskRepository;
import com.minesafe.repository.UserRepository;
import com.minesafe.service.AuditLogService;
import com.minesafe.service.NotificationService;
import com.minesafe.service.TaskService;
import lombok.RequiredArgsConstructor;
import org.modelmapper.ModelMapper;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class TaskServiceImpl implements TaskService {

    private final TaskRepository taskRepository;
    private final UserRepository userRepository;
    private final NotificationService notificationService;
    private final AuditLogService auditLogService;
    private final ModelMapper modelMapper;

    @Override
    @Transactional
    public TaskDTO createTask(TaskDTO taskDTO, String creatorUsername, String ipAddress) {
        User supervisor = userRepository.findByUsername(creatorUsername)
                .orElseThrow(() -> new ResourceNotFoundException("Supervisor not found: " + creatorUsername));

        User worker = userRepository.findById(taskDTO.getAssignedToId())
                .orElseThrow(() -> new ResourceNotFoundException("Worker not found with ID: " + taskDTO.getAssignedToId()));

        Task task = Task.builder()
                .title(taskDTO.getTitle())
                .description(taskDTO.getDescription())
                .assignedTo(worker)
                .assignedBy(supervisor)
                .status(TaskStatus.PENDING)
                .priority(taskDTO.getPriority())
                .dueDate(taskDTO.getDueDate())
                .build();

        Task savedTask = taskRepository.save(task);

        // Notify Worker
        notificationService.sendNotification(
                worker.getId(),
                "New Task Assigned",
                "You have been assigned a new task: " + task.getTitle() + ". Due date: " + task.getDueDate(),
                "INFO"
        );

        // Audit Log
        auditLogService.logAction(
                "CREATE_TASK",
                creatorUsername,
                "Task",
                savedTask.getId(),
                null,
                "Title: " + savedTask.getTitle() + ", Assigned To: " + worker.getUsername(),
                ipAddress
        );

        return mapToDTO(savedTask);
    }

    @Override
    public List<TaskDTO> getTasksForWorker(String workerUsername) {
        User worker = userRepository.findByUsername(workerUsername)
                .orElseThrow(() -> new ResourceNotFoundException("Worker not found: " + workerUsername));
        return taskRepository.findByAssignedTo(worker).stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }

    @Override
    public List<TaskDTO> getTasksCreatedBySupervisor(String supervisorUsername) {
        User supervisor = userRepository.findByUsername(supervisorUsername)
                .orElseThrow(() -> new ResourceNotFoundException("Supervisor not found: " + supervisorUsername));
        return taskRepository.findByAssignedBy(supervisor).stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional
    public TaskDTO updateTaskStatus(Long taskId, TaskStatus status, String username, String ipAddress) {
        Task task = taskRepository.findById(taskId)
                .orElseThrow(() -> new ResourceNotFoundException("Task not found with ID: " + taskId));

        String oldStatus = task.getStatus().name();
        task.setStatus(status);
        Task updatedTask = taskRepository.save(task);

        // Notify supervisor
        notificationService.sendNotification(
                task.getAssignedBy().getId(),
                "Task Status Updated",
                "Task '" + task.getTitle() + "' has been marked as " + status.name() + " by " + username,
                "INFO"
        );

        // Audit Log
        auditLogService.logAction(
                "UPDATE_TASK_STATUS",
                username,
                "Task",
                task.getId(),
                "status: " + oldStatus,
                "status: " + status.name(),
                ipAddress
        );

        return mapToDTO(updatedTask);
    }

    @Override
    public List<TaskDTO> getAllTasks() {
        return taskRepository.findAll().stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }

    private TaskDTO mapToDTO(Task task) {
        TaskDTO dto = modelMapper.map(task, TaskDTO.class);
        dto.setAssignedToId(task.getAssignedTo().getId());
        dto.setAssignedToName(task.getAssignedTo().getFullName());
        dto.setAssignedById(task.getAssignedBy().getId());
        dto.setAssignedByName(task.getAssignedBy().getFullName());
        return dto;
    }
}
