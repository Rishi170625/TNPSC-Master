package com.tnpscmaster.entity;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;

// Covers "Video Lessons" from the Courses module and "Recorded/Live Classes"
// from the Video Learning module - kept as one entity rather than a
// duplicate "Video" table, with isLive/playlistName distinguishing the two.
@Entity
@Table(name = "lessons")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Lesson {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "chapter_id", nullable = false)
    private Chapter chapter;

    @Column(nullable = false, length = 200)
    private String title;

    @Column(nullable = false)
    private String videoUrl;

    private Integer durationSeconds;

    @Builder.Default
    private boolean live = false;

    private String playlistName;

    @Builder.Default
    private Integer displayOrder = 0;

    @Column(nullable = false, updatable = false)
    private LocalDateTime createdAt;

    @PrePersist
    protected void onCreate() {
        this.createdAt = LocalDateTime.now();
    }
}
