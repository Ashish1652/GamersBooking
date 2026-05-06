package com.ashish.controllers;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import jakarta.servlet.http.HttpSession;
import jakarta.servlet.http.HttpServletRequest;

import com.ashish.models.Users;
import com.ashish.services.UserServices;

import jakarta.validation.Valid;
import jakarta.validation.constraints.Positive;

@RestController
@RequestMapping("/api/v1/users")
public class UserControllers {
	
	@Autowired
	UserServices userServices;
	
	@PostMapping("/register")
	public ResponseEntity<?> register(@RequestBody @Valid Users users){
		return userServices.register(users);
				 
	}
	
	
	@PostMapping("/login")
	public ResponseEntity<?> login(@RequestBody Users users){
		
		return userServices.login(users.getEmail(), users.getPassword());
				
	}
	

	
	
	

}
