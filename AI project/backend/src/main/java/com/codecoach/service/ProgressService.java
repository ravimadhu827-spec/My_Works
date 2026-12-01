package com.codecoach.service;

import com.codecoach.entity.*;
import com.codecoach.repository.*;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.*;

@Service
public class ProgressService {

    private final InterviewQuestionRepository questionRepository;
    private final UserQuestionProgressRepository questionProgressRepository;
    private final CodingProblemRepository problemRepository;
    private final CodingSubmissionRepository submissionRepository;
    private final MockInterviewRepository interviewRepository;
    private final UserActivityRepository activityRepository;
    private final AuthService authService;

    public ProgressService(InterviewQuestionRepository questionRepository,
                           UserQuestionProgressRepository questionProgressRepository,
                           CodingProblemRepository problemRepository,
                           CodingSubmissionRepository submissionRepository,
                           MockInterviewRepository interviewRepository,
                           UserActivityRepository activityRepository,
                           AuthService authService) {
        this.questionRepository = questionRepository;
        this.questionProgressRepository = questionProgressRepository;
        this.problemRepository = problemRepository;
        this.submissionRepository = submissionRepository;
        this.interviewRepository = interviewRepository;
        this.activityRepository = activityRepository;
        this.authService = authService;
    }

    @org.springframework.transaction.annotation.Transactional(readOnly = true)
    public Map<String, Object> getProgressAnalytics() {
        User user = authService.getCurrentAuthenticatedUser();
        Long userId = user.getId();

        List<UserQuestionProgress> progressList = questionProgressRepository.findByUserId(userId);
        long questionsAttempted = progressList.size();
        long questionsCompleted = progressList.stream().filter(p -> Boolean.TRUE.equals(p.getCompleted())).count();

        long codingProblemsSolved = submissionRepository.countDistinctAcceptedProblemsByUserId(userId);
        long mockInterviewsAttended = interviewRepository.countByUserIdAndStatus(userId, "COMPLETED");
        Double avgInterviewScore = interviewRepository.getAverageScoreByUserId(userId);
        double averageScore = avgInterviewScore != null ? Math.round(avgInterviewScore * 10.0) / 10.0 : 0.0;

        // Weekly Progress (days)
        LocalDate today = LocalDate.now();
        List<UserActivity> activities = activityRepository.findByUserIdOrderByCreatedAtDesc(userId);
        List<Map<String, Object>> weeklyProgress = new ArrayList<>();
        for (int i = 6; i >= 0; i--) {
            LocalDate date = today.minusDays(i);
            long count = activities.stream()
                    .filter(a -> a.getCreatedAt() != null && a.getCreatedAt().toLocalDate().isEqual(date))
                    .count();
            weeklyProgress.add(Map.of(
                    "day", date.getDayOfWeek().name().substring(0, 3),
                    "date", date.toString(),
                    "tasksCompleted", count
            ));
        }

        // Monthly Progress (4 weeks)
        List<Map<String, Object>> monthlyProgress = new ArrayList<>();
        for (int w = 3; w >= 0; w--) {
            LocalDate weekStart = today.minusWeeks(w).minusDays(today.getDayOfWeek().getValue() - 1);
            LocalDate weekEnd = weekStart.plusDays(6);
            long count = activities.stream()
                    .filter(a -> a.getCreatedAt() != null &&
                            !a.getCreatedAt().toLocalDate().isBefore(weekStart) &&
                            !a.getCreatedAt().toLocalDate().isAfter(weekEnd))
                    .count();
            monthlyProgress.add(Map.of(
                    "week", "Week " + (4 - w),
                    "range", weekStart.getMonth().name().substring(0, 3) + " " + weekStart.getDayOfMonth(),
                    "tasksCompleted", count
            ));
        }

        // Subject Breakdown
        List<InterviewQuestion> allQuestions = questionRepository.findAll();
        Set<Long> completedQIds = new HashSet<>();
        for (UserQuestionProgress p : progressList) {
            if (Boolean.TRUE.equals(p.getCompleted()) && p.getQuestion() != null) {
                completedQIds.add(p.getQuestion().getId());
            }
        }

        Map<String, int[]> subjectCounts = new HashMap<>();
        for (InterviewQuestion q : allQuestions) {
            String cat = q.getCategory() != null ? q.getCategory() : "GENERAL";
            subjectCounts.putIfAbsent(cat, new int[]{0, 0});
            subjectCounts.get(cat)[0]++;
            if (completedQIds.contains(q.getId())) {
                subjectCounts.get(cat)[1]++;
            }
        }

        List<Map<String, Object>> subjects = new ArrayList<>();
        subjectCounts.forEach((cat, counts) -> {
            int tot = counts[0];
            int cmp = counts[1];
            double pct = tot > 0 ? (cmp * 100.0) / tot : 0;
            subjects.add(Map.of(
                    "category", cat,
                    "total", tot,
                    "completed", cmp,
                    "percentage", Math.round(pct * 10.0) / 10.0
            ));
        });

        List<Map<String, Object>> recentActivityList = new ArrayList<>();
        for (UserActivity a : activities.stream().limit(10).toList()) {
            Map<String, Object> map = new HashMap<>();
            map.put("id", a.getId());
            map.put("activityType", a.getActivityType());
            map.put("description", a.getDescription());
            map.put("createdAt", a.getCreatedAt());
            recentActivityList.add(map);
        }

        Map<String, Object> response = new HashMap<>();
        response.put("totalQuestionsAttempted", questionsAttempted);
        response.put("questionsCompleted", questionsCompleted);
        response.put("codingProblemsSolved", codingProblemsSolved);
        response.put("mockInterviewsAttended", mockInterviewsAttended);
        response.put("averageInterviewScore", averageScore);
        response.put("weeklyProgress", weeklyProgress);
        response.put("monthlyProgress", monthlyProgress);
        response.put("subjectWisePerformance", subjects);
        response.put("recentActivities", recentActivityList);

        return response;
    }
}
