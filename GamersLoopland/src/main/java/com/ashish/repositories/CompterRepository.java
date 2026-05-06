package com.ashish.repositories;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.ashish.models.Computer;

@Repository 
public interface CompterRepository extends JpaRepository<Computer, Long> {
	Optional<Computer> findByName(String computerName);
	
}
