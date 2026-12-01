package com.codecoach.controller;

import com.codecoach.service.InterviewPrepService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/interview-prep")
public class InterviewPrepController {

    private final InterviewPrepService prepService;

    public InterviewPrepController(InterviewPrepService prepService) {
        this.prepService = prepService;
    }

    @GetMapping("/questions")
    public ResponseEntity<List<Map<String, Object>>> getQuestions(
            @RequestParam(required = false) String category,
            @RequestParam(required = false) String difficulty,
            @RequestParam(required = false) String search) {
        return ResponseEntity.ok(prepService.getQuestions(category, difficulty, search));
    }

    @PostMapping("/questions/{id}/toggle-complete")
    public ResponseEntity<Map<String, Object>> toggleComplete(@PathVariable Long id) {
        return ResponseEntity.ok(prepService.toggleCompletion(id));
    }

    @PostMapping("/questions/{id}/toggle-bookmark")
    public ResponseEntity<Map<String, Object>> toggleBookmark(@PathVariable Long id) {
        return ResponseEntity.ok(prepService.toggleBookmark(id));
    }

    @GetMapping("/stats")
    public ResponseEntity<Map<String, Object>> getCategoryStats() {
        return ResponseEntity.ok(prepService.getCategoryStats());
    }
}
