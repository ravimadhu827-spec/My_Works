package com.codecoach.repository;

import com.codecoach.entity.CodingProblem;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface CodingProblemRepository extends JpaRepository<CodingProblem, Long> {
    List<CodingProblem> findAllByOrderByOrderIndexAsc();
    Optional<CodingProblem> findBySlug(String slug);
    List<CodingProblem> findByDifficultyIgnoreCase(String difficulty);
}
