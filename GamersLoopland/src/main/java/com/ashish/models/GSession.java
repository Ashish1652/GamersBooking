package com.ashish.models;

import java.time.LocalDate;

import com.fasterxml.jackson.annotation.JsonIgnore;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Data
@Table(
    uniqueConstraints = {
        @UniqueConstraint(columnNames = {"computer_id", "timeSlots"}) // prevents duplicate booking
    }
)
public class GSession {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(name = "date", nullable = false)
    private LocalDate date = LocalDate.now();  //  auto-assign today    
    
    
    @Column(name = "timeSLot", nullable = false)
    private String timeSlots;

    // Many sessions belong to one user
    @ManyToOne
    @JoinColumn(name = "user_id", nullable = false)
    private Users user;

    // Many sessions belong to one computer
    @ManyToOne
    @JoinColumn(name = "computer_id", nullable = false)
    private Computer computer;
}
