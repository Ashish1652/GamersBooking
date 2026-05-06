package com.ashish.repositories;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.ashish.models.Computer;
import com.ashish.models.Users;
import java.util.List;


@Repository
public interface UserRepository extends JpaRepository<Users, Long> {
	
	Optional<Users> findByEmail(String email);
	Optional<Users> findByEmailAndPassword(String Email, String Password);
	Optional<Users> findByName(String username);

}
