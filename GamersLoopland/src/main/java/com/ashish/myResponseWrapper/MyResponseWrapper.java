package com.ashish.myResponseWrapper;

import org.springframework.stereotype.Component;

import lombok.Data;

@Component
@Data
public class MyResponseWrapper {
	
	private String Message;
	private Object Data;

}
