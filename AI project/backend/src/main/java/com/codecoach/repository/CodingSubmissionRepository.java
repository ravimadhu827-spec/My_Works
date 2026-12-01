package com.codecoach.repository;

import com.codecoach.entity.CodingSubmission;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface CodingSubmissionRepository extends JpaRepository<CodingSubmission, Long> {
    @Query("SELECT s FROM CodingSubmission s JOIN FETCH s.problem WHERE s.user.id = :userId ORDER BY s.createdAt DESC")
    List<CodingSubmission> findByUserIdOrderByCreatedAtDesc(@Param("userId") Long userId);

    @Query("SELECT s FROM CodingSubmission s JOIN FETCH s.problem WHERE s.user.id = :userId AND s.problem.id = :problemId ORDER BY s.createdAt DESC")
    List<CodingSubmission> findByUserIdAndProblemIdOrderByCreatedAtDesc(@Param("userId") Long userId, @Param("problemId") Long problemId);
    long countByUserId(Long userId);
    long countByUserIdAndStatus(Long userId, String status);

    @Query("SELECT COUNT(DISTINCT s.problem.id) FROM CodingSubmission s WHERE s.user.id = :userId AND s.status = 'ACCEPTED'")
    long countDistinctAcceptedProblemsByUserId(@Param("userId") Long userId);
}
