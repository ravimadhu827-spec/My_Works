package com.codecoach.repository;

import com.codecoach.entity.InterviewQuestion;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface InterviewQuestionRepository extends JpaRepository<InterviewQuestion, Long> {
    List<InterviewQuestion> findByCategoryIgnoreCase(String category);

    List<InterviewQuestion> findByCategoryIgnoreCaseAndDifficultyIgnoreCase(String category, String difficulty);

    @Query("SELECT q FROM InterviewQuestion q WHERE " +
           "(:category IS NULL OR LOWER(q.category) = LOWER(:category)) AND " +
           "(:difficulty IS NULL OR LOWER(q.difficulty) = LOWER(:difficulty)) AND " +
           "(:search IS NULL OR LOWER(q.title) LIKE LOWER(CONCAT('%', :search, '%')) OR LOWER(q.questionText) LIKE LOWER(CONCAT('%', :search, '%')))")
    List<InterviewQuestion> searchQuestions(@Param("category") String category,
                                            @Param("difficulty") String difficulty,
                                            @Param("search") String search);

    List<InterviewQuestion> findByIsFrequentlyAskedTrue();
}
