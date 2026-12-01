package com.codecoach.controller;

import com.codecoach.service.CodingPracticeService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/coding-practice")
public class CodingPracticeController {

    private final CodingPracticeService codingService;

    public CodingPracticeController(CodingPracticeService codingService) {
        this.codingService = codingService;
    }

    @GetMapping("/problems")
    public ResponseEntity<List<Map<String, Object>>> getProblems() {
        return ResponseEntity.ok(codingService.getAllProblems());
    }

    @GetMapping("/problems/{slug}")
    public ResponseEntity<Map<String, Object>> getProblemBySlug(@PathVariable String slug) {
        return ResponseEntity.ok(codingService.getProblemBySlug(slug));
    }

    @PostMapping("/problems/{id}/run")
    public ResponseEntity<Map<String, Object>> runCode(
            @PathVariable Long id,
            @RequestBody Map<String, String> payload) {
        String code = payload.get("code");
        String language = payload.getOrDefault("language", "java");
        return ResponseEntity.ok(codingService.runOrSubmitCode(id, code, language, false));
    }

    @PostMapping("/problems/{id}/submit")
    public ResponseEntity<Map<String, Object>> submitCode(
            @PathVariable Long id,
            @RequestBody Map<String, String> payload) {
        String code = payload.get("code");
        String language = payload.getOrDefault("language", "java");
        return ResponseEntity.ok(codingService.runOrSubmitCode(id, code, language, true));
    }

    @PostMapping("/problems/{id}/toggle-bookmark")
    public ResponseEntity<Map<String, Object>> toggleBookmark(@PathVariable Long id) {
        return ResponseEntity.ok(codingService.toggleProblemBookmark(id));
    }
}
