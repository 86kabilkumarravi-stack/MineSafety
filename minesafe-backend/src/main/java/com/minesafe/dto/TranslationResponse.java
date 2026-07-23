package com.minesafe.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class TranslationResponse {
    private String provider;
    private String sourceLanguage;
    private String targetLanguage;
    private List<String> translations;
}
