package com.ashish.controllers;

import jakarta.servlet.http.HttpSession;

import java.util.Enumeration;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.context.request.RequestContextHolder;
import org.springframework.web.context.request.ServletRequestAttributes;

import com.ashish.models.GSession;
import com.ashish.services.GSessionServices;

@RestController
@RequestMapping("/api/v1/gSession")
public class GSessionControllers {
	@Autowired
	GSessionServices gSessionServices;
	
	@PostMapping("/add-gSession")
	public ResponseEntity<?> createSession(@RequestBody GSession gSession){
		try {
			
			GSession  saved = gSessionServices.saveSession(gSession);
			return ResponseEntity.ok(saved);
		}catch (RuntimeException e) {
			return ResponseEntity.badRequest().body(e.getMessage());  // send error if duplicate booking

		}
	}
	
	@GetMapping("get-gSession")
	public ResponseEntity<?> getAllGammimngSlots(){
		return gSessionServices.getAllGammimngSlots();
	}
	
	@GetMapping("/userBookings/{userId}")
	public ResponseEntity<?> getAllGammingSlotsById(@PathVariable String userId){
		System.out.print("userid Value"+userId);
		long userIdValue = Long.parseLong(userId) ;
		return gSessionServices.getAllGammingSlotsById(userIdValue);
	}
	

}
