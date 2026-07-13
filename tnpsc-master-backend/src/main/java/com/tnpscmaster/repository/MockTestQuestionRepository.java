package com.tnpscmaster.repository;

import com.tnpscmaster.entity.MockTestQuestion;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface MockTestQuestionRepository extends JpaRepository<MockTestQuestion, Long> {

    List<MockTestQuestion> findByMockTestIdOrderByDisplayOrderAsc(Long mockTestId);
}
