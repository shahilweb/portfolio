package com.shahil.portfolio.service;

import com.shahil.portfolio.entity.Certificate;
import com.shahil.portfolio.repository.CertificateRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class CertificateService {

    private final CertificateRepository certificateRepository;

    @Transactional(readOnly = true)
    public List<Certificate> getAllCertificates() {
        return certificateRepository.findAllByOrderByCreatedAtDesc();
    }

    @Transactional
    public Certificate createCertificate(Certificate certificate) {
        return certificateRepository.save(certificate);
    }

    @Transactional
    public Certificate updateCertificate(Long id, Certificate updated) {
        Certificate cert = certificateRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Certificate not found: " + id));
        cert.setTitle(updated.getTitle());
        cert.setIssuer(updated.getIssuer());
        cert.setIssueDate(updated.getIssueDate());
        cert.setCredentialUrl(updated.getCredentialUrl());
        cert.setCredentialId(updated.getCredentialId());
        cert.setCategory(updated.getCategory());

        return certificateRepository.save(cert);
    }

    @Transactional
    public void deleteCertificate(Long id) {
        certificateRepository.deleteById(id);
    }
}
