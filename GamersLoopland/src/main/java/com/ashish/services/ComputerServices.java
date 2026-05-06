package com.ashish.services;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import com.ashish.models.Computer;
import com.ashish.myResponseWrapper.MyResponseWrapper;
import com.ashish.repositories.CompterRepository;

@Service
public class ComputerServices {
	
	@Autowired
	CompterRepository computerRepository;
	
	@Autowired
	MyResponseWrapper responseWrapper;
	
	public ResponseEntity<?> addSystem(Computer computer){
		Optional<Computer> existingComputer =computerRepository.findByName(computer.getName());
		if(existingComputer.isPresent()) {
			responseWrapper.setMessage("Sytem " + computer.getName() + " is already exists !");
			responseWrapper.setData(null);
			return new ResponseEntity<>(responseWrapper, HttpStatus.CONFLICT);
			
		}else {
			Computer savedComputer = computerRepository.save(computer);
			responseWrapper.setMessage("Sytem " + computer.getName() + " is added successfully !");
			responseWrapper.setData(savedComputer);
			return new ResponseEntity<>(responseWrapper, HttpStatus.CREATED);
			
		}
		
	}
	
	
	public ResponseEntity<?> getAllSystems(){
		List<Computer> computer =computerRepository.findAll();
		responseWrapper.setMessage("Following Systems Found !");
		responseWrapper.setData(computer);
		return new ResponseEntity<>(responseWrapper, HttpStatus.FOUND);
		
	}
	
	public ResponseEntity<?> deleteById(long computerId){
		computerRepository.deleteById(computerId);
		responseWrapper.setMessage("Following Systems Deleted !");
		
		return  ResponseEntity.ok().build();

			
		
	}
	




}
