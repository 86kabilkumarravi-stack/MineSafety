package com.minesafe.dto;

import lombok.Data;
import java.time.LocalDateTime;

@Data
public class VideoDTO {
    private Long id;
    private String title;
    private String description;
    private String videoUrl;
    private Long uploadedById;
    private String uploadedByName;
    private LocalDateTime uploadedDate;
}
