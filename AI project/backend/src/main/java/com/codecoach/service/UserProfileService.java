package com.codecoach.service;

import com.codecoach.dto.auth.UserDto;
import com.codecoach.entity.User;
import com.codecoach.entity.UserActivity;
import com.codecoach.exception.BadRequestException;
import com.codecoach.repository.UserActivityRepository;
import com.codecoach.repository.UserRepository;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Map;

@Service
public class UserProfileService {

    private final UserRepository userRepository;
    private final UserActivityRepository activityRepository;
    private final PasswordEncoder passwordEncoder;
    private final AuthService authService;

    public UserProfileService(UserRepository userRepository,
                              UserActivityRepository activityRepository,
                              PasswordEncoder passwordEncoder,
                              AuthService authService) {
        this.userRepository = userRepository;
        this.activityRepository = activityRepository;
        this.passwordEncoder = passwordEncoder;
        this.authService = authService;
    }

    public UserDto getProfile() {
        return authService.getCurrentUserDto();
    }

    @Transactional
    public UserDto updateProfile(Map<String, String> payload) {
        User user = authService.getCurrentAuthenticatedUser();

        if (payload.containsKey("fullName") && !payload.get("fullName").isBlank()) {
            user.setFullName(payload.get("fullName").trim());
        }
        if (payload.containsKey("preferredTechnology")) {
            user.setPreferredTechnology(payload.get("preferredTechnology"));
        }
        if (payload.containsKey("learningGoal")) {
            user.setLearningGoal(payload.get("learningGoal"));
        }

        User saved = userRepository.save(user);

        activityRepository.save(UserActivity.builder()
                .user(saved)
                .activityType("PROFILE_UPDATED")
                .description("Updated profile information and preferences")
                .build());

        return authService.mapToUserDto(saved);
    }

    @Transactional
    public void changePassword(String currentPassword, String newPassword) {
        User user = authService.getCurrentAuthenticatedUser();

        if (!passwordEncoder.matches(currentPassword, user.getPassword())) {
            throw new BadRequestException("Current password does not match");
        }

        if (newPassword == null || newPassword.length() < 6) {
            throw new BadRequestException("New password must be at least 6 characters long");
        }

        user.setPassword(passwordEncoder.encode(newPassword));
        userRepository.save(user);

        activityRepository.save(UserActivity.builder()
                .user(user)
                .activityType("PASSWORD_CHANGED")
                .description("Account password successfully changed")
                .build());
    }
}
