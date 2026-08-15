package com.shahil.portfolio.service;

import com.shahil.portfolio.entity.Education;
import com.shahil.portfolio.repository.EducationRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class EducationService {

    private final EducationRepository educationRepository;

    @Transactional(readOnly = true)
    public List<Education> getAllEducation() {
        return educationRepository.findAllByOrderByDisplayOrderAsc();
    }

    @Transactional
    public Education createEducation(Education education) {
        return educationRepository.save(education);
    }

    @Transactional
    public Education updateEducation(Long id, Education updated) {
        Education education = educationRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Education entry not found: " + id));
        education.setInstitution(updated.getInstitution());
        education.setDegree(updated.getDegree());
        education.setField(updated.getField());
        education.setDuration(updated.getDuration());
        education.setStatus(updated.getStatus());
        education.setLocation(updated.getLocation());
        education.setGrade(updated.getGrade());
        education.setDescription(updated.getDescription());
        education.setCourses(updated.getCourses());
        education.setDisplayOrder(updated.getDisplayOrder());

        return educationRepository.save(education);
    }

    @Transactional
    public void deleteEducation(Long id) {
        educationRepository.deleteById(id);
    }
}
