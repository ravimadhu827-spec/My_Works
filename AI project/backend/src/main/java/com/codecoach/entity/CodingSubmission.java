package com.codecoach.entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.persistence.*;
import org.hibernate.annotations.CreationTimestamp;

import java.time.LocalDateTime;

@Entity
@Table(name = "coding_submissions", indexes = {
        @Index(name = "idx_cs_user", columnList = "user_id"),
        @Index(name = "idx_cs_problem", columnList = "problem_id")
})
public class CodingSubmission {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    @JsonIgnore
    private User user;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "problem_id", nullable = false)
    @JsonIgnoreProperties({"hibernateLazyInitializer", "handler"})
    private CodingProblem problem;

    @Column(nullable = false, columnDefinition = "TEXT")
    private String code;

    @Column(nullable = false, length = 30)
    private String language = "java";

    @Column(nullable = false, length = 30)
    private String status;

    private Integer passedTestCases = 0;
    private Integer totalTestCases = 0;
    private Long executionTimeMs;

    @Column(columnDefinition = "TEXT")
    private String outputLogs;

    @CreationTimestamp
    @Column(updatable = false)
    private LocalDateTime createdAt;

    public CodingSubmission() {}

    public CodingSubmission(Long id, User user, CodingProblem problem, String code, String language, String status, Integer passedTestCases, Integer totalTestCases, Long executionTimeMs, String outputLogs, LocalDateTime createdAt) {
        this.id = id;
        this.user = user;
        this.problem = problem;
        this.code = code;
        this.language = language != null ? language : "java";
        this.status = status;
        this.passedTestCases = passedTestCases != null ? passedTestCases : 0;
        this.totalTestCases = totalTestCases != null ? totalTestCases : 0;
        this.executionTimeMs = executionTimeMs;
        this.outputLogs = outputLogs;
        this.createdAt = createdAt;
    }

    public static Builder builder() { return new Builder(); }

    public static class Builder {
        private Long id;
        private User user;
        private CodingProblem problem;
        private String code;
        private String language = "java";
        private String status;
        private Integer passedTestCases = 0;
        private Integer totalTestCases = 0;
        private Long executionTimeMs;
        private String outputLogs;
        private LocalDateTime createdAt;

        public Builder id(Long id) { this.id = id; return this; }
        public Builder user(User user) { this.user = user; return this; }
        public Builder problem(CodingProblem problem) { this.problem = problem; return this; }
        public Builder code(String code) { this.code = code; return this; }
        public Builder language(String language) { this.language = language; return this; }
        public Builder status(String status) { this.status = status; return this; }
        public Builder passedTestCases(Integer passedTestCases) { this.passedTestCases = passedTestCases; return this; }
        public Builder totalTestCases(Integer totalTestCases) { this.totalTestCases = totalTestCases; return this; }
        public Builder executionTimeMs(Long executionTimeMs) { this.executionTimeMs = executionTimeMs; return this; }
        public Builder outputLogs(String outputLogs) { this.outputLogs = outputLogs; return this; }
        public Builder createdAt(LocalDateTime createdAt) { this.createdAt = createdAt; return this; }

        public CodingSubmission build() {
            return new CodingSubmission(id, user, problem, code, language, status, passedTestCases, totalTestCases, executionTimeMs, outputLogs, createdAt);
        }
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    @JsonIgnore
    public User getUser() { return user; }
    public void setUser(User user) { this.user = user; }
    public CodingProblem getProblem() { return problem; }
    public void setProblem(CodingProblem problem) { this.problem = problem; }
    public String getCode() { return code; }
    public void setCode(String code) { this.code = code; }
    public String getLanguage() { return language; }
    public void setLanguage(String language) { this.language = language; }
    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
    public Integer getPassedTestCases() { return passedTestCases; }
    public void setPassedTestCases(Integer passedTestCases) { this.passedTestCases = passedTestCases; }
    public Integer getTotalTestCases() { return totalTestCases; }
    public void setTotalTestCases(Integer totalTestCases) { this.totalTestCases = totalTestCases; }
    public Long getExecutionTimeMs() { return executionTimeMs; }
    public void setExecutionTimeMs(Long executionTimeMs) { this.executionTimeMs = executionTimeMs; }
    public String getOutputLogs() { return outputLogs; }
    public void setOutputLogs(String outputLogs) { this.outputLogs = outputLogs; }
    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
}
