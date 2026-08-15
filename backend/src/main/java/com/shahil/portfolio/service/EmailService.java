package com.shahil.portfolio.service;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
@Slf4j
public class EmailService {

    private final JavaMailSender mailSender;

    @Value("${spring.mail.username:mdshahilahmad884@gmail.com}")
    private String recipientEmail;

    @Async
    public void sendContactNotification(String senderName, String senderEmail, String subject, String messageText) {
        try {
            SimpleMailMessage message = new SimpleMailMessage();
            message.setFrom(recipientEmail);
            message.setTo(recipientEmail);
            message.setSubject("New Portfolio Message from: " + senderName + (subject != null ? " - " + subject : ""));
            message.setText(
                    "You received a new inquiry on your 3D Developer Portfolio:\n\n" +
                    "Name: " + senderName + "\n" +
                    "Email: " + senderEmail + "\n" +
                    "Subject: " + (subject != null ? subject : "N/A") + "\n\n" +
                    "Message:\n" + messageText + "\n\n" +
                    "---\nSent automatically from Shahil Ahamad Portfolio System"
            );

            mailSender.send(message);
            log.info("Email notification successfully sent for contact message from {}", senderEmail);
        } catch (Exception e) {
            log.warn("Could not dispatch SMTP email (SMTP host may not be configured): {}", e.getMessage());
        }
    }
}
