package com.codecoach.entity;

import jakarta.persistence.*;
import org.hibernate.annotations.CreationTimestamp;

import java.time.LocalDateTime;

@Entity
@Table(name = "interview_questions", indexes = {
        @Index(name = "idx_iq_category", columnList = "category"),
        @Index(name = "idx_iq_difficulty", columnList = "difficulty"),
        @Index(name = "idx_iq_type", columnList = "questionType")
})
public class InterviewQuestion {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 200)
    private String title;

    @Column(nullable = false, length = 50)
    private String category;

    @Column(length = 80)
    private String subcategory;

    @Column(nullable = false, length = 30)
    private String difficulty;

    @Column(nullable = false, length = 30)
    private String questionType = "CONCEPTUAL";

    @Column(nullable = false, columnDefinition = "TEXT")
    private String questionText;

    @Column(columnDefinition = "TEXT")
    private String optionsJson;

    @Column(nullable = false, columnDefinition = "TEXT")
    private String correctAnswer;

    @Column(columnDefinition = "TEXT")
    private String explanation;

    @Column(columnDefinition = "TEXT")
    private String exampleCode;

    @Column(columnDefinition = "TEXT")
    private String interviewTip;

    private Boolean isFrequentlyAsked = false;

    @CreationTimestamp
    @Column(updatable = false)
    private LocalDateTime createdAt;

    public InterviewQuestion() {}

    public InterviewQuestion(Long id, String title, String category, String subcategory, String difficulty, String questionType, String questionText, String optionsJson, String correctAnswer, String explanation, String exampleCode, String interviewTip, Boolean isFrequentlyAsked, LocalDateTime createdAt) {
        this.id = id;
        this.title = title;
        this.category = category;
        this.subcategory = subcategory;
        this.difficulty = difficulty;
        this.questionType = questionType != null ? questionType : "CONCEPTUAL";
        this.questionText = questionText;
        this.optionsJson = optionsJson;
        this.correctAnswer = correctAnswer;
        this.explanation = explanation;
        this.exampleCode = exampleCode;
        this.interviewTip = interviewTip;
        this.isFrequentlyAsked = isFrequentlyAsked != null ? isFrequentlyAsked : false;
        this.createdAt = createdAt;
    }

    public static Builder builder() { return new Builder(); }

    public static class Builder {
        private Long id;
        private String title;
        private String category;
        private String subcategory;
        private String difficulty;
        private String questionType = "CONCEPTUAL";
        private String questionText;
        private String optionsJson;
        private String correctAnswer;
        private String explanation;
        private String exampleCode;
        private String interviewTip;
        private Boolean isFrequentlyAsked = false;
        private LocalDateTime createdAt;

        public Builder id(Long id) { this.id = id; return this; }
        public Builder title(String title) { this.title = title; return this; }
        public Builder category(String category) { this.category = category; return this; }
        public Builder subcategory(String subcategory) { this.subcategory = subcategory; return this; }
        public Builder difficulty(String difficulty) { this.difficulty = difficulty; return this; }
        public Builder questionType(String questionType) { this.questionType = questionType; return this; }
        public Builder questionText(String questionText) { this.questionText = questionText; return this; }
        public Builder optionsJson(String optionsJson) { this.optionsJson = optionsJson; return this; }
        public Builder correctAnswer(String correctAnswer) { this.correctAnswer = correctAnswer; return this; }
        public Builder explanation(String explanation) { this.explanation = explanation; return this; }
        public Builder exampleCode(String exampleCode) { this.exampleCode = exampleCode; return this; }
        public Builder interviewTip(String interviewTip) { this.interviewTip = interviewTip; return this; }
        public Builder isFrequentlyAsked(Boolean isFrequentlyAsked) { this.isFrequentlyAsked = isFrequentlyAsked; return this; }
        public Builder createdAt(LocalDateTime createdAt) { this.createdAt = createdAt; return this; }

        public InterviewQuestion build() {
            return new InterviewQuestion(id, title, category, subcategory, difficulty, questionType, questionText, optionsJson, correctAnswer, explanation, exampleCode, interviewTip, isFrequentlyAsked, createdAt);
        }
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }
    public String getCategory() { return category; }
    public void setCategory(String category) { this.category = category; }
    public String getSubcategory() { return subcategory; }
    public void setSubcategory(String subcategory) { this.subcategory = subcategory; }
    public String getDifficulty() { return difficulty; }
    public void setDifficulty(String difficulty) { this.difficulty = difficulty; }
    public String getQuestionType() { return questionType; }
    public void setQuestionType(String questionType) { this.questionType = questionType; }
    public String getQuestionText() { return questionText; }
    public void setQuestionText(String questionText) { this.questionText = questionText; }
    public String getOptionsJson() { return optionsJson; }
    public void setOptionsJson(String optionsJson) { this.optionsJson = optionsJson; }
    public String getCorrectAnswer() { return correctAnswer; }
    public void setCorrectAnswer(String correctAnswer) { this.correctAnswer = correctAnswer; }
    public String getExplanation() { return explanation; }
    public void setExplanation(String explanation) { this.explanation = explanation; }
    public String getExampleCode() { return exampleCode; }
    public void setExampleCode(String exampleCode) { this.exampleCode = exampleCode; }
    public String getInterviewTip() { return interviewTip; }
    public void setInterviewTip(String interviewTip) { this.interviewTip = interviewTip; }
    public Boolean getIsFrequentlyAsked() { return isFrequentlyAsked; }
    public void setIsFrequentlyAsked(Boolean frequentlyAsked) { isFrequentlyAsked = frequentlyAsked; }
    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
}
