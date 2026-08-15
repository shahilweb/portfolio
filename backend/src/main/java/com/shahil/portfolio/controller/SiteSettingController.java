package com.shahil.portfolio.controller;

import com.shahil.portfolio.entity.SiteSetting;
import com.shahil.portfolio.repository.SiteSettingRepository;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/site-settings")
@RequiredArgsConstructor
@Tag(name = "Site Settings", description = "Global Portfolio Configuration APIs")
public class SiteSettingController {

    private final SiteSettingRepository siteSettingRepository;

    @GetMapping
    @Operation(summary = "Get site configuration and preferences")
    public ResponseEntity<SiteSetting> getSettings() {
        SiteSetting setting = siteSettingRepository.findAll().stream().findFirst().orElseGet(() ->
                SiteSetting.builder()
                        .siteTitle("Shahil Ahamad | 3D Developer Portfolio")
                        .siteDescription("BCA Student at Integral University & Full-Stack Developer")
                        .enable3d(true)
                        .themeDefault("cream")
                        .maintenanceMode(false)
                        .contactEmailNotification(true)
                        .build()
        );
        return ResponseEntity.ok(setting);
    }

    @PutMapping
    @PreAuthorize("hasRole('ADMIN')")
    @SecurityRequirement(name = "BearerAuth")
    @Operation(summary = "Update site configuration (Admin Only)")
    public ResponseEntity<SiteSetting> updateSettings(@RequestBody SiteSetting settings) {
        SiteSetting existing = siteSettingRepository.findAll().stream().findFirst().orElse(null);
        if (existing != null) {
            settings.setId(existing.getId());
        }
        return ResponseEntity.ok(siteSettingRepository.save(settings));
    }
}
