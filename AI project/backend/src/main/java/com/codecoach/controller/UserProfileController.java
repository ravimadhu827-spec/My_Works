package com.codecoach.controller;

import com.codecoach.dto.auth.UserDto;
import com.codecoach.service.UserProfileService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/profile")
public class UserProfileController {

    private final UserProfileService profileService;

    public UserProfileController(UserProfileService profileService) {
        this.profileService = profileService;
    }

    @GetMapping
    public ResponseEntity<UserDto> getProfile() {
        return ResponseEntity.ok(profileService.getProfile());
    }

    @PutMapping
    public ResponseEntity<UserDto> updateProfile(@RequestBody Map<String, String> payload) {
        return ResponseEntity.ok(profileService.updateProfile(payload));
    }

    @PostMapping("/change-password")
    public ResponseEntity<Map<String, String>> changePassword(@RequestBody Map<String, String> payload) {
        String currentPassword = payload.get("currentPassword");
        String newPassword = payload.get("newPassword");
        profileService.changePassword(currentPassword, newPassword);
        return ResponseEntity.ok(Map.of("message", "Password changed successfully", "status", "success"));
    }
}
