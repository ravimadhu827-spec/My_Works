package com.codecoach.entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import org.hibernate.annotations.CreationTimestamp;

import java.time.LocalDateTime;

@Entity
@Table(name = "bookmarked_questions", uniqueConstraints = {
        @UniqueConstraint(name = "uk_user_question_bookmark", columnNames = {"user_id", "question_id"}),
        @UniqueConstraint(name = "uk_user_problem_bookmark", columnNames = {"user_id", "problem_id"})
})
public class BookmarkedQuestion {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    @JsonIgnore
    private User user;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "question_id")
    private InterviewQuestion question;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "problem_id")
    private CodingProblem codingProblem;

    @Column(length = 20)
    private String itemType = "QUESTION";

    @CreationTimestamp
    @Column(updatable = false)
    private LocalDateTime createdAt;

    public BookmarkedQuestion() {}

    public BookmarkedQuestion(Long id, User user, InterviewQuestion question, CodingProblem codingProblem, String itemType, LocalDateTime createdAt) {
        this.id = id;
        this.user = user;
        this.question = question;
        this.codingProblem = codingProblem;
        this.itemType = itemType != null ? itemType : "QUESTION";
        this.createdAt = createdAt;
    }

    public static Builder builder() { return new Builder(); }

    public static class Builder {
        private Long id;
        private User user;
        private InterviewQuestion question;
        private CodingProblem codingProblem;
        private String itemType = "QUESTION";
        private LocalDateTime createdAt;

        public Builder id(Long id) { this.id = id; return this; }
        public Builder user(User user) { this.user = user; return this; }
        public Builder question(InterviewQuestion question) { this.question = question; return this; }
        public Builder codingProblem(CodingProblem codingProblem) { this.codingProblem = codingProblem; return this; }
        public Builder itemType(String itemType) { this.itemType = itemType; return this; }
        public Builder createdAt(LocalDateTime createdAt) { this.createdAt = createdAt; return this; }

        public BookmarkedQuestion build() {
            return new BookmarkedQuestion(id, user, question, codingProblem, itemType, createdAt);
        }
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    @JsonIgnore
    public User getUser() { return user; }
    public void setUser(User user) { this.user = user; }
    public InterviewQuestion getQuestion() { return question; }
    public void setQuestion(InterviewQuestion question) { this.question = question; }
    public CodingProblem getCodingProblem() { return codingProblem; }
    public void setCodingProblem(CodingProblem codingProblem) { this.codingProblem = codingProblem; }
    public String getItemType() { return itemType; }
    public void setItemType(String itemType) { this.itemType = itemType; }
    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
}
