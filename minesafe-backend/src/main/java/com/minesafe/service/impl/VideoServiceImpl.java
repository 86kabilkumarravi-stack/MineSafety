package com.minesafe.service.impl;

import com.minesafe.dto.VideoDTO;
import com.minesafe.entity.SafetyVideo;
import com.minesafe.entity.User;
import com.minesafe.exception.ResourceNotFoundException;
import com.minesafe.repository.UserRepository;
import com.minesafe.repository.VideoRepository;
import com.minesafe.service.VideoService;
import lombok.RequiredArgsConstructor;
import org.modelmapper.ModelMapper;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class VideoServiceImpl implements VideoService {

    private final VideoRepository videoRepository;
    private final UserRepository userRepository;
    private final ModelMapper modelMapper;

    @Value("${app.upload.dir}")
    private String uploadDir;

    @Override
    public List<VideoDTO> getAllVideos() {
        return videoRepository.findAll().stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }

    @Override
    public VideoDTO uploadVideo(String title, String description, MultipartFile file, String username) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with username: " + username));

        if (file.isEmpty()) {
            throw new IllegalArgumentException("Cannot upload empty file");
        }

        try {
            Path root = Paths.get(uploadDir);
            if (!Files.exists(root)) {
                Files.createDirectories(root);
            }

            String originalFilename = file.getOriginalFilename();
            String extension = "";
            if (originalFilename != null && originalFilename.contains(".")) {
                extension = originalFilename.substring(originalFilename.lastIndexOf("."));
            }
            String uniqueName = UUID.randomUUID().toString() + extension;
            Path filePath = root.resolve(uniqueName);

            Files.copy(file.getInputStream(), filePath);

            String videoUrl = "/uploads/videos/" + uniqueName;

            SafetyVideo safetyVideo = SafetyVideo.builder()
                    .title(title)
                    .description(description)
                    .videoUrl(videoUrl)
                    .uploadedBy(user)
                    .uploadedDate(LocalDateTime.now())
                    .build();

            return mapToDTO(videoRepository.save(safetyVideo));

        } catch (IOException e) {
            throw new RuntimeException("Could not store the file. Error: " + e.getMessage(), e);
        }
    }

    @Override
    public void deleteVideo(Long id) {
        SafetyVideo video = videoRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Video not found with id: " + id));

        try {
            String url = video.getVideoUrl();
            if (url != null && url.startsWith("/uploads/videos/")) {
                String filename = url.substring("/uploads/videos/".length());
                Path filePath = Paths.get(uploadDir).resolve(filename);
                Files.deleteIfExists(filePath);
            }
        } catch (IOException e) {
            // Suppress file delete issues, proceed with repository removal
        }

        videoRepository.delete(video);
    }

    private VideoDTO mapToDTO(SafetyVideo video) {
        VideoDTO dto = modelMapper.map(video, VideoDTO.class);
        if (video.getUploadedBy() != null) {
            dto.setUploadedById(video.getUploadedBy().getId());
            dto.setUploadedByName(video.getUploadedBy().getName());
        }
        return dto;
    }
}
