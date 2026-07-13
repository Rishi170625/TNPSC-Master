package com.tnpscmaster.repository;

import com.tnpscmaster.entity.CurrentAffair;
import com.tnpscmaster.entity.ECurrentAffairCategory;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDate;
import java.util.List;

public interface CurrentAffairRepository extends JpaRepository<CurrentAffair, Long> {

    List<CurrentAffair> findByPublishedDate(LocalDate publishedDate);

    List<CurrentAffair> findByCategory(ECurrentAffairCategory category);
}
