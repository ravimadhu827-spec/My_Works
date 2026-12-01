package com.codecoach.entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import org.hibernate.annotations.CreationTimestamp;

import java.time.LocalDateTime;

@Entity
@Table(name = "mock_interview_answers", indexes = {
        @Index(name = "idx_mia_interview", columnList = "mock_interview_id")
})
public class MockInterviewAnswer {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "mock_interview_id", nullable = false)
    @JsonIgnore
    private MockInterview mockInterview;

    @Column(nullable = false, columnDefinition = "TEXT")
    private String questionText;

    @Column(nullable = false, columnDefinition = "TEXT")
    private String userAnswer;

    private Integer score = 0;

    @Column(columnDefinition = "TEXT")
    private String feedback;

    @Column(columnDefinition = "TEXT")
    private String missingConcepts;

    @CreationTimestamp
    @Column(updatable = false)
    private LocalDateTime createdAt;

    public MockInterviewAnswer() {}

    public MockInterviewAnswer(Long id, MockInterview mockInterview, String questionText, String userAnswer, Integer score, String feedback, String missingConcepts, LocalDateTime createdAt) {
        this.id = id;
        this.mockInterview = mockInterview;
        this.questionText = questionText;
        this.userAnswer = userAnswer;
        this.score = score != null ? score : 0;
        this.feedback = feedback;
        this.missingConcepts = missingConcepts;
        this.createdAt = createdAt;
    }

    public static Builder builder() { return new Builder(); }

    public static class Builder {
        private Long id;
        private MockInterview mockInterview;
        private String questionText;
        private String userAnswer;
        private Integer score = 0;
        private String feedback;
        private String missingConcepts;
        private LocalDateTime createdAt;

        public Builder id(Long id) { this.id = id; return this; }
        public Builder mockInterview(MockInterview mockInterview) { this.mockInterview = mockInterview; return this; }
        public Builder questionText(String questionText) { this.questionText = questionText; return this; }
        public Builder userAnswer(String userAnswer) { this.userAnswer = userAnswer; return this; }
        public Builder score(Integer score) { this.score = score; return this; }
        public Builder feedback(String feedback) { this.feedback = feedback; return this; }
        public Builder missingConcepts(String missingConcepts) { this.missingConcepts = missingConcepts; return this; }
        public Builder createdAt(LocalDateTime createdAt) { this.createdAt = createdAt; return this; }

        public MockInterviewAnswer build() {
            return new MockInterviewAnswer(id, mockInterview, questionText, userAnswer, score, feedback, missingConcepts, createdAt);
        }
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    @JsonIgnore
    public MockInterview getMockInterview() { return mockInterview; }
    public void setMockInterview(MockInterview mockInterview) { this.mockInterview = mockInterview; }
    public String getQuestionText() { return questionText; }
    public void setQuestionText(String questionText) { this.questionText = questionText; }
    public String getUserAnswer() { return userAnswer; }
    public void setUserAnswer(String userAnswer) { this.userAnswer = userAnswer; }
    public Integer getScore() { return score; }
    public void setScore(Integer score) { this.score = score; }
    public String getFeedback() { return feedback; }
    public void setFeedback(String feedback) { this.feedback = feedback; }
    public String getMissingConcepts() { return missingConcepts; }
    public void setMissingConcepts(String missingConcepts) { this.missingConcepts = missingConcepts; }
    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
}
