package com.tnpscmaster.repository;

import com.tnpscmaster.entity.Note;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface NoteRepository extends JpaRepository<Note, Long> {

    List<Note> findByChapterId(Long chapterId);
}
