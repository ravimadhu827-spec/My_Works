package com.codecoach.entity;

import jakarta.persistence.*;
import org.hibernate.annotations.CreationTimestamp;

import java.time.LocalDateTime;

@Entity
@Table(name = "coding_problems", indexes = {
        @Index(name = "idx_cp_slug", columnList = "slug"),
        @Index(name = "idx_cp_difficulty", columnList = "difficulty")
})
public class CodingProblem {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 150)
    private String title;

    @Column(nullable = false, unique = true, length = 150)
    private String slug;

    @Column(nullable = false, length = 30)
    private String difficulty;

    @Column(length = 60)
    private String category;

    @Column(nullable = false, columnDefinition = "TEXT")
    private String description;

    @Column(columnDefinition = "TEXT")
    private String constraintsText;

    @Column(columnDefinition = "TEXT")
    private String sampleInput;

    @Column(columnDefinition = "TEXT")
    private String sampleOutput;

    @Column(columnDefinition = "TEXT")
    private String expectedOutput;

    @Column(columnDefinition = "TEXT")
    private String starterCodeJava;

    @Column(columnDefinition = "TEXT")
    private String solutionCodeJava;

    @Column(columnDefinition = "TEXT")
    private String testCasesJson;

    @Column(columnDefinition = "TEXT")
    private String hintsJson;

    @Column(nullable = false)
    private Integer orderIndex = 0;

    @CreationTimestamp
    @Column(updatable = false)
    private LocalDateTime createdAt;

    public CodingProblem() {}

    public CodingProblem(Long id, String title, String slug, String difficulty, String category, String description, String constraintsText, String sampleInput, String sampleOutput, String expectedOutput, String starterCodeJava, String solutionCodeJava, String testCasesJson, String hintsJson, Integer orderIndex, LocalDateTime createdAt) {
        this.id = id;
        this.title = title;
        this.slug = slug;
        this.difficulty = difficulty;
        this.category = category;
        this.description = description;
        this.constraintsText = constraintsText;
        this.sampleInput = sampleInput;
        this.sampleOutput = sampleOutput;
        this.expectedOutput = expectedOutput;
        this.starterCodeJava = starterCodeJava;
        this.solutionCodeJava = solutionCodeJava;
        this.testCasesJson = testCasesJson;
        this.hintsJson = hintsJson;
        this.orderIndex = orderIndex != null ? orderIndex : 0;
        this.createdAt = createdAt;
    }

    public static Builder builder() { return new Builder(); }

    public static class Builder {
        private Long id;
        private String title;
        private String slug;
        private String difficulty;
        private String category;
        private String description;
        private String constraintsText;
        private String sampleInput;
        private String sampleOutput;
        private String expectedOutput;
        private String starterCodeJava;
        private String solutionCodeJava;
        private String testCasesJson;
        private String hintsJson;
        private Integer orderIndex = 0;
        private LocalDateTime createdAt;

        public Builder id(Long id) { this.id = id; return this; }
        public Builder title(String title) { this.title = title; return this; }
        public Builder slug(String slug) { this.slug = slug; return this; }
        public Builder difficulty(String difficulty) { this.difficulty = difficulty; return this; }
        public Builder category(String category) { this.category = category; return this; }
        public Builder description(String description) { this.description = description; return this; }
        public Builder constraintsText(String constraintsText) { this.constraintsText = constraintsText; return this; }
        public Builder sampleInput(String sampleInput) { this.sampleInput = sampleInput; return this; }
        public Builder sampleOutput(String sampleOutput) { this.sampleOutput = sampleOutput; return this; }
        public Builder expectedOutput(String expectedOutput) { this.expectedOutput = expectedOutput; return this; }
        public Builder starterCodeJava(String starterCodeJava) { this.starterCodeJava = starterCodeJava; return this; }
        public Builder solutionCodeJava(String solutionCodeJava) { this.solutionCodeJava = solutionCodeJava; return this; }
        public Builder testCasesJson(String testCasesJson) { this.testCasesJson = testCasesJson; return this; }
        public Builder hintsJson(String hintsJson) { this.hintsJson = hintsJson; return this; }
        public Builder orderIndex(Integer orderIndex) { this.orderIndex = orderIndex; return this; }
        public Builder createdAt(LocalDateTime createdAt) { this.createdAt = createdAt; return this; }

        public CodingProblem build() {
            return new CodingProblem(id, title, slug, difficulty, category, description, constraintsText, sampleInput, sampleOutput, expectedOutput, starterCodeJava, solutionCodeJava, testCasesJson, hintsJson, orderIndex, createdAt);
        }
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }
    public String getSlug() { return slug; }
    public void setSlug(String slug) { this.slug = slug; }
    public String getDifficulty() { return difficulty; }
    public void setDifficulty(String difficulty) { this.difficulty = difficulty; }
    public String getCategory() { return category; }
    public void setCategory(String category) { this.category = category; }
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
    public String getConstraintsText() { return constraintsText; }
    public void setConstraintsText(String constraintsText) { this.constraintsText = constraintsText; }
    public String getSampleInput() { return sampleInput; }
    public void setSampleInput(String sampleInput) { this.sampleInput = sampleInput; }
    public String getSampleOutput() { return sampleOutput; }
    public void setSampleOutput(String sampleOutput) { this.sampleOutput = sampleOutput; }
    public String getExpectedOutput() { return expectedOutput; }
    public void setExpectedOutput(String expectedOutput) { this.expectedOutput = expectedOutput; }
    public String getStarterCodeJava() { return starterCodeJava; }
    public void setStarterCodeJava(String starterCodeJava) { this.starterCodeJava = starterCodeJava; }
    public String getSolutionCodeJava() { return solutionCodeJava; }
    public void setSolutionCodeJava(String solutionCodeJava) { this.solutionCodeJava = solutionCodeJava; }
    public String getTestCasesJson() { return testCasesJson; }
    public void setTestCasesJson(String testCasesJson) { this.testCasesJson = testCasesJson; }
    public String getHintsJson() { return hintsJson; }
    public void setHintsJson(String hintsJson) { this.hintsJson = hintsJson; }
    public Integer getOrderIndex() { return orderIndex; }
    public void setOrderIndex(Integer orderIndex) { this.orderIndex = orderIndex; }
    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
}
