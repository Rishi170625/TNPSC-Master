package com.tnpscmaster.repository;

import com.tnpscmaster.entity.Course;
import com.tnpscmaster.entity.ETargetGroup;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface CourseRepository extends JpaRepository<Course, Long> {

    List<Course> findByPublishedTrue();

    List<Course> findByTargetGroup(ETargetGroup targetGroup);
}
