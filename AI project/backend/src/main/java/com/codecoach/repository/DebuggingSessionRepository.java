package com.codecoach.repository;

import com.codecoach.entity.DebuggingSession;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface DebuggingSessionRepository extends JpaRepository<DebuggingSession, Long> {
    List<DebuggingSession> findByUserIdOrderByCreatedAtDesc(Long userId);
    long countByUserId(Long userId);
}
