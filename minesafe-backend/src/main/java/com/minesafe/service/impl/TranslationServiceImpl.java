package com.minesafe.service.impl;

import com.minesafe.service.TranslationService;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.io.IOException;
import java.net.URI;
import java.net.URLEncoder;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.nio.charset.StandardCharsets;
import java.util.ArrayList;
import java.util.List;

import tools.jackson.databind.JsonNode;
import tools.jackson.databind.ObjectMapper;

@Service
@RequiredArgsConstructor
public class TranslationServiceImpl implements TranslationService {

    private static final String PROVIDER = "google-cloud-translate";

    private final ObjectMapper objectMapper;
    private final HttpClient httpClient = HttpClient.newHttpClient();

    @Value("${minesafe.translation.google-api-key:}")
    private String googleApiKey;

    @Value("${minesafe.translation.endpoint:https://translation.googleapis.com/language/translate/v2}")
    private String endpoint;

    @Override
    public List<String> translateTexts(List<String> texts, String targetLanguage, String sourceLanguage) {
        if (texts == null || texts.isEmpty()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "At least one text value is required.");
        }
        if (targetLanguage == null || targetLanguage.isBlank()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "A target language is required.");
        }
        if (googleApiKey == null || googleApiKey.isBlank()) {
            throw new ResponseStatusException(
                HttpStatus.SERVICE_UNAVAILABLE,
                "Translation API key is not configured. Set MINESAFE_TRANSLATION_GOOGLE_API_KEY."
            );
        }

        try {
            URI uri = buildTranslateUri(texts, targetLanguage, sourceLanguage);
            HttpRequest request = HttpRequest.newBuilder(uri)
                .header("Accept", "application/json")
                .POST(HttpRequest.BodyPublishers.noBody())
                .build();

            HttpResponse<String> response = httpClient.send(request, HttpResponse.BodyHandlers.ofString());
            if (response.statusCode() >= 400) {
                throw new ResponseStatusException(
                    HttpStatus.BAD_GATEWAY,
                    "Translation API request failed with status " + response.statusCode()
                );
            }

            JsonNode root = objectMapper.readTree(response.body());
            JsonNode translationsNode = root.path("data").path("translations");
            if (!translationsNode.isArray()) {
                throw new ResponseStatusException(HttpStatus.BAD_GATEWAY, "Translation API returned an unexpected payload.");
            }

            List<String> translatedTexts = new ArrayList<>();
            for (JsonNode item : translationsNode) {
                translatedTexts.add(item.path("translatedText").asText(""));
            }
            return translatedTexts;
        } catch (IOException e) {
            throw new ResponseStatusException(HttpStatus.BAD_GATEWAY, "Failed to parse translation response.", e);
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
            throw new ResponseStatusException(HttpStatus.BAD_GATEWAY, "Translation request was interrupted.", e);
        }
    }

    private URI buildTranslateUri(List<String> texts, String targetLanguage, String sourceLanguage) {
        StringBuilder uri = new StringBuilder(endpoint)
            .append("?key=").append(encode(googleApiKey))
            .append("&target=").append(encode(targetLanguage))
            .append("&format=text");

        if (sourceLanguage != null && !sourceLanguage.isBlank()) {
            uri.append("&source=").append(encode(sourceLanguage));
        }

        texts.forEach(text -> uri.append("&q=").append(encode(text)));
        return URI.create(uri.toString());
    }

    private String encode(String value) {
        return URLEncoder.encode(value, StandardCharsets.UTF_8);
    }
}
