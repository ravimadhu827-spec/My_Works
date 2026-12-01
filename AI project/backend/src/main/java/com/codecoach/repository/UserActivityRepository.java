package com.codecoach.repository;

import com.codecoach.entity.UserActivity;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface UserActivityRepository extends JpaRepository<UserActivity, Long> {
    List<UserActivity> findByUserIdOrderByCreatedAtDesc(Long userId, Pageable pageable);
    List<UserActivity> findByUserIdOrderByCreatedAtDesc(Long userId);
}
