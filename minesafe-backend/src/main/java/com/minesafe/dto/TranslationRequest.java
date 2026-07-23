package com.minesafe.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class TranslationRequest {
    @NotEmpty
    private List<@NotBlank String> texts;

    @NotBlank
    private String targetLanguage;

    private String sourceLanguage = "en";
}
