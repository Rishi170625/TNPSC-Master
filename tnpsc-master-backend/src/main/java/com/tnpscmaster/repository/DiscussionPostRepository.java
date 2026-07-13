package com.tnpscmaster.repository;

import com.tnpscmaster.entity.DiscussionPost;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface DiscussionPostRepository extends JpaRepository<DiscussionPost, Long> {

    List<DiscussionPost> findBySubjectIdOrderByCreatedAtDesc(Long subjectId);
}
