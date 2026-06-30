package com.minesafe.dto;

import lombok.Data;
import java.time.LocalDateTime;

@Data
public class NotificationDTO {
    private Long id;
    private Long userId;
    private String title;
    private String message;
    private boolean isRead;
    private String type;
    private LocalDateTime createdAt;
}
