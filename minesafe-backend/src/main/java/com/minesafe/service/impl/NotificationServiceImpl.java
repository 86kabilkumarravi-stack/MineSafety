package com.minesafe.service.impl;

import com.minesafe.dto.NotificationDTO;
import com.minesafe.entity.Notification;
import com.minesafe.entity.User;
import com.minesafe.exception.ResourceNotFoundException;
import com.minesafe.repository.NotificationRepository;
import com.minesafe.repository.UserRepository;
import com.minesafe.service.NotificationService;
import lombok.RequiredArgsConstructor;
import org.modelmapper.ModelMapper;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class NotificationServiceImpl implements NotificationService {

    private final NotificationRepository notificationRepository;
    private final UserRepository userRepository;
    private final ModelMapper modelMapper;

    @Override
    @Transactional
    public void sendNotification(Long userId, String title, String message, String type) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with ID: " + userId));
        
        Notification notification = Notification.builder()
                .user(user)
                .title(title)
                .message(message)
                .type(type)
                .isRead(false)
                .build();
        
        notificationRepository.save(notification);
    }

    @Override
    public List<NotificationDTO> getUserNotifications(String username) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new ResourceNotFoundException("User not found: " + username));
        
        return notificationRepository.findByUserOrderByCreatedAtDesc(user).stream()
                .map(notif -> {
                    NotificationDTO dto = modelMapper.map(notif, NotificationDTO.class);
                    dto.setUserId(notif.getUser().getId());
                    return dto;
                })
                .collect(Collectors.toList());
    }

    @Override
    public List<NotificationDTO> getUnreadNotifications(String username) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new ResourceNotFoundException("User not found: " + username));
        
        return notificationRepository.findByUserAndIsReadOrderByCreatedAtDesc(user, false).stream()
                .map(notif -> {
                    NotificationDTO dto = modelMapper.map(notif, NotificationDTO.class);
                    dto.setUserId(notif.getUser().getId());
                    return dto;
                })
                .collect(Collectors.toList());
    }

    @Override
    @Transactional
    public void markAsRead(Long notificationId) {
        Notification notification = notificationRepository.findById(notificationId)
                .orElseThrow(() -> new ResourceNotFoundException("Notification not found with ID: " + notificationId));
        notification.setRead(true);
        notificationRepository.save(notification);
    }
}
