package com.yuveganjmix.app.dto;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.Comparator;
import java.util.LinkedHashMap;
import java.util.LinkedList;
import java.util.List;
import java.util.Map;

import org.slf4j.Logger;
import org.springframework.util.StringUtils;

import com.yuveganjmix.app.utils.AppObject;
import com.yuveganjmix.app.utils.MarketPlaceEnum;
import com.yuveganjmix.entity.BrandProductFeature;
import com.yuveganjmix.entity.CompanyProductFeature;
import com.yuveganjmix.entity.Country;
import com.yuveganjmix.entity.ProdCatGroupType;
import com.yuveganjmix.entity.Product;
import com.yuveganjmix.entity.ProductFeature;
import com.yuveganjmix.entity.ProductHasProductFeature;

public class ProductDto2 extends AbstractDto{
	private static final Logger log = org.slf4j.LoggerFactory.getLogger(ProductDto2.class);
	private String catName;
	private String catUrl;
	private String typeName;
	private String typeUrl;

	private Country prodCountry;

	private String brandName;

	public String companyName;

	private String brandUrl;
	public final Boolean ifBrandVegan;

	public final String productName;
	public final String productFormat;
	public final String openFoodFactsUrl;
	public final String abillionReviewUrl;
	public final String directSellUrl;
	public final String directSellRegion;
	public final String directSellUrl2;
	public final String amazonUsUrl;
	public final String amazonCaUrl;
	public final String amazonUkUrl;
	public final String amazonAuUrl;
	public final boolean hasAmazonStore;

	private String directDescUrl;

	private Map<String, String>featureUrlMap;

	private List<AppObject> featureAreaList;

	private Map<String, String>storeSellUrlMap;

	public ProductDto2(Product product) {
		this.setBrandName(product.getBelongedBrand().getBrandName());
		this.ifBrandVegan=product.getBelongedBrand().getIfVeganBrand();

		this.companyName = product.getBelongedBrand().getBelongedCompany().getCompanyName();

		this.productName=product.getProductName();
		this.openFoodFactsUrl=product.getOpenFoodFactsUrl();
		this.abillionReviewUrl=product.getAbillionReviewUrl();
		this.directSellUrl=product.getDirectSellUrl();
		this.directSellUrl2=product.getDirectSellUrl2();
		this.directSellRegion=product.getBelongedBrand().getDirectSellToRegions();

		this.amazonUsUrl=product.getAmazonUrl();
		this.amazonCaUrl=product.getAmazonCaUrl();
		this.amazonUkUrl=product.getAmazonUkUrl();
		this.amazonAuUrl=product.getAmazonAusUrl();

		if(!StringUtils.isEmpty(this.amazonUsUrl) || !StringUtils.isEmpty(this.amazonCaUrl) || !StringUtils.isEmpty(this.amazonUkUrl)  || !StringUtils.isEmpty(this.amazonAuUrl) ){
			this.hasAmazonStore=true;
		}else {
		    this.hasAmazonStore=false;
		}

		this.featureUrlMap=new LinkedHashMap<>();

		this.storeSellUrlMap=new LinkedHashMap<>();

		ProdCatGroupType type = product.getProdCatGroupType();
		if(type!=null){
			productFormat=type.getName();
		}else {
		    productFormat="";
		}

		if(!StringUtils.hasText(product.getDirectDescUrl())){
			this.setDirectDescUrl(product.getDirectSellUrl());
		}else {
			this.setDirectDescUrl(product.getDirectDescUrl());
		}

		this.featureAreaList= new LinkedList<>();


		//Todo: if organic is in brand feature, certfied organic in product feature, then remove organic from featureSet
		//currently make sure there is no such case happening, ensure brand features and product features align with each other
		//same in PublicService.java same method

		List<ProductHasProductFeature> features = product.getProductFeatures();
		if(features.size()>0){
			for(ProductHasProductFeature feature: features){
				this.featureAreaList.add(new AppObject(
						feature.getProductFeature().getFeatureName(),
						(feature.getProductFeature().getRelatedInfoUrlProdFeature()==null
								|| feature.getProductFeature().getRelatedInfoUrlProdFeature().size()==0)
								? "":feature.getProductFeature().getRelatedInfoUrlProdFeature().iterator().next().getUrl(),
						feature.getNotes(),
						feature.getProductFeature().getSortOrder()
				));
			}
		}

		List<BrandProductFeature>  brandFeatures=  product.getBelongedBrand().getProductFeatures();
		if(brandFeatures.size()>0){
			for(BrandProductFeature feature: brandFeatures){
				this.featureAreaList.add(new AppObject(
						feature.getProductFeature().getFeatureName(),
						(feature.getProductFeature().getRelatedInfoUrlProdFeature()==null
								|| feature.getProductFeature().getRelatedInfoUrlProdFeature().size()==0)
								? "":feature.getProductFeature().getRelatedInfoUrlProdFeature().iterator().next().getUrl(),
						feature.getNotes(),
						feature.getProductFeature().getSortOrder()
				));
			}
		}

		List<CompanyProductFeature> companyFeatures = product.getBelongedBrand().getBelongedCompany().getProductFeatures();
		if(companyFeatures.size()>0){
			for(CompanyProductFeature feature: companyFeatures){
				if(feature.getProductFeature().getSortOrder() >9
						&& feature.getProductFeature().getSortOrder() < 30000){
					this.featureAreaList.add(new AppObject(
							feature.getProductFeature().getFeatureName(),
							(feature.getProductFeature().getRelatedInfoUrlProdFeature()==null
									|| feature.getProductFeature().getRelatedInfoUrlProdFeature().size()==0)
									? "":feature.getProductFeature().getRelatedInfoUrlProdFeature().iterator().next().getUrl(),
							feature.getNotes(),
							feature.getProductFeature().getSortOrder()
					));
				}
			}
		}

		this.featureAreaList.sort(Comparator.comparingInt(AppObject::getSortOrder));

	}


	public String getBrandUrl() {
		return brandUrl;
	}

	public void setBrandUrl(String brandUrl) {
		this.brandUrl = brandUrl;
	}

	public Map<String, String> getStoreSellUrlMap() {
		return storeSellUrlMap;
	}

	public void setStoreSellUrlMap(Map<String, String> storeSellUrlMap) {
		this.storeSellUrlMap = storeSellUrlMap;
	}

	public Map<String, String> getFeatureUrlMap() {
		return featureUrlMap;
	}

	public void setFeatureUrlMap(Map<String, String> featureUrlMap) {
		this.featureUrlMap = featureUrlMap;
	}

	public String getDirectDescUrl() {
		return directDescUrl;
	}

	public void setDirectDescUrl(String directDescUrl) {
		this.directDescUrl = directDescUrl;
	}

	public Country getProdCountry() {
		return prodCountry;
	}

	public void setProdCountry(Country prodCountry) {
		this.prodCountry = prodCountry;
	}

	public String getBrandName() {
		return brandName;
	}

	public void setBrandName(String brandName) {
		this.brandName = brandName;
	}
	public String getCatName() {
		return catName;
	}

	public void setCatName(String catName) {
		this.catName = catName;
	}

	public String getCatUrl() {
		return catUrl;
	}

	public void setCatUrl(String catUrl) {
		this.catUrl = catUrl;
	}

	public String getTypeName() {
		return typeName;
	}

	public void setTypeName(String typeName) {
		this.typeName = typeName;
	}

	public String getTypeUrl() {
		return typeUrl;
	}

	public void setTypeUrl(String typeUrl) {
		this.typeUrl = typeUrl;
	}

	public String getProductInfo(){
		String info=brandName + " "+ productName;

		if(!productFormat.isBlank()){
			info += "Product Format: "+ productFormat;
		}

		info += ". ";

		info += "Country of Origin: "+ prodCountry.getName()+". ";

		info += "Major features: "+ Arrays.toString(featureUrlMap.keySet().toArray());
		info = info.replace("[", "");
		info = info.replace("]", "");

		//log.debug("company desc is: "+ info);
		return info;
	}

	public List<AppObject> getFeatureAreaList() {
		return featureAreaList;
	}

	public void setFeatureAreaList(List<AppObject> featureAreaList) {
		this.featureAreaList = featureAreaList;
	}

	public String getMarketPlaceName(String url){
	if(!StringUtils.hasText(url)) {
		return "Market Place";
	}

	return MarketPlaceEnum.matchById(url);

	}
}
