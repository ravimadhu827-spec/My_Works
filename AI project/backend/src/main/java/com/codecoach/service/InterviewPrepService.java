package com.codecoach.service;

import com.codecoach.entity.BookmarkedQuestion;
import com.codecoach.entity.InterviewQuestion;
import com.codecoach.entity.User;
import com.codecoach.entity.UserActivity;
import com.codecoach.entity.UserQuestionProgress;
import com.codecoach.exception.ResourceNotFoundException;
import com.codecoach.repository.BookmarkedQuestionRepository;
import com.codecoach.repository.InterviewQuestionRepository;
import com.codecoach.repository.UserActivityRepository;
import com.codecoach.repository.UserQuestionProgressRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.*;

@Service
public class InterviewPrepService {

    private final InterviewQuestionRepository questionRepository;
    private final UserQuestionProgressRepository progressRepository;
    private final BookmarkedQuestionRepository bookmarkRepository;
    private final UserActivityRepository activityRepository;
    private final AuthService authService;

    public InterviewPrepService(InterviewQuestionRepository questionRepository,
                                UserQuestionProgressRepository progressRepository,
                                BookmarkedQuestionRepository bookmarkRepository,
                                UserActivityRepository activityRepository,
                                AuthService authService) {
        this.questionRepository = questionRepository;
        this.progressRepository = progressRepository;
        this.bookmarkRepository = bookmarkRepository;
        this.activityRepository = activityRepository;
        this.authService = authService;
    }

    public List<Map<String, Object>> getQuestions(String category, String difficulty, String search) {
        User user = authService.getCurrentAuthenticatedUser();
        List<InterviewQuestion> questions = questionRepository.searchQuestions(
                category != null && !category.equalsIgnoreCase("ALL") ? category : null,
                difficulty != null && !difficulty.equalsIgnoreCase("ALL") ? difficulty : null,
                search != null && !search.isBlank() ? search.trim() : null
        );

        Set<Long> completedIds = new HashSet<>();
        for (UserQuestionProgress p : progressRepository.findByUserId(user.getId())) {
            if (Boolean.TRUE.equals(p.getCompleted()) && p.getQuestion() != null) {
                completedIds.add(p.getQuestion().getId());
            }
        }

        Set<Long> bookmarkedIds = new HashSet<>();
        for (BookmarkedQuestion b : bookmarkRepository.findByUserIdOrderByCreatedAtDesc(user.getId())) {
            if (b.getQuestion() != null) {
                bookmarkedIds.add(b.getQuestion().getId());
            }
        }

        List<Map<String, Object>> result = new ArrayList<>();
        for (InterviewQuestion q : questions) {
            Map<String, Object> map = new HashMap<>();
            map.put("id", q.getId());
            map.put("title", q.getTitle());
            map.put("category", q.getCategory());
            map.put("subcategory", q.getSubcategory());
            map.put("difficulty", q.getDifficulty());
            map.put("questionType", q.getQuestionType());
            map.put("questionText", q.getQuestionText());
            map.put("optionsJson", q.getOptionsJson());
            map.put("correctAnswer", q.getCorrectAnswer());
            map.put("explanation", q.getExplanation());
            map.put("exampleCode", q.getExampleCode());
            map.put("interviewTip", q.getInterviewTip());
            map.put("isFrequentlyAsked", q.getIsFrequentlyAsked());
            map.put("isCompleted", completedIds.contains(q.getId()));
            map.put("isBookmarked", bookmarkedIds.contains(q.getId()));
            result.add(map);
        }

        return result;
    }

    @Transactional
    public Map<String, Object> toggleCompletion(Long questionId) {
        User user = authService.getCurrentAuthenticatedUser();
        InterviewQuestion question = questionRepository.findById(questionId)
                .orElseThrow(() -> new ResourceNotFoundException("Question not found"));

        UserQuestionProgress progress = progressRepository.findByUserIdAndQuestionId(user.getId(), questionId)
                .orElse(UserQuestionProgress.builder()
                        .user(user)
                        .question(question)
                        .completed(false)
                        .build());

        boolean newStatus = !Boolean.TRUE.equals(progress.getCompleted());
        progress.setCompleted(newStatus);
        progress.setCompletedAt(newStatus ? LocalDateTime.now() : null);
        progressRepository.save(progress);

        if (newStatus) {
            activityRepository.save(UserActivity.builder()
                    .user(user)
                    .activityType("INTERVIEW_PREP")
                    .description("Mastered interview concept: " + question.getTitle())
                    .build());
        }

        return Map.of("questionId", questionId, "isCompleted", newStatus);
    }

    @Transactional
    public Map<String, Object> toggleBookmark(Long questionId) {
        User user = authService.getCurrentAuthenticatedUser();
        InterviewQuestion question = questionRepository.findById(questionId)
                .orElseThrow(() -> new ResourceNotFoundException("Question not found"));

        Optional<BookmarkedQuestion> existing = bookmarkRepository.findByUserIdAndQuestionId(user.getId(), questionId);
        boolean isBookmarked;
        if (existing.isPresent()) {
            bookmarkRepository.delete(existing.get());
            isBookmarked = false;
        } else {
            bookmarkRepository.save(BookmarkedQuestion.builder()
                    .user(user)
                    .question(question)
                    .itemType("QUESTION")
                    .build());
            isBookmarked = true;

            activityRepository.save(UserActivity.builder()
                    .user(user)
                    .activityType("BOOKMARK")
                    .description("Bookmarked interview question: " + question.getTitle())
                    .build());
        }

        return Map.of("questionId", questionId, "isBookmarked", isBookmarked);
    }

    public Map<String, Object> getCategoryStats() {
        User user = authService.getCurrentAuthenticatedUser();
        List<InterviewQuestion> all = questionRepository.findAll();
        Set<Long> completedIds = new HashSet<>();
        for (UserQuestionProgress p : progressRepository.findByUserId(user.getId())) {
            if (Boolean.TRUE.equals(p.getCompleted()) && p.getQuestion() != null) {
                completedIds.add(p.getQuestion().getId());
            }
        }

        Map<String, int[]> statsMap = new HashMap<>(); // [total, completed]
        for (InterviewQuestion q : all) {
            statsMap.putIfAbsent(q.getCategory(), new int[]{0, 0});
            statsMap.get(q.getCategory())[0]++;
            if (completedIds.contains(q.getId())) {
                statsMap.get(q.getCategory())[1]++;
            }
        }

        Map<String, Object> response = new HashMap<>();
        statsMap.forEach((category, counts) -> {
            int total = counts[0];
            int completed = counts[1];
            double pct = total > 0 ? (completed * 100.0) / total : 0;
            response.put(category, Map.of(
                    "total", total,
                    "completed", completed,
                    "percentage", Math.round(pct * 10.0) / 10.0
            ));
        });

        return response;
    }
}
