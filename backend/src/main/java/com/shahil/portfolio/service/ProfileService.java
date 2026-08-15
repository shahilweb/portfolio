package com.shahil.portfolio.service;

import com.shahil.portfolio.entity.Profile;
import com.shahil.portfolio.repository.ProfileRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class ProfileService {

    private final ProfileRepository profileRepository;

    @Transactional(readOnly = true)
    public Profile getProfile() {
        return profileRepository.findAll().stream().findFirst().orElseGet(() ->
                Profile.builder()
                        .name("Shahil Ahamad")
                        .tagline("ASPIRING SOFTWARE DEVELOPER & FULL-STACK DEVELOPER")
                        .headline("Crafting High-Performance Full-Stack Systems & Immersive Digital Experiences")
                        .bio("BCA student at Integral University (2024–2027) with a deep passion for building scalable full-stack applications.")
                        .email("mdshahilahmad884@gmail.com")
                        .phone("+91 9565963595")
                        .location("Lucknow, Uttar Pradesh, India")
                        .university("Integral University")
                        .degree("Bachelor of Computer Applications (BCA)")
                        .duration("2024 – 2027")
                        .githubUrl("https://github.com/shahilweb")
                        .linkedinUrl("https://www.linkedin.com/in/shahil-ahamad-276337326")
                        .instagramUrl("https://www.instagram.com/itz_shahil_0007")
                        .avatarUrl("/assets/shahil-profile.jpg")
                        .resumeUrl("/assets/resume.pdf")
                        .isOpenToWork(true)
                        .yearsOfExperience("2+ Years")
                        .projectsCompleted("12+")
                        .problemSolvingCount("350+")
                        .cgpa("Pursuing")
                        .build()
        );
    }

    @Transactional
    public Profile updateProfile(Profile updated) {
        Profile existing = profileRepository.findAll().stream().findFirst().orElse(null);
        if (existing != null) {
            updated.setId(existing.getId());
        }
        return profileRepository.save(updated);
    }
}
