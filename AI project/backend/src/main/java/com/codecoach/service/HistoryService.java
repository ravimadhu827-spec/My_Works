package com.codecoach.service;

import com.codecoach.entity.*;
import com.codecoach.repository.*;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
public class HistoryService {

    private final CodingSubmissionRepository submissionRepository;
    private final DebuggingSessionRepository debuggingRepository;
    private final MockInterviewRepository interviewRepository;
    private final UserQuestionProgressRepository questionProgressRepository;
    private final UserActivityRepository activityRepository;
    private final AuthService authService;

    public HistoryService(CodingSubmissionRepository submissionRepository,
                          DebuggingSessionRepository debuggingRepository,
                          MockInterviewRepository interviewRepository,
                          UserQuestionProgressRepository questionProgressRepository,
                          UserActivityRepository activityRepository,
                          AuthService authService) {
        this.submissionRepository = submissionRepository;
        this.debuggingRepository = debuggingRepository;
        this.interviewRepository = interviewRepository;
        this.questionProgressRepository = questionProgressRepository;
        this.activityRepository = activityRepository;
        this.authService = authService;
    }

    @Transactional(readOnly = true)
    public Map<String, Object> getUserHistory() {
        User user = authService.getCurrentAuthenticatedUser();
        Long userId = user.getId();

        List<CodingSubmission> submissions = submissionRepository.findByUserIdOrderByCreatedAtDesc(userId);
        List<Map<String, Object>> submissionList = new ArrayList<>();
        for (CodingSubmission s : submissions) {
            Map<String, Object> item = new HashMap<>();
            item.put("id", s.getId());
            item.put("status", s.getStatus());
            item.put("code", s.getCode());
            item.put("language", s.getLanguage());
            item.put("passedTestCases", s.getPassedTestCases());
            item.put("totalTestCases", s.getTotalTestCases());
            item.put("executionTimeMs", s.getExecutionTimeMs());
            item.put("createdAt", s.getCreatedAt());
            if (s.getProblem() != null) {
                Map<String, Object> prob = new HashMap<>();
                prob.put("id", s.getProblem().getId());
                prob.put("title", s.getProblem().getTitle());
                prob.put("slug", s.getProblem().getSlug());
                prob.put("difficulty", s.getProblem().getDifficulty());
                prob.put("category", s.getProblem().getCategory());
                item.put("problem", prob);
            }
            submissionList.add(item);
        }

        List<DebuggingSession> debugSessions = debuggingRepository.findByUserIdOrderByCreatedAtDesc(userId);
        List<Map<String, Object>> debugList = new ArrayList<>();
        for (DebuggingSession d : debugSessions) {
            Map<String, Object> item = new HashMap<>();
            item.put("id", d.getId());
            item.put("language", d.getLanguage());
            item.put("errorType", d.getErrorType());
            item.put("errorDescription", d.getErrorDescription());
            item.put("originalCode", d.getOriginalCode());
            item.put("correctedCode", d.getCorrectedCode());
            item.put("createdAt", d.getCreatedAt());
            debugList.add(item);
        }

        List<MockInterview> mockInterviews = interviewRepository.findByUserIdOrderByStartedAtDesc(userId);
        List<Map<String, Object>> interviewList = new ArrayList<>();
        for (MockInterview m : mockInterviews) {
            Map<String, Object> item = new HashMap<>();
            item.put("id", m.getId());
            item.put("interviewType", m.getInterviewType());
            item.put("technology", m.getTechnology());
            item.put("difficulty", m.getDifficulty());
            item.put("overallScore", m.getOverallScore());
            item.put("completedQuestions", m.getCompletedQuestions());
            item.put("totalQuestions", m.getTotalQuestions());
            item.put("strengths", m.getStrengths());
            item.put("startedAt", m.getStartedAt());
            item.put("completedAt", m.getCompletedAt());
            item.put("status", m.getStatus());
            interviewList.add(item);
        }

        List<UserQuestionProgress> progressList = questionProgressRepository.findByUserId(userId);
        List<Map<String, Object>> completedQuestions = new ArrayList<>();
        for (UserQuestionProgress p : progressList) {
            if (Boolean.TRUE.equals(p.getCompleted()) && p.getQuestion() != null) {
                Map<String, Object> item = new HashMap<>();
                item.put("questionId", p.getQuestion().getId());
                item.put("title", p.getQuestion().getTitle());
                item.put("category", p.getQuestion().getCategory());
                item.put("difficulty", p.getQuestion().getDifficulty());
                item.put("completedAt", p.getCompletedAt() != null ? p.getCompletedAt() : p.getCreatedAt());
                completedQuestions.add(item);
            }
        }

        List<UserActivity> activities = activityRepository.findByUserIdOrderByCreatedAtDesc(userId);
        List<Map<String, Object>> activityList = new ArrayList<>();
        for (UserActivity a : activities) {
            Map<String, Object> item = new HashMap<>();
            item.put("id", a.getId());
            item.put("activityType", a.getActivityType());
            item.put("description", a.getDescription());
            item.put("createdAt", a.getCreatedAt());
            activityList.add(item);
        }

        Map<String, Object> history = new HashMap<>();
        history.put("codingSubmissions", submissionList);
        history.put("debuggingSessions", debugList);
        history.put("mockInterviews", interviewList);
        history.put("completedQuestions", completedQuestions);
        history.put("learningActivities", activityList);

        return history;
    }
}
