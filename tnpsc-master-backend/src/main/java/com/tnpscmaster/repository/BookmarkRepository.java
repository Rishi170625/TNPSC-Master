package com.tnpscmaster.repository;

import com.tnpscmaster.entity.Bookmark;
import com.tnpscmaster.entity.EBookmarkItemType;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface BookmarkRepository extends JpaRepository<Bookmark, Long> {

    List<Bookmark> findByUserId(Long userId);

    Optional<Bookmark> findByUserIdAndItemTypeAndItemId(Long userId, EBookmarkItemType itemType, Long itemId);
}
