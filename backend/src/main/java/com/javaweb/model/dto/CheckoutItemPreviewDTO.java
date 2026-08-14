package com.javaweb.model.dto;

import jakarta.validation.constraints.NotNull;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class CheckoutItemPreviewDTO {
	@NotNull(message = "Variant Id null")
	Long variantId;
	@NotNull(message = "Variant Id null")
	Integer quantity;
}
