package com.minesafe.service;

import com.minesafe.dto.VideoDTO;
import org.springframework.web.multipart.MultipartFile;
import java.util.List;

public interface VideoService {
    List<VideoDTO> getAllVideos();
    VideoDTO uploadVideo(String title, String description, MultipartFile file, String username);
    void deleteVideo(Long id);
}
