package com.shahil.portfolio.service;

import com.shahil.portfolio.entity.Project;
import com.shahil.portfolio.repository.ProjectRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class ProjectService {

    private final ProjectRepository projectRepository;

    @Transactional(readOnly = true)
    public List<Project> getAllProjects() {
        return projectRepository.findAllByOrderByDisplayOrderAsc();
    }

    @Transactional(readOnly = true)
    public Project getProjectById(Long id) {
        return projectRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Project not found with id: " + id));
    }

    @Transactional(readOnly = true)
    public Project getProjectBySlug(String slug) {
        return projectRepository.findBySlug(slug)
                .orElseThrow(() -> new RuntimeException("Project not found with slug: " + slug));
    }

    @Transactional
    public Project createProject(Project project) {
        if (project.getSlug() == null || project.getSlug().isBlank()) {
            project.setSlug(project.getTitle().toLowerCase().replaceAll("[^a-z0-9]+", "-"));
        }
        return projectRepository.save(project);
    }

    @Transactional
    public Project updateProject(Long id, Project updated) {
        Project project = getProjectById(id);
        project.setTitle(updated.getTitle());
        project.setSlug(updated.getSlug() != null ? updated.getSlug() : project.getSlug());
        project.setTagline(updated.getTagline());
        project.setDescription(updated.getDescription());
        project.setLongDescription(updated.getLongDescription());
        project.setCategory(updated.getCategory());
        project.setFeatured(updated.getFeatured());
        project.setGithubUrl(updated.getGithubUrl());
        project.setLiveUrl(updated.getLiveUrl());
        project.setImageUrl(updated.getImageUrl());
        project.setProjectDate(updated.getProjectDate());
        project.setDisplayOrder(updated.getDisplayOrder());
        project.setTags(updated.getTags());
        project.setHighlights(updated.getHighlights());

        return projectRepository.save(project);
    }

    @Transactional
    public void deleteProject(Long id) {
        projectRepository.deleteById(id);
    }
}
