package com.javaweb.model.response;

import java.util.List;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class CheckoutPreviewResponse {
	private String userName;
	private String addRess;
	private String numberPhone;
	private List<ProductVariantResponse> listVariant;
	private Long totalPrice;
	private String source;
}
