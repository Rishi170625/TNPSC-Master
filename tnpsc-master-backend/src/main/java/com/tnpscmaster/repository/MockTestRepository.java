package com.tnpscmaster.repository;

import com.tnpscmaster.entity.EMockTestType;
import com.tnpscmaster.entity.MockTest;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface MockTestRepository extends JpaRepository<MockTest, Long> {

    List<MockTest> findByPublishedTrue();

    List<MockTest> findByType(EMockTestType type);
}
