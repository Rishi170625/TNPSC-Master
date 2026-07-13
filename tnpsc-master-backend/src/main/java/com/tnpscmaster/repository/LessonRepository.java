package com.tnpscmaster.repository;

import com.tnpscmaster.entity.Lesson;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface LessonRepository extends JpaRepository<Lesson, Long> {

    List<Lesson> findByChapterIdOrderByDisplayOrderAsc(Long chapterId);
}
