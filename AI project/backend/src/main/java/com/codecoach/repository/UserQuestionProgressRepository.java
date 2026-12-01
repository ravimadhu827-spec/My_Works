package com.codecoach.repository;

import com.codecoach.entity.UserQuestionProgress;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface UserQuestionProgressRepository extends JpaRepository<UserQuestionProgress, Long> {
    Optional<UserQuestionProgress> findByUserIdAndQuestionId(Long userId, Long questionId);

    @Query("SELECT p FROM UserQuestionProgress p JOIN FETCH p.question WHERE p.user.id = :userId")
    List<UserQuestionProgress> findByUserId(@Param("userId") Long userId);

    long countByUserIdAndCompletedTrue(Long userId);
}
