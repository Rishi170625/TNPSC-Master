package com.tnpscmaster.repository;

import com.tnpscmaster.entity.Chapter;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ChapterRepository extends JpaRepository<Chapter, Long> {

    List<Chapter> findBySubjectIdOrderByDisplayOrderAsc(Long subjectId);
}
