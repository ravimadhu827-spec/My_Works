package com.codecoach.repository;

import com.codecoach.entity.BookmarkedQuestion;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface BookmarkedQuestionRepository extends JpaRepository<BookmarkedQuestion, Long> {
    @Query("SELECT b FROM BookmarkedQuestion b LEFT JOIN FETCH b.question LEFT JOIN FETCH b.codingProblem WHERE b.user.id = :userId ORDER BY b.createdAt DESC")
    List<BookmarkedQuestion> findByUserIdOrderByCreatedAtDesc(@Param("userId") Long userId);
    Optional<BookmarkedQuestion> findByUserIdAndQuestionId(Long userId, Long questionId);
    Optional<BookmarkedQuestion> findByUserIdAndCodingProblemId(Long userId, Long problemId);
    void deleteByUserIdAndQuestionId(Long userId, Long questionId);
    void deleteByUserIdAndCodingProblemId(Long userId, Long problemId);
}
