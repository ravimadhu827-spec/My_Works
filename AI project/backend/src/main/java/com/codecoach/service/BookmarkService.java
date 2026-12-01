package com.codecoach.service;

import com.codecoach.entity.BookmarkedQuestion;
import com.codecoach.entity.User;
import com.codecoach.entity.UserActivity;
import com.codecoach.repository.BookmarkedQuestionRepository;
import com.codecoach.repository.UserActivityRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
public class BookmarkService {

    private final BookmarkedQuestionRepository bookmarkRepository;
    private final UserActivityRepository activityRepository;
    private final AuthService authService;

    public BookmarkService(BookmarkedQuestionRepository bookmarkRepository,
                           UserActivityRepository activityRepository,
                           AuthService authService) {
        this.bookmarkRepository = bookmarkRepository;
        this.activityRepository = activityRepository;
        this.authService = authService;
    }

    @Transactional(readOnly = true)
    public List<Map<String, Object>> getUserBookmarks() {
        User user = authService.getCurrentAuthenticatedUser();
        List<BookmarkedQuestion> list = bookmarkRepository.findByUserIdOrderByCreatedAtDesc(user.getId());

        List<Map<String, Object>> result = new ArrayList<>();
        for (BookmarkedQuestion b : list) {
            Map<String, Object> map = new HashMap<>();
            map.put("id", b.getId());
            map.put("bookmarkId", b.getId());
            map.put("itemType", b.getItemType());
            map.put("createdAt", b.getCreatedAt());

            if (b.getQuestion() != null) {
                map.put("questionId", b.getQuestion().getId());
                map.put("title", b.getQuestion().getTitle());
                map.put("category", b.getQuestion().getCategory());
                map.put("difficulty", b.getQuestion().getDifficulty());
                map.put("snippet", b.getQuestion().getQuestionText());
            } else if (b.getCodingProblem() != null) {
                map.put("problemId", b.getCodingProblem().getId());
                map.put("slug", b.getCodingProblem().getSlug());
                map.put("title", b.getCodingProblem().getTitle());
                map.put("difficulty", b.getCodingProblem().getDifficulty());
                map.put("category", b.getCodingProblem().getCategory());
                map.put("snippet", b.getCodingProblem().getDescription());
            }

            result.add(map);
        }

        return result;
    }

    @Transactional
    public void removeBookmark(Long bookmarkId) {
        User user = authService.getCurrentAuthenticatedUser();
        bookmarkRepository.findById(bookmarkId).ifPresent(b -> {
            if (b.getUser().getId().equals(user.getId())) {
                bookmarkRepository.delete(b);
            }
        });
    }
}
