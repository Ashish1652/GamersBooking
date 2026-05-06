package com.ashish.models;

import java.util.List;

import com.fasterxml.jackson.annotation.JsonIgnore;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.OneToMany;
import jakarta.validation.constraints.Size;
import lombok.Data;

@Entity
@Data
public class Computer {
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Long id;
	
	@Size(min = 1,  max  =  20 )
	@Column(nullable = false, unique = true)
	private String name;
	
	private String status;
	
	 // One computer can have multiple sessions
    @OneToMany(mappedBy = "computer", cascade = CascadeType.ALL, orphanRemoval = true)
    @JsonIgnore
    private List<GSession> sessions;
    
    

}
