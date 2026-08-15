package com.shahil.portfolio.repository;

import com.shahil.portfolio.entity.Project;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface ProjectRepository extends JpaRepository<Project, Long> {
    Optional<Project> findBySlug(String slug);
    List<Project> findByFeaturedTrueOrderByDisplayOrderAsc();
    List<Project> findAllByOrderByDisplayOrderAsc();
    List<Project> findByCategoryIgnoreCase(String category);
}
