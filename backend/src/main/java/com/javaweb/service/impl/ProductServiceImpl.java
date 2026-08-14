package com.javaweb.service.impl;


import java.util.ArrayList;
import java.util.HashSet;
import java.util.List;
import java.util.Map;

import org.modelmapper.ModelMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.javaweb.converter.ProductConverter;
import com.javaweb.model.builder.ProductBuilder;
import com.javaweb.model.entity.ProductEntity;
import com.javaweb.model.response.BrandResponse;
import com.javaweb.model.response.FormResponse;
import com.javaweb.model.response.ProductResponse;
import com.javaweb.repository.ProductRepository;
import com.javaweb.repository.specification.ProductSpecs;
import com.javaweb.service.ProductService;


@Service
public class ProductServiceImpl implements ProductService{

	@Autowired
	private ProductConverter productConverter;
	@Autowired
	private ProductRepository productRepository;
	@Autowired
	private ModelMapper modelMapper;
	
	@Override
	@Transactional
	public FormResponse search(Map<String, Object> params , List<Integer> brands) throws Exception{
		// TODO Auto-generated method stub
		ProductBuilder productBuilder = productConverter.toProductBuilder(params,brands);
		List<ProductEntity> listProductEntity = productRepository.findAll(ProductSpecs.withFilter(productBuilder));
		List<ProductResponse> listProduct = productConverter.toProductResponse(listProductEntity);	
//		List<ProductEntity> listProductEntity1 = productRepository.findAll(ProductSpecs.withFilter(productBuilder));
		List<BrandResponse> listBrandResponse = new ArrayList<>();
		HashSet<Integer> set = new HashSet<>();
		if(!listProductEntity.isEmpty()) {
			for(ProductEntity it : listProductEntity) {
				if(it.getBrand() != null) {
					BrandResponse item = modelMapper.map(it.getBrand(), BrandResponse.class);
					if(brands != null) {
						item.setChecked("Checked");
					}
					if(!set.contains(item.getId())) {
						set.add(item.getId());
						listBrandResponse.add(item);
					}
				}
			}
		}
		
  
		FormResponse result = new FormResponse();
		result.setListProduct(listProduct);
		result.setListBrands(listBrandResponse);
		return result;
	}

	@Override
	public ProductResponse detailProduct(Long id) {
		// TODO Auto-generated method stub
		ProductEntity product = productRepository.findById(id).get();
		ProductResponse result = productConverter.toProductResponseDetail(product);
		return result;
	}

	
	@Override
	public List<ProductResponse> test() {
		// TODO Auto-generated method stub
//		Pageable page = PageRequest.of(1, 5);
//		Slice<ProductEntity> cnt = productRepository.findByIsDelete(false, page);
		List<ProductEntity> cnt = productRepository.findTop5ByIsDelete(false);
//		List<ProductEntity> ct = cnt.getContent();
		List<ProductResponse> out = productConverter.toProductResponse(cnt);
		return(out);
	}


}
