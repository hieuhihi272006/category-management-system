package com.javaweb.service;

import java.util.Map;


import com.javaweb.model.dto.BuyDTO;

public interface PaymentService {
	Map<String,Object> buyProducts(BuyDTO buyDTO);
}
