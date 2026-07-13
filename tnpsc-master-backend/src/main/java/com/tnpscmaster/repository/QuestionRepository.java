package com.tnpscmaster.repository;

import com.tnpscmaster.entity.EDifficulty;
import com.tnpscmaster.entity.Question;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface QuestionRepository extends JpaRepository<Question, Long> {

    List<Question> findByChapterId(Long chapterId);

    List<Question> findByChapterIdAndDifficulty(Long chapterId, EDifficulty difficulty);

    List<Question> findByExamYear(Integer examYear);
}
