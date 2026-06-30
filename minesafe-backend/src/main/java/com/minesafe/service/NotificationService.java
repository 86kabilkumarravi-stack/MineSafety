package com.minesafe.service;

import com.minesafe.dto.NotificationDTO;
import java.util.List;

public interface NotificationService {
    void sendNotification(Long userId, String title, String message, String type);
    List<NotificationDTO> getUserNotifications(String username);
    List<NotificationDTO> getUnreadNotifications(String username);
    void markAsRead(Long notificationId);
}
