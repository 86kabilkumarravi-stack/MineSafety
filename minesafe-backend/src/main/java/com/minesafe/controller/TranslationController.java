package com.minesafe.controller;

import com.minesafe.dto.TranslationRequest;
import com.minesafe.dto.TranslationResponse;
import com.minesafe.service.TranslationService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/translate")
@RequiredArgsConstructor
public class TranslationController {

    private final TranslationService translationService;

    @PostMapping
    public ResponseEntity<TranslationResponse> translate(@Valid @RequestBody TranslationRequest request) {
        return ResponseEntity.ok(
            new TranslationResponse(
                "google-cloud-translate",
                request.getSourceLanguage() == null || request.getSourceLanguage().isBlank() ? "en" : request.getSourceLanguage(),
                request.getTargetLanguage(),
                translationService.translateTexts(request.getTexts(), request.getTargetLanguage(), request.getSourceLanguage())
            )
        );
    }
}
