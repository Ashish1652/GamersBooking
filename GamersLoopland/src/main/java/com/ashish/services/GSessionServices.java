package com.ashish.services;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import com.ashish.models.Computer;
import com.ashish.models.GSession;
import com.ashish.models.Users;
import com.ashish.myResponseWrapper.MyResponseWrapper;
import com.ashish.repositories.CompterRepository;
import com.ashish.repositories.GSessionRepositories;
import com.ashish.repositories.UserRepository;

@Service
public class GSessionServices {
	
	@Autowired
	GSessionRepositories gSessionRepositories;
	
	@Autowired
    private UserRepository userRepo;

    @Autowired
    private CompterRepository computerRepo;
	
	
	@Autowired
	MyResponseWrapper responseWrapper;
	
	public GSession saveSession(GSession gSession){
		try {
			// Fetch user by name
	        String username = gSession.getUser().getName();
	        Users user = userRepo.findByName(username)
	                .orElseThrow(() -> new RuntimeException("User not found: " + username));

	        // Fetch computer by name
	        String computerName = gSession.getComputer().getName();
	        Computer computer = computerRepo.findByName(computerName)
	                .orElseThrow(() -> new RuntimeException("Computer not found: " + computerName));
	        
	        boolean exists = gSessionRepositories.findByComputerIdAndDateAndTimeSlots(computer.getId(), gSession.getDate(),gSession.getTimeSlots()).
	        		isPresent();
	        if (exists) 
	        {
	        	throw new RuntimeException("This PC is already booked for" + gSession.getDate() + " att " + gSession.getTimeSlots() );
	        }
					
			gSession.setUser(user);
			gSession.setComputer(computer);
			return gSessionRepositories.save(gSession);
			
		}catch (DataIntegrityViolationException ex) {
			throw new RuntimeException("This computer is already booked for the selected time slot.");
		}
	}
	
	
	
	
	public ResponseEntity<?> getAllGammimngSlots(){
		List<GSession>  gammingSessions = gSessionRepositories.findAll();
		responseWrapper.setMessage("Following Sessions Sound !");
		responseWrapper.setData(gammingSessions);
		return new ResponseEntity<>(responseWrapper, HttpStatus.FOUND);
				 
	}

	public ResponseEntity<?> getAllGammingSlotsById(long userId){
		List<GSession> gammingSlots = gSessionRepositories.findTimeSlotsByUsersId(userId);
		responseWrapper.setMessage("Following slots found for use id : " + userId);
		responseWrapper.setData(gammingSlots);
		return new ResponseEntity<>(responseWrapper, HttpStatus.FOUND);
				
		
	}
	
	

}
