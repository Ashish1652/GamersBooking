package com.ashish.repositories;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import com.ashish.models.GSession;

@Repository
public interface GSessionRepositories extends JpaRepository<GSession, Long> {
	Optional<GSession> findByComputerIdAndDateAndTimeSlots(Long computerId, LocalDate date,  String timeSlots);
	
	@Query("SELECT  g FROM GSession g WHERE g.user.id = :userId")
	List<GSession> findTimeSlotsByUsersId(@Param("userId") Long userId);	

}
