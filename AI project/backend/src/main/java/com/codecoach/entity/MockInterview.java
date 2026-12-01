package com.codecoach.entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import org.hibernate.annotations.CreationTimestamp;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "mock_interviews", indexes = {
        @Index(name = "idx_mi_user", columnList = "user_id")
})
public class MockInterview {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    @JsonIgnore
    private User user;

    @Column(nullable = false, length = 30)
    private String interviewType;

    @Column(nullable = false, length = 50)
    private String technology;

    @Column(nullable = false, length = 30)
    private String difficulty;

    @Column(nullable = false)
    private Integer totalQuestions;

    private Integer completedQuestions = 0;
    private Integer overallScore = 0;

    @Column(columnDefinition = "TEXT")
    private String technicalFeedback;

    @Column(columnDefinition = "TEXT")
    private String strengths;

    @Column(columnDefinition = "TEXT")
    private String weaknesses;

    @Column(columnDefinition = "TEXT")
    private String suggestions;

    @Column(nullable = false, length = 30)
    private String status = "IN_PROGRESS";

    @CreationTimestamp
    @Column(updatable = false)
    private LocalDateTime startedAt;

    private LocalDateTime completedAt;

    @OneToMany(mappedBy = "mockInterview", cascade = CascadeType.ALL, orphanRemoval = true)
    @JsonIgnore
    private List<MockInterviewAnswer> answers = new ArrayList<>();

    public MockInterview() {}

    public MockInterview(Long id, User user, String interviewType, String technology, String difficulty, Integer totalQuestions, Integer completedQuestions, Integer overallScore, String technicalFeedback, String strengths, String weaknesses, String suggestions, String status, LocalDateTime startedAt, LocalDateTime completedAt, List<MockInterviewAnswer> answers) {
        this.id = id;
        this.user = user;
        this.interviewType = interviewType;
        this.technology = technology;
        this.difficulty = difficulty;
        this.totalQuestions = totalQuestions;
        this.completedQuestions = completedQuestions != null ? completedQuestions : 0;
        this.overallScore = overallScore != null ? overallScore : 0;
        this.technicalFeedback = technicalFeedback;
        this.strengths = strengths;
        this.weaknesses = weaknesses;
        this.suggestions = suggestions;
        this.status = status != null ? status : "IN_PROGRESS";
        this.startedAt = startedAt;
        this.completedAt = completedAt;
        this.answers = answers != null ? answers : new ArrayList<>();
    }

    public static Builder builder() { return new Builder(); }

    public static class Builder {
        private Long id;
        private User user;
        private String interviewType;
        private String technology;
        private String difficulty;
        private Integer totalQuestions;
        private Integer completedQuestions = 0;
        private Integer overallScore = 0;
        private String technicalFeedback;
        private String strengths;
        private String weaknesses;
        private String suggestions;
        private String status = "IN_PROGRESS";
        private LocalDateTime startedAt;
        private LocalDateTime completedAt;
        private List<MockInterviewAnswer> answers = new ArrayList<>();

        public Builder id(Long id) { this.id = id; return this; }
        public Builder user(User user) { this.user = user; return this; }
        public Builder interviewType(String interviewType) { this.interviewType = interviewType; return this; }
        public Builder technology(String technology) { this.technology = technology; return this; }
        public Builder difficulty(String difficulty) { this.difficulty = difficulty; return this; }
        public Builder totalQuestions(Integer totalQuestions) { this.totalQuestions = totalQuestions; return this; }
        public Builder completedQuestions(Integer completedQuestions) { this.completedQuestions = completedQuestions; return this; }
        public Builder overallScore(Integer overallScore) { this.overallScore = overallScore; return this; }
        public Builder technicalFeedback(String technicalFeedback) { this.technicalFeedback = technicalFeedback; return this; }
        public Builder strengths(String strengths) { this.strengths = strengths; return this; }
        public Builder weaknesses(String weaknesses) { this.weaknesses = weaknesses; return this; }
        public Builder suggestions(String suggestions) { this.suggestions = suggestions; return this; }
        public Builder status(String status) { this.status = status; return this; }
        public Builder startedAt(LocalDateTime startedAt) { this.startedAt = startedAt; return this; }
        public Builder completedAt(LocalDateTime completedAt) { this.completedAt = completedAt; return this; }
        public Builder answers(List<MockInterviewAnswer> answers) { this.answers = answers; return this; }

        public MockInterview build() {
            return new MockInterview(id, user, interviewType, technology, difficulty, totalQuestions, completedQuestions, overallScore, technicalFeedback, strengths, weaknesses, suggestions, status, startedAt, completedAt, answers);
        }
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    @JsonIgnore
    public User getUser() { return user; }
    public void setUser(User user) { this.user = user; }
    public String getInterviewType() { return interviewType; }
    public void setInterviewType(String interviewType) { this.interviewType = interviewType; }
    public String getTechnology() { return technology; }
    public void setTechnology(String technology) { this.technology = technology; }
    public String getDifficulty() { return difficulty; }
    public void setDifficulty(String difficulty) { this.difficulty = difficulty; }
    public Integer getTotalQuestions() { return totalQuestions; }
    public void setTotalQuestions(Integer totalQuestions) { this.totalQuestions = totalQuestions; }
    public Integer getCompletedQuestions() { return completedQuestions; }
    public void setCompletedQuestions(Integer completedQuestions) { this.completedQuestions = completedQuestions; }
    public Integer getOverallScore() { return overallScore; }
    public void setOverallScore(Integer overallScore) { this.overallScore = overallScore; }
    public String getTechnicalFeedback() { return technicalFeedback; }
    public void setTechnicalFeedback(String technicalFeedback) { this.technicalFeedback = technicalFeedback; }
    public String getStrengths() { return strengths; }
    public void setStrengths(String strengths) { this.strengths = strengths; }
    public String getWeaknesses() { return weaknesses; }
    public void setWeaknesses(String weaknesses) { this.weaknesses = weaknesses; }
    public String getSuggestions() { return suggestions; }
    public void setSuggestions(String suggestions) { this.suggestions = suggestions; }
    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
    public LocalDateTime getStartedAt() { return startedAt; }
    public void setStartedAt(LocalDateTime startedAt) { this.startedAt = startedAt; }
    public LocalDateTime getCompletedAt() { return completedAt; }
    public void setCompletedAt(LocalDateTime completedAt) { this.completedAt = completedAt; }
    @JsonIgnore
    public List<MockInterviewAnswer> getAnswers() { return answers; }
    public void setAnswers(List<MockInterviewAnswer> answers) { this.answers = answers; }
}
