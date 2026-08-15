package com.shahil.portfolio.service;

import com.shahil.portfolio.entity.Experience;
import com.shahil.portfolio.repository.ExperienceRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class ExperienceService {

    private final ExperienceRepository experienceRepository;

    @Transactional(readOnly = true)
    public List<Experience> getAllExperience() {
        return experienceRepository.findAllByOrderByDisplayOrderAsc();
    }

    @Transactional
    public Experience createExperience(Experience experience) {
        return experienceRepository.save(experience);
    }

    @Transactional
    public Experience updateExperience(Long id, Experience updated) {
        Experience exp = experienceRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Experience entry not found: " + id));
        exp.setTitle(updated.getTitle());
        exp.setOrganization(updated.getOrganization());
        exp.setPeriod(updated.getPeriod());
        exp.setType(updated.getType());
        exp.setLocation(updated.getLocation());
        exp.setDescription(updated.getDescription());
        exp.setAchievements(updated.getAchievements());
        exp.setDisplayOrder(updated.getDisplayOrder());

        return experienceRepository.save(exp);
    }

    @Transactional
    public void deleteExperience(Long id) {
        experienceRepository.deleteById(id);
    }
}
