package com.codecoach.controller;

import com.codecoach.entity.DebuggingSession;
import com.codecoach.service.CodeDebuggerService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/debugger")
public class CodeDebuggerController {

    private final CodeDebuggerService debuggerService;

    public CodeDebuggerController(CodeDebuggerService debuggerService) {
        this.debuggerService = debuggerService;
    }

    @PostMapping("/analyze")
    public ResponseEntity<Map<String, Object>> analyzeCode(@RequestBody Map<String, String> payload) {
        String language = payload.getOrDefault("language", "java");
        String code = payload.getOrDefault("code", "");
        return ResponseEntity.ok(debuggerService.debugCode(language, code));
    }

    @GetMapping("/sessions")
    public ResponseEntity<List<DebuggingSession>> getSessions() {
        return ResponseEntity.ok(debuggerService.getUserSessions());
    }
}
