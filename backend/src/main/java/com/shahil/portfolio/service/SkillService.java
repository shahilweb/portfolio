package com.shahil.portfolio.service;

import com.shahil.portfolio.entity.Skill;
import com.shahil.portfolio.repository.SkillRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class SkillService {

    private final SkillRepository skillRepository;

    @Transactional(readOnly = true)
    public List<Skill> getAllSkills() {
        return skillRepository.findAllByOrderByDisplayOrderAsc();
    }

    @Transactional
    public Skill createSkill(Skill skill) {
        return skillRepository.save(skill);
    }

    @Transactional
    public Skill updateSkill(Long id, Skill updated) {
        Skill skill = skillRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Skill not found with id: " + id));
        skill.setName(updated.getName());
        skill.setCategory(updated.getCategory());
        skill.setLevel(updated.getLevel());
        skill.setIconName(updated.getIconName());
        skill.setDescription(updated.getDescription());
        skill.setFeatured(updated.getFeatured());
        skill.setDisplayOrder(updated.getDisplayOrder());

        return skillRepository.save(skill);
    }

    @Transactional
    public void deleteSkill(Long id) {
        skillRepository.deleteById(id);
    }
}
