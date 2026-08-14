package com.javaweb.model.dto;

import java.util.List;

import com.javaweb.model.enums.OrderSource;

import lombok.Getter;
import lombok.Setter;
@Getter
@Setter
public class CheckoutPreviewDTO {
	OrderSource source;
	List<CheckoutItemPreviewDTO> listCheckout;
}
