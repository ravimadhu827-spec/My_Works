package com.codecoach.repository;

import com.codecoach.entity.MockInterview;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface MockInterviewRepository extends JpaRepository<MockInterview, Long> {
    List<MockInterview> findByUserIdOrderByStartedAtDesc(Long userId);
    long countByUserIdAndStatus(Long userId, String status);

    @Query("SELECT AVG(m.overallScore) FROM MockInterview m WHERE m.user.id = :userId AND m.status = 'COMPLETED'")
    Double getAverageScoreByUserId(@Param("userId") Long userId);
}
