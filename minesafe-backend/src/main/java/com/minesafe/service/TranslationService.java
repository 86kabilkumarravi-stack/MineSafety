package com.minesafe.service;

import java.util.List;

public interface TranslationService {
    List<String> translateTexts(List<String> texts, String targetLanguage, String sourceLanguage);
}
