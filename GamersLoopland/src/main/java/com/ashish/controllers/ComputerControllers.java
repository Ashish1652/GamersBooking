package com.ashish.controllers;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.ashish.models.Computer;
import com.ashish.services.ComputerServices;

@RestController
@RequestMapping("/api/v1/admin")
public class ComputerControllers {
	
	@Autowired
	ComputerServices computerServices;
	
	@PostMapping("/add-system")
	public ResponseEntity<?> addSystem(@RequestBody Computer computer){
		return computerServices.addSystem(computer);
	}
	
	@GetMapping("/get-systems")
	public ResponseEntity<?> getAllSystems(){
		return computerServices.getAllSystems();
		
	}
	
	@DeleteMapping("/{computerId}")
	public ResponseEntity<?> deleteById(@PathVariable long computerId){
		return computerServices.deleteById(computerId);
	}




}
