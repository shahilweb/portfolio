package com.shahil.portfolio.entity;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "profiles")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Profile {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 100)
    private String name;

    @Column(nullable = false)
    private String tagline;

    private String headline;

    @Column(columnDefinition = "TEXT", nullable = false)
    private String bio;

    @Column(columnDefinition = "TEXT")
    private String aboutStory;

    @Column(nullable = false, length = 100)
    private String email;

    @Column(nullable = false, length = 30)
    private String phone;

    @Column(nullable = false, length = 150)
    private String location;

    @Column(nullable = false, length = 150)
    private String university;

    @Column(nullable = false, length = 150)
    private String degree;

    @Column(nullable = false, length = 50)
    private String duration;

    private String githubUrl;
    private String linkedinUrl;
    private String instagramUrl;
    private String avatarUrl;
    private String resumeUrl;

    @Builder.Default
    private Boolean isOpenToWork = true;

    private String yearsOfExperience;
    private String projectsCompleted;
    private String problemSolvingCount;
    private String cgpa;

    @Column(name = "updated_at")
    private LocalDateTime updatedAt;

    @PreUpdate
    @PrePersist
    protected void onSave() {
        updatedAt = LocalDateTime.now();
    }
}
