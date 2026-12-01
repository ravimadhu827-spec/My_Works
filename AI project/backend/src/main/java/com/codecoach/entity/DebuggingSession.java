package com.codecoach.entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import org.hibernate.annotations.CreationTimestamp;

import java.time.LocalDateTime;

@Entity
@Table(name = "debugging_sessions", indexes = {
        @Index(name = "idx_ds_user", columnList = "user_id")
})
public class DebuggingSession {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    @JsonIgnore
    private User user;

    @Column(nullable = false, length = 30)
    private String language;

    @Column(nullable = false, columnDefinition = "LONGTEXT")
    private String originalCode;

    @Column(length = 100)
    private String errorType;

    @Column(columnDefinition = "TEXT")
    private String errorDescription;

    @Column(columnDefinition = "TEXT")
    private String errorLocation;

    @Column(columnDefinition = "LONGTEXT")
    private String correctedCode;

    @Column(columnDefinition = "TEXT")
    private String explanation;

    @Column(columnDefinition = "TEXT")
    private String suggestions;

    @Column(columnDefinition = "TEXT")
    private String complexityInfo;

    private Boolean isAiGenerated = false;

    @CreationTimestamp
    @Column(updatable = false)
    private LocalDateTime createdAt;

    public DebuggingSession() {}

    public DebuggingSession(Long id, User user, String language, String originalCode, String errorType, String errorDescription, String errorLocation, String correctedCode, String explanation, String suggestions, String complexityInfo, Boolean isAiGenerated, LocalDateTime createdAt) {
        this.id = id;
        this.user = user;
        this.language = language;
        this.originalCode = originalCode;
        this.errorType = errorType;
        this.errorDescription = errorDescription;
        this.errorLocation = errorLocation;
        this.correctedCode = correctedCode;
        this.explanation = explanation;
        this.suggestions = suggestions;
        this.complexityInfo = complexityInfo;
        this.isAiGenerated = isAiGenerated != null ? isAiGenerated : false;
        this.createdAt = createdAt;
    }

    public static Builder builder() { return new Builder(); }

    public static class Builder {
        private Long id;
        private User user;
        private String language;
        private String originalCode;
        private String errorType;
        private String errorDescription;
        private String errorLocation;
        private String correctedCode;
        private String explanation;
        private String suggestions;
        private String complexityInfo;
        private Boolean isAiGenerated = false;
        private LocalDateTime createdAt;

        public Builder id(Long id) { this.id = id; return this; }
        public Builder user(User user) { this.user = user; return this; }
        public Builder language(String language) { this.language = language; return this; }
        public Builder originalCode(String originalCode) { this.originalCode = originalCode; return this; }
        public Builder errorType(String errorType) { this.errorType = errorType; return this; }
        public Builder errorDescription(String errorDescription) { this.errorDescription = errorDescription; return this; }
        public Builder errorLocation(String errorLocation) { this.errorLocation = errorLocation; return this; }
        public Builder correctedCode(String correctedCode) { this.correctedCode = correctedCode; return this; }
        public Builder explanation(String explanation) { this.explanation = explanation; return this; }
        public Builder suggestions(String suggestions) { this.suggestions = suggestions; return this; }
        public Builder complexityInfo(String complexityInfo) { this.complexityInfo = complexityInfo; return this; }
        public Builder isAiGenerated(Boolean isAiGenerated) { this.isAiGenerated = isAiGenerated; return this; }
        public Builder createdAt(LocalDateTime createdAt) { this.createdAt = createdAt; return this; }

        public DebuggingSession build() {
            return new DebuggingSession(id, user, language, originalCode, errorType, errorDescription, errorLocation, correctedCode, explanation, suggestions, complexityInfo, isAiGenerated, createdAt);
        }
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    @JsonIgnore
    public User getUser() { return user; }
    public void setUser(User user) { this.user = user; }
    public String getLanguage() { return language; }
    public void setLanguage(String language) { this.language = language; }
    public String getOriginalCode() { return originalCode; }
    public void setOriginalCode(String originalCode) { this.originalCode = originalCode; }
    public String getErrorType() { return errorType; }
    public void setErrorType(String errorType) { this.errorType = errorType; }
    public String getErrorDescription() { return errorDescription; }
    public void setErrorDescription(String errorDescription) { this.errorDescription = errorDescription; }
    public String getErrorLocation() { return errorLocation; }
    public void setErrorLocation(String errorLocation) { this.errorLocation = errorLocation; }
    public String getCorrectCode() { return correctedCode; }
    public String getCorrectedCode() { return correctedCode; }
    public void setCorrectedCode(String correctedCode) { this.correctedCode = correctedCode; }
    public String getExplanation() { return explanation; }
    public void setExplanation(String explanation) { this.explanation = explanation; }
    public String getSuggestions() { return suggestions; }
    public void setSuggestions(String suggestions) { this.suggestions = suggestions; }
    public String getComplexityInfo() { return complexityInfo; }
    public void setComplexityInfo(String complexityInfo) { this.complexityInfo = complexityInfo; }
    public Boolean getIsAiGenerated() { return isAiGenerated; }
    public void setIsAiGenerated(Boolean aiGenerated) { isAiGenerated = aiGenerated; }
    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
}
