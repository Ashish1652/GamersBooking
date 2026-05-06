package com.ashish.services;

import java.net.http.HttpResponse;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpSession;
import org.springframework.web.context.request.RequestContextHolder;
import org.springframework.web.context.request.ServletRequestAttributes;

import java.util.Enumeration;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import com.ashish.models.Users;
import com.ashish.myResponseWrapper.MyResponseWrapper;
import com.ashish.repositories.UserRepository;

@Service
public class UserServices {
	@Autowired
	UserRepository userRepository;
	
	@Autowired
	MyResponseWrapper responseWrapper;
	
	public ResponseEntity<?> register(Users users){
		Optional<Users> existingUser = userRepository.findByEmail(users.getEmail());
		
		if(existingUser.isPresent()) {
			responseWrapper.setMessage("Email " + users.getEmail() + " already exists.");
			responseWrapper.setData(true);
			return new ResponseEntity<>(responseWrapper, HttpStatus.CONFLICT);
		}else {
			Users saveUser = userRepository.save(users);
			responseWrapper.setMessage("Regiistratio Successfull");
			responseWrapper.setData(saveUser);
			return new ResponseEntity<>(responseWrapper,  HttpStatus.CREATED);
		}
		
		
	}
	
	
//	public ResponseEntity<?> login(String email,  String password, Long id, HttpSession session){
//		
//		Optional<Users>  user = userRepository.findByEmailAndPassword(email, password);
//		if(user.isPresent()) {
//			
//			session.setAttribute("id", id);
//			responseWrapper.setMessage("Login Successfully!");
//			responseWrapper.setData(user.get());
//			return new ResponseEntity<>(responseWrapper, HttpStatus.OK);
//			
//		}else {
//			responseWrapper.setMessage("Username or password is incorrect");
//			responseWrapper.setData(null);
//			return new ResponseEntity<>(responseWrapper, HttpStatus.NOT_FOUND);
//			
//		}
// 		
//	}


	public ResponseEntity<?> login(String email, String password) {
		Optional<Users>  user = userRepository.findByEmailAndPassword(email, password);
		if(user.isPresent()) {
			responseWrapper.setMessage("Login Successfully!");
			responseWrapper.setData(user.get());
			return new ResponseEntity<>(responseWrapper, HttpStatus.OK);
			
		}else {
			responseWrapper.setMessage("Username or password is incorrect");
			responseWrapper.setData(null);
			return new ResponseEntity<>(responseWrapper, HttpStatus.NOT_FOUND);
			
		}
	}
	
	private HttpSession getCurrentSession() {
        ServletRequestAttributes attr = (ServletRequestAttributes) RequestContextHolder.currentRequestAttributes();
        return attr.getRequest().getSession(true); // true = create if not exist
    }

	

}
