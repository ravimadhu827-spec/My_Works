package com.codecoach.service;

import com.codecoach.dto.auth.AuthResponse;
import com.codecoach.dto.auth.LoginRequest;
import com.codecoach.dto.auth.RegisterRequest;
import com.codecoach.dto.auth.UserDto;
import com.codecoach.entity.User;
import com.codecoach.entity.UserActivity;
import com.codecoach.exception.BadRequestException;
import com.codecoach.exception.ResourceNotFoundException;
import com.codecoach.repository.UserActivityRepository;
import com.codecoach.repository.UserRepository;
import com.codecoach.security.JwtTokenProvider;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class AuthService {

    private final UserRepository userRepository;
    private final UserActivityRepository activityRepository;
    private final PasswordEncoder passwordEncoder;
    private final AuthenticationManager authenticationManager;
    private final JwtTokenProvider tokenProvider;

    public AuthService(UserRepository userRepository,
                       UserActivityRepository activityRepository,
                       PasswordEncoder passwordEncoder,
                       AuthenticationManager authenticationManager,
                       JwtTokenProvider tokenProvider) {
        this.userRepository = userRepository;
        this.activityRepository = activityRepository;
        this.passwordEncoder = passwordEncoder;
        this.authenticationManager = authenticationManager;
        this.tokenProvider = tokenProvider;
    }

    @Transactional
    public AuthResponse register(RegisterRequest request) {
        if (request.getConfirmPassword() != null && !request.getPassword().equals(request.getConfirmPassword())) {
            throw new BadRequestException("Password and confirm password do not match");
        }

        if (userRepository.existsByEmail(request.getEmail().trim().toLowerCase())) {
            throw new BadRequestException("An account with this email already exists");
        }

        User user = User.builder()
                .fullName(request.getFullName().trim())
                .email(request.getEmail().trim().toLowerCase())
                .password(passwordEncoder.encode(request.getPassword()))
                .preferredTechnology(request.getPreferredTechnology() != null ? request.getPreferredTechnology() : "Java")
                .learningGoal(request.getLearningGoal() != null ? request.getLearningGoal() : "Prepare for Full Stack Developer interviews")
                .role("ROLE_USER")
                .build();

        User savedUser = userRepository.save(user);

        activityRepository.save(UserActivity.builder()
                .user(savedUser)
                .activityType("ACCOUNT_CREATED")
                .description("Welcome to CodeCoach AI! Account registered.")
                .build());

        String token = tokenProvider.generateTokenForUsername(savedUser.getEmail());

        return AuthResponse.builder()
                .token(token)
                .user(mapToUserDto(savedUser))
                .build();
    }

    public AuthResponse login(LoginRequest request) {
        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(
                        request.getEmail().trim().toLowerCase(),
                        request.getPassword()
                )
        );

        SecurityContextHolder.getContext().setAuthentication(authentication);
        String token = tokenProvider.generateToken(authentication);

        User user = userRepository.findByEmail(request.getEmail().trim().toLowerCase())
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        activityRepository.save(UserActivity.builder()
                .user(user)
                .activityType("USER_LOGIN")
                .description("Signed into CodeCoach AI portal")
                .build());

        return AuthResponse.builder()
                .token(token)
                .user(mapToUserDto(user))
                .build();
    }

    public User getCurrentAuthenticatedUser() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        if (authentication == null || !authentication.isAuthenticated() || "anonymousUser".equals(authentication.getPrincipal())) {
            throw new BadRequestException("No authenticated user session");
        }
        String email = authentication.getName();
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with email: " + email));
    }

    public UserDto getCurrentUserDto() {
        return mapToUserDto(getCurrentAuthenticatedUser());
    }

    public UserDto mapToUserDto(User user) {
        return UserDto.builder()
                .id(user.getId())
                .fullName(user.getFullName())
                .email(user.getEmail())
                .preferredTechnology(user.getPreferredTechnology())
                .learningGoal(user.getLearningGoal())
                .role(user.getRole())
                .createdAt(user.getCreatedAt())
                .build();
    }
}
