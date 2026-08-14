package com.javaweb.model.dto;

import java.util.List;
import com.javaweb.model.enums.OrderSource;
import com.javaweb.model.enums.PaymentMethod;

import lombok.Getter;
import lombok.Setter;

@Setter
@Getter
public class BuyDTO {
	private List<BuyVariantDTO> variants;
	private OrderSource source;
	private PaymentMethod paymentMethod;
}
