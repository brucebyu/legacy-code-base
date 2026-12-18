package com.yuveganjmix.app.utils;

import javax.annotation.Nullable;

import org.springframework.util.StringUtils;

public enum MarketPlaceEnum {

	Amazon_CA("amazon.ca", "Amazon CA"),
	Amazon_US("amazon.com", "Amazon US"),
	Amazon_UK("amazon.com.uk", "Amazon UK"),
	Amazon_Au("amazon.com.au", "Amazon Australia"),

	Etsy_US("etsy.com", "Etsy US"),
	Etsy_CA("etsy.com/ca/", "Etsy CA"),

	Ebay_Us("ebay.com", "eBay US"),
	Ebay_CA("ebay.ca", "eBay CA"),

	Walmart_US("walmart.com", "Walmart US"),
	Walmar_CA("walmart.ca", "Walmart CA")

	;

	private String id;
	private String value;

	MarketPlaceEnum(String id, String value) {

		this.id = id;
		this.value=value;
	}

	public String getId() {
		return id;
	}
	public String getValue() {return value; }

	@Nullable
	public static MarketPlaceEnum fromId(String id) {
		for (MarketPlaceEnum at : MarketPlaceEnum.values()) {
			if (at.getId().equals(id)) {
				return at;
			}
		}
		return null;
	}

	public static String matchById(String inStr){
		if(!StringUtils.hasText(inStr))
			return "";

		//handle same domain name with different countries
		if(inStr.contains(Etsy_US.getId()+"/ca/") ){
			return  Ebay_CA.getValue();
		}

		for(MarketPlaceEnum at : MarketPlaceEnum.values()){
			if(inStr.contains(at.getId())){
				return at.getValue();
			}

		}

		return "Market Place";
	}
}