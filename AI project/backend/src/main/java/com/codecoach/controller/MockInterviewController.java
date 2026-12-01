package com.codecoach.controller;

import com.codecoach.entity.MockInterview;
import com.codecoach.service.MockInterviewService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/mock-interview")
public class MockInterviewController {

    private final MockInterviewService interviewService;

    public MockInterviewController(MockInterviewService interviewService) {
        this.interviewService = interviewService;
    }

    @PostMapping("/start")
    public ResponseEntity<Map<String, Object>> startInterview(@RequestBody Map<String, Object> payload) {
        String interviewType = (String) payload.getOrDefault("interviewType", "Technical");
        String technology = (String) payload.getOrDefault("technology", "Java");
        String difficulty = (String) payload.getOrDefault("difficulty", "Intermediate");
        int totalQuestions = ((Number) payload.getOrDefault("totalQuestions", 5)).intValue();

        return ResponseEntity.ok(interviewService.startInterview(interviewType, technology, difficulty, totalQuestions));
    }

    @PostMapping("/{id}/submit-answer")
    public ResponseEntity<Map<String, Object>> submitAnswer(
            @PathVariable Long id,
            @RequestBody Map<String, Object> payload) {
        String questionText = (String) payload.get("questionText");
        String userAnswer = (String) payload.get("userAnswer");
        int currentQuestionIndex = ((Number) payload.getOrDefault("currentQuestionIndex", 1)).intValue();

        return ResponseEntity.ok(interviewService.submitAnswer(id, questionText, userAnswer, currentQuestionIndex));
    }

    @GetMapping("/{id}/report")
    public ResponseEntity<Map<String, Object>> getReport(@PathVariable Long id) {
        return ResponseEntity.ok(interviewService.getInterviewReport(id));
    }

    @GetMapping("/sessions")
    public ResponseEntity<List<MockInterview>> getSessions() {
        return ResponseEntity.ok(interviewService.getUserInterviews());
    }
}
