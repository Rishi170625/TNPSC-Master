package com.tnpscmaster.repository;

import com.tnpscmaster.entity.MockTestAttempt;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface MockTestAttemptRepository extends JpaRepository<MockTestAttempt, Long> {

    List<MockTestAttempt> findByUserId(Long userId);

    List<MockTestAttempt> findByMockTestId(Long mockTestId);
}
