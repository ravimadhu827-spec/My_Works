package com.codecoach.service;

import com.codecoach.entity.*;
import com.codecoach.repository.*;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;

import java.time.DayOfWeek;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.*;

@Service
public class DashboardService {

    private final UserRepository userRepository;
    private final InterviewQuestionRepository questionRepository;
    private final UserQuestionProgressRepository questionProgressRepository;
    private final CodingProblemRepository problemRepository;
    private final CodingSubmissionRepository submissionRepository;
    private final MockInterviewRepository interviewRepository;
    private final UserActivityRepository activityRepository;
    private final AuthService authService;

    public DashboardService(UserRepository userRepository,
                            InterviewQuestionRepository questionRepository,
                            UserQuestionProgressRepository questionProgressRepository,
                            CodingProblemRepository problemRepository,
                            CodingSubmissionRepository submissionRepository,
                            MockInterviewRepository interviewRepository,
                            UserActivityRepository activityRepository,
                            AuthService authService) {
        this.userRepository = userRepository;
        this.questionRepository = questionRepository;
        this.questionProgressRepository = questionProgressRepository;
        this.problemRepository = problemRepository;
        this.submissionRepository = submissionRepository;
        this.interviewRepository = interviewRepository;
        this.activityRepository = activityRepository;
        this.authService = authService;
    }

    @org.springframework.transaction.annotation.Transactional(readOnly = true)
    public Map<String, Object> getDashboardData() {
        User user = authService.getCurrentAuthenticatedUser();
        Long userId = user.getId();

        // Stats calculations
        List<UserQuestionProgress> progressList = questionProgressRepository.findByUserId(userId);
        long questionsAttempted = progressList.size();
        long questionsCompleted = progressList.stream().filter(p -> Boolean.TRUE.equals(p.getCompleted())).count();

        long codingProblemsSolved = submissionRepository.countDistinctAcceptedProblemsByUserId(userId);
        long mockInterviewsCompleted = interviewRepository.countByUserIdAndStatus(userId, "COMPLETED");
        Double avgInterviewScore = interviewRepository.getAverageScoreByUserId(userId);
        double overallPerformance = avgInterviewScore != null ? Math.round(avgInterviewScore * 10.0) / 10.0 : 0.0;

        // Subject-wise performance
        List<InterviewQuestion> allQuestions = questionRepository.findAll();
        Set<Long> completedQIds = new HashSet<>();
        for (UserQuestionProgress p : progressList) {
            if (Boolean.TRUE.equals(p.getCompleted()) && p.getQuestion() != null) {
                completedQIds.add(p.getQuestion().getId());
            }
        }

        Map<String, int[]> subjectCounts = new LinkedHashMap<>();
        subjectCounts.put("CORE_JAVA", new int[]{0, 0});
        subjectCounts.put("OOP", new int[]{0, 0});
        subjectCounts.put("ADVANCED_JAVA", new int[]{0, 0});
        subjectCounts.put("SPRING", new int[]{0, 0});
        subjectCounts.put("DATABASE", new int[]{0, 0});
        subjectCounts.put("FRONTEND", new int[]{0, 0});

        for (InterviewQuestion q : allQuestions) {
            String cat = q.getCategory() != null ? q.getCategory().toUpperCase() : "OTHER";
            subjectCounts.putIfAbsent(cat, new int[]{0, 0});
            subjectCounts.get(cat)[0]++;
            if (completedQIds.contains(q.getId())) {
                subjectCounts.get(cat)[1]++;
            }
        }

        List<Map<String, Object>> subjectPerformance = new ArrayList<>();
        subjectCounts.forEach((subject, counts) -> {
            int total = counts[0];
            int comp = counts[1];
            double pct = total > 0 ? (comp * 100.0) / total : 0;
            subjectPerformance.add(Map.of(
                    "subject", formatSubjectName(subject),
                    "total", total,
                    "completed", comp,
                    "percentage", Math.round(pct * 10.0) / 10.0
            ));
        });

        // Weekly Activity (Last 7 days)
        LocalDate today = LocalDate.now();
        List<Map<String, Object>> weeklyActivity = new ArrayList<>();
        List<UserActivity> allUserActivities = activityRepository.findByUserIdOrderByCreatedAtDesc(userId);

        for (int i = 6; i >= 0; i--) {
            LocalDate date = today.minusDays(i);
            long count = allUserActivities.stream()
                    .filter(a -> a.getCreatedAt() != null && a.getCreatedAt().toLocalDate().isEqual(date))
                    .count();

            weeklyActivity.add(Map.of(
                    "day", date.getDayOfWeek().name().substring(0, 3),
                    "date", date.toString(),
                    "actions", count,
                    "tasksCompleted", count
            ));
        }

        // Recent Activities (Latest 5)
        List<UserActivity> recentActivities = activityRepository.findByUserIdOrderByCreatedAtDesc(userId, PageRequest.of(0, 5));
        List<Map<String, Object>> recentActivityList = new ArrayList<>();
        for (UserActivity a : recentActivities) {
            Map<String, Object> actMap = new HashMap<>();
            actMap.put("id", a.getId());
            actMap.put("activityType", a.getActivityType());
            actMap.put("description", a.getDescription());
            actMap.put("createdAt", a.getCreatedAt());
            recentActivityList.add(actMap);
        }

        // Daily Coding Challenge (problem #1 or first unsolved)
        CodingProblem dailyChallenge = problemRepository.findAllByOrderByOrderIndexAsc().stream().findFirst().orElse(null);

        // Continue Learning (first uncompleted question)
        InterviewQuestion continueQuestion = allQuestions.stream()
                .filter(q -> !completedQIds.contains(q.getId()))
                .findFirst()
                .orElse(allQuestions.isEmpty() ? null : allQuestions.get(0));

        // Recommended Questions
        List<InterviewQuestion> recommended = questionRepository.findByIsFrequentlyAskedTrue();
        if (recommended.isEmpty()) recommended = allQuestions.stream().limit(3).toList();

        long totalQuestions = allQuestions.size();
        long totalCodingProblems = problemRepository.count();
        double totalLearningHours = Math.round(((questionsCompleted * 12.0 + codingProblemsSolved * 25.0 + mockInterviewsCompleted * 30.0 + allUserActivities.size() * 5.0) / 60.0) * 10.0) / 10.0;
        double overallProgress = (totalQuestions + totalCodingProblems == 0) ? 0.0 :
                Math.round(((double) (questionsCompleted + codingProblemsSolved) / (totalQuestions + totalCodingProblems)) * 1000.0) / 10.0;

        Map<String, Object> statsMap = new HashMap<>();
        statsMap.put("totalQuestionsAttempted", questionsAttempted);
        statsMap.put("questionsCompleted", questionsCompleted);
        statsMap.put("totalQuestions", totalQuestions);
        statsMap.put("codingProblemsSolved", codingProblemsSolved);
        statsMap.put("totalCodingProblems", totalCodingProblems);
        statsMap.put("completedProblems", codingProblemsSolved);
        statsMap.put("totalLearningHours", totalLearningHours);
        statsMap.put("overallProgress", overallProgress);
        statsMap.put("mockInterviewsCompleted", mockInterviewsCompleted);
        statsMap.put("overallPerformance", overallPerformance);

        Map<String, Object> response = new HashMap<>();
        response.put("userName", user.getFullName());
        response.put("preferredTechnology", user.getPreferredTechnology());
        response.put("learningGoal", user.getLearningGoal());
        response.put("stats", statsMap);
        response.putAll(statsMap);
        response.put("weeklyActivity", weeklyActivity);
        response.put("subjectPerformance", subjectPerformance);
        response.put("recentActivities", recentActivityList);
        response.put("dailyChallenge", dailyChallenge);
        response.put("continueQuestion", continueQuestion);
        response.put("recommendedQuestions", recommended.stream().limit(4).toList());

        return response;
    }

    private String formatSubjectName(String key) {
        return switch (key) {
            case "CORE_JAVA" -> "Core Java";
            case "OOP" -> "OOP Principles";
            case "ADVANCED_JAVA" -> "Advanced Java";
            case "SPRING" -> "Spring Framework";
            case "DATABASE" -> "Database & SQL";
            case "FRONTEND" -> "Frontend & React";
            default -> key;
        };
    }
}
