package com.yuveganjmix.app.dto;

import java.lang.reflect.Field;
import java.util.LinkedHashMap;
import java.util.LinkedList;
import java.util.List;
import java.util.Map;
import java.util.Set;

import com.yuveganjmix.app.utils.AppObject;
import com.yuveganjmix.app.utils.CityVeganBizCatEnum;
import com.yuveganjmix.entity.Company;

public class CityVeganProdAndServiceVO {
	private Map<String, Set<AppObject>> animals;
	private Map<String, Set<AppObject>> veganism;

	private Map<String, Set<AppObject>> environment;

	private Map<String, Set<AppObject>> health;
	private Map<String, Set<AppObject>> farms;
	private Map<String, Set<AppObject>> eats;
	private Map<String, Set<AppObject>> shops;
	private Map<String, Set<AppObject>> hotels;
	private List<CompanyBrandsDto>events;
	private Map<String, Set<AppObject>>products;
	private Map<String, Set<AppObject>> services;

	public CityVeganProdAndServiceVO() {
		animals = new LinkedHashMap<>();
		veganism = new LinkedHashMap<>();
		environment = new LinkedHashMap<>();
		shops = new LinkedHashMap<>();
		events = new LinkedList<>();
		products = new LinkedHashMap<>();
		services = new LinkedHashMap<>();
		eats = new LinkedHashMap<>();
		health = new LinkedHashMap<>();
		hotels = new LinkedHashMap<>();
		farms = new LinkedHashMap<>();
	}

	public Map<String, Set<AppObject>> getAnimals() {
		return animals;
	}

	public Map<String, Set<AppObject>> getVeganism() {
		return veganism;
	}

	public Map<String, Set<AppObject>> getShops() {
		return shops;
	}

	public List<CompanyBrandsDto> getEvents() {
		return events;
	}

	public Map<String, Set<AppObject>> getProducts() {
		return products;
	}

	public Map<String, Set<AppObject>> getServices() {
		return services;
	}

	public Map<String, Set<AppObject>> getHealth() {
		return health;
	}

	public Map<String, Set<AppObject>> getEats() {
		return eats;
	}

	public Map<String, Set<AppObject>> getHotels() {
		return hotels;
	}

	public Map<String, Set<AppObject>> getFarms() {
		return farms;
	}

	public Map<String, Set<AppObject>> getEnvironment() {
		return environment;
	}

	public List<CityVeganBizCatEnum> getCitySubTitleEnum( ) throws IllegalAccessException {
		List<CityVeganBizCatEnum> result = new LinkedList<>();
		Field[] fields = CityVeganProdAndServiceVO.class.getDeclaredFields();

		for(Field field:fields){
			Object o = field.get(this);
			if(o instanceof Map){
				if(((Map<?, ?>) o).size()>0){
					result.add(CityVeganBizCatEnum.fromId(field.getName()));
				}
			}
			if(o instanceof List){
				if(((List<?>) o).size() > 0){
					result.add(CityVeganBizCatEnum.fromId(field.getName()));
				}
			}

		}
		return result;
	}
}
