package com.codecoach.repository;

import com.codecoach.entity.MockInterviewAnswer;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface MockInterviewAnswerRepository extends JpaRepository<MockInterviewAnswer, Long> {
    List<MockInterviewAnswer> findByMockInterviewIdOrderByCreatedAtAsc(Long mockInterviewId);
}
