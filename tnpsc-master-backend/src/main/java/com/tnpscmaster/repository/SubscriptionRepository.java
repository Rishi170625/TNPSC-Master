package com.tnpscmaster.repository;

import com.tnpscmaster.entity.ESubscriptionStatus;
import com.tnpscmaster.entity.Subscription;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface SubscriptionRepository extends JpaRepository<Subscription, Long> {

    List<Subscription> findByUserId(Long userId);

    List<Subscription> findByUserIdAndStatus(Long userId, ESubscriptionStatus status);
}
