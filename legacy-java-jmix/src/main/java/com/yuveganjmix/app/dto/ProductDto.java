package com.yuveganjmix.app.dto;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

import com.yuveganjmix.entity.Brand;
import com.yuveganjmix.entity.Country;
import com.yuveganjmix.entity.Product;
import com.yuveganjmix.entity.ProdCatGroupType;
import com.yuveganjmix.entity.ProductFeature;
import com.yuveganjmix.entity.ProductHasProductFeature;
import com.yuveganjmix.entity.ProductType;

public class ProductDto extends AbstractDto{
	public final Long id;
	public final String productName;
	public final String brandName;
	public final Boolean ifBrandVegan;

	public final Integer sortOrder;
	public final List<ProductHasProductFeature> productFeatures;
	public final ProdCatGroupType prodCatGroupType;

	private Country prodCountry;

	private String brandUrl;
	private String vegan;

	private String organic;

	private String nonGmo;

	private String glutenFree;

	private String fairTrade;

	private String recyclablePack;

	private String crueltyFree;

	private Map<String, ProductFeature> featureMap;



	public ProductDto(Product product){
		this.id = product.getId();
		this.productName = product.getProductName();
		this.brandName = product.getBelongedBrand().getBrandName();
		this.ifBrandVegan=product.getBelongedBrand().getIfVeganBrand();

		this.sortOrder = product.getSortOrder();

		//need get the features from belonged brand without duplication
		this.productFeatures = product.getProductFeatures();

		this.prodCatGroupType = product.getProdCatGroupType();

		this.featureMap = new HashMap<>();
	}

	public Country getProdCountry() {
		return prodCountry;
	}

	public void setProdCountry(Country prodCountry) {
		this.prodCountry = prodCountry;
	}

	public String getVegan() {
		return vegan;
	}

	public void setVegan(String vegan) {
		this.vegan = vegan;
	}

	public String getOrganic() {
		return organic;
	}

	public void setOrganic(String organic) {
		this.organic = organic;
	}

	public String getGlutenFree() {
		return glutenFree;
	}

	public void setGlutenFree(String glutenFree) {
		this.glutenFree = glutenFree;
	}

	public String getFairTrade() {
		return fairTrade;
	}

	public void setFairTrade(String fairtrade) {
		this.fairTrade = fairtrade;
	}

	public String getRecyclablePack() {
		return recyclablePack;
	}

	public void setRecyclablePack(String recyclablePack) {
		this.recyclablePack = recyclablePack;
	}

	public Map<String, ProductFeature> getFeatureMap() {
		return featureMap;
	}

	public void setFeatureMap(Map<String, ProductFeature> featureMap) {
		this.featureMap = featureMap;
	}

	public String getNonGmo() {
		return nonGmo;
	}

	public void setNonGmo(String nonGmo) {
		this.nonGmo = nonGmo;
	}

	public String getBrandUrl() {
		return brandUrl;
	}

	public void setBrandUrl(String brandUrl) {
		this.brandUrl = brandUrl;
	}

	public String getCrueltyFree() {
		return crueltyFree;
	}

	public void setCrueltyFree(String crueltyFree) {
		this.crueltyFree = crueltyFree;
	}
}
