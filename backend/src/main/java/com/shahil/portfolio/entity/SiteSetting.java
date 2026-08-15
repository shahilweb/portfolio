package com.shahil.portfolio.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "site_settings")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class SiteSetting {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 150)
    private String siteTitle;

    private String siteDescription;

    @Builder.Default
    private Boolean enable3d = true;

    @Builder.Default
    private String themeDefault = "cream";

    @Builder.Default
    private Boolean maintenanceMode = false;

    @Builder.Default
    private Boolean contactEmailNotification = true;
}
