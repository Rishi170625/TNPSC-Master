package com.tnpscmaster.controller;

import com.tnpscmaster.security.UserPrincipal;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
@RequestMapping("/api")
public class TestController {

    // Public endpoint - no token needed
    @GetMapping("/public/ping")
    public Map<String, String> ping() {
        return Map.of("status", "ok");
    }

    // Any authenticated user (student, faculty, admin)
    @GetMapping("/me")
    public Map<String, Object> me(@AuthenticationPrincipal UserPrincipal principal) {
        return Map.of(
                "id", principal.getId(),
                "email", principal.getUsername(),
                "role", principal.getUser().getRole().name()
        );
    }

    // Admin only - protected by SecurityConfig's "/api/admin/**" rule
    @GetMapping("/admin/ping")
    public Map<String, String> adminPing() {
        return Map.of("status", "admin ok");
    }
}
