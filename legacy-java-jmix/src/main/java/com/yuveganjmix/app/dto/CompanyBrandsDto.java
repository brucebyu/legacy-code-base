package com.yuveganjmix.app.dto;

import java.util.Arrays;
import java.util.Collection;
import java.util.Comparator;
import java.util.LinkedHashMap;
import java.util.LinkedList;
import java.util.List;
import java.util.Map;

import javax.persistence.Column;

import org.slf4j.Logger;
import org.springframework.util.StringUtils;

import com.yuveganjmix.app.utils.AppConstEnum;
import com.yuveganjmix.app.utils.AppObject;
import com.yuveganjmix.entity.City;
import com.yuveganjmix.entity.CompanyProductFeature;
import com.yuveganjmix.entity.CompanyProductType;
import com.yuveganjmix.entity.EnityType;
import com.yuveganjmix.entity.ProductFeature;
import com.yuveganjmix.entity.State;
import com.yuveganjmix.entity.Company;
import com.yuveganjmix.app.utils.AppUtils;
import com.yuveganjmix.entity.Store;
import com.yuveganjmix.entity.StoreFormat;
import com.yuveganjmix.entity.StoreProductFeature;
import com.yuveganjmix.entity.StoreProductType;

public class CompanyBrandsDto extends AbstractDto{
	private static final Logger log = org.slf4j.LoggerFactory.getLogger(CompanyBrandsDto.class);

	public final String companyName;

	public final String desc;

	public final String previousNames;
	public final String jobListUrl;


	public final Boolean ifEvent;
	public final String publicStockInfo;
	public final String saleToRegions;
	public final String contactPersonTwitter;
	public final String extra1;

	public final String country;
	public final String state;
	public final String city;

	public final String countryUrl;
	public final String stateUrl;
	public final String cityUrl;

	public final String startYear;
	public final Boolean ifVeganCompany;
	public final Boolean ifWomanOwned;
	public final String boughtByYear;
	public final String boughtByCompany;
	public final String boughtByCompanyUrl;
	public final String parentCompany;
	private String parentCompanyUrl;

	public final String belongedOrgCat;

	public final String companySocial1;
	public final String companySocial2;
	public final String companySocial3;
	public final String companyReviewUrl1;
	public final String companyReviewUrl2;

	//private List<String> highlights;
	//private Map<String, String>featureUrlMap;

	private List<AppObject>featureAreaList;
	private List<AppObject>serviceAreaList;

	private Map<String, Map<String, String>> brands;

	private Boolean ifStore = false;

	private String storeFormat;

	private String closedYear;

	private String veganYear;

    private String veganEndYear;

	private String status;


	public CompanyBrandsDto(Store store){

		this.desc = store.getStoreDesc();
		this.ifEvent = store.getBelongedOrgCat().getEntityType() == EnityType.EVENT;
		this.saleToRegions=store.getSaleToRegions();
		this.contactPersonTwitter=store.getContactPersonTwitter();
		this.extra1 = store.getExtraField1();

		this.jobListUrl= store.getCompanyJobUrl();

		this.ifStore = true;

		this.storeFormat= StoreFormat.getFormatName(store.getStoreFormat());

		this.publicStockInfo=store.getPublicStockInfo();

		this.country=store.getLocationCountry().getName();
		this.countryUrl=store.getLocationCountry().getNameUrl();

		if(store.getLocationState() !=null){
			this.state=store.getLocationState().getName();
			this.stateUrl=store.getLocationState().getNameUrl();
		}else {
			this.state="";
			this.stateUrl="";
		}

		if(store.getLocationCity() !=null){
			this.city=store.getLocationCity().getName();
			this.cityUrl=store.getLocationCity().getNameUrl();
		}else {
			this.city="";
			this.cityUrl = "";
		}

		this.setUrl(store.getStoreUrl());

		if(store.getStartYear()== null || store.getStartYear().isEmpty()){
			this.startYear="";
		}else {
			this.startYear=store.getStartYear();
		}


		this.ifVeganCompany= store.getIfVeganStore();

		if(this.ifVeganCompany){
			this.companyName = store.getStoreFullName()+ " "+"Ⓥ";
		}else {
			this.companyName = store.getStoreFullName();
		}

		this.previousNames = store.getPreviousNames();

		this.setPageUrl(AppUtils.convertNameToPath(store.getStoreName()));


		this.ifWomanOwned=store.getIfWomanOwned();

		this.boughtByYear=store.getBoughYear();
		if(store.getBoughtByCompany()!= null){
			this.boughtByCompany=store.getBoughtByCompany().getStoreFullName();
			this.boughtByCompanyUrl= AppConstEnum.Html_Store_Path_Value.getId()+AppUtils.convertNameToPath(store.getBoughtByCompany().getStoreName());
		}else {
			this.boughtByCompany="";
			this.boughtByCompanyUrl="";
		}

		this.parentCompany=store.getParentCompany();
		this.parentCompanyUrl=store.getParentCompanyUrl();

		this.belongedOrgCat=store.getBelongedOrgCat().getName();

		this.companySocial1=store.getCompanySocial1();
		this.companySocial2=store.getCompanySocial2();
		this.companySocial3=store.getCompanySocial3();
		this.companyReviewUrl1=store.getCompanyReviewUrl1();
		this.companyReviewUrl2=store.getCompanyReviewUrl2();

		this.closedYear=store.getClosedYear();
		this.veganYear=store.getVeganYear();
        this.veganEndYear=store.getVeganEndYear();

		this.status = store.getStoreStatus().name();


		this.featureAreaList= new LinkedList<>();
		if(store.getIfWomanOwned()!= null && store.getIfWomanOwned()){
			this.featureAreaList.add(new AppObject("Women-founded", "", "", ""));
		}

		List<StoreProductFeature> features = store.getProductFeatures();
		features.sort(Comparator.comparingInt(StoreProductFeature::getSortOrder));

		if(features.size()>0){
			for(StoreProductFeature feature  : features){
				this.featureAreaList.add(new AppObject(
						feature.getProductFeature().getFeatureName(),
						(feature.getProductFeature().getRelatedInfoUrlProdFeature()==null
												|| feature.getProductFeature().getRelatedInfoUrlProdFeature().size()==0)
												? "":feature.getProductFeature().getRelatedInfoUrlProdFeature().iterator().next().getUrl(),
						feature.getNotes(),
						feature.getNotesUrl())
				);
			}
		}


//		if(features.size()>0){
//			for(StoreProductFeature feature  : features){
//				String featureName = feature.getProductFeature().getFeatureName();
//				String featureUrl = (feature.getProductFeature().getRelatedInfoUrlProdFeature()==null
//						|| feature.getProductFeature().getRelatedInfoUrlProdFeature().size()==0)
//						? "":feature.getProductFeature().getRelatedInfoUrlProdFeature().iterator().next().getUrl();
//				this.featureUrlMap.put(featureName, featureUrl);
//			}
//		}

		this.serviceAreaList= new LinkedList<>();
		List<StoreProductType> types = store.getProductTypes();
		types.sort(Comparator.comparingInt(StoreProductType::getSortOrder));

		if(types.size()>0){
			for(StoreProductType type  : types){
				this.serviceAreaList.add(new AppObject(
						type.getProductType().getProductTypeName(),
						type.getProductType().getPageUrl(),
						type.getNotes(),
						type.getNotesUrl())
				);
			}
		}
	}

	public CompanyBrandsDto(Company company){
		this.desc = company.getCompanyDesc();

		this.ifEvent = company.getBelongedOrgCat().getEntityType() == EnityType.EVENT;
		this.saleToRegions=company.getSaleToRegions();
		this.contactPersonTwitter=company.getContactPersonTwitter();
		this.extra1 = company.getExtraField1();

		this.jobListUrl= company.getCompanyJobUrl();

		this.publicStockInfo=company.getPublicStockInfo();

		this.country=company.getLocationCountry().getName();
		this.countryUrl=company.getLocationCountry().getNameUrl();

		if(company.getLocationState() !=null){
			this.state=company.getLocationState().getName();
			this.stateUrl=company.getLocationState().getNameUrl();
		}else {
		    this.state="";
			this.stateUrl="";
		}

		if(company.getLocationCity() !=null){
			this.city=company.getLocationCity().getName();
			this.cityUrl=company.getLocationCity().getNameUrl();
		}else {
		    this.city="";
			this.cityUrl = "";
		}

		this.setUrl(company.getCompanyUrl());

		if(company.getStartYear()== null || company.getStartYear().isEmpty()){
			this.startYear="";
		}else {
		    this.startYear=company.getStartYear();
		}


		this.ifVeganCompany= company.getIfVeganCompany();

		if(this.ifVeganCompany){
			this.companyName = company.getCompanyFullName()+ " "+"Ⓥ";
		}else {
			this.companyName = company.getCompanyFullName();
		}

		this.previousNames= company.getPreviousNames();

		this.setPageUrl(AppUtils.convertNameToPath(company.getCompanyName()));

		this.ifWomanOwned=company.getIfWomanOwned();

		this.boughtByYear=company.getBoughtByYear();
		if(company.getBoughtByCompany()!= null){
			this.boughtByCompany=company.getBoughtByCompany().getCompanyFullName();
			this.boughtByCompanyUrl=AppConstEnum.Html_Company_Path_Value.getId()+AppUtils.convertNameToPath(company.getBoughtByCompany().getCompanyName());
		}else {
		    this.boughtByCompany="";
			this.boughtByCompanyUrl="";
		}

		this.parentCompany=company.getParentCompany();
		this.parentCompanyUrl=company.getParentCompanyUrl();

		this.belongedOrgCat=company.getBelongedOrgCat().getName();

		this.companySocial1=company.getCompanySocial1();
		this.companySocial2=company.getCompanySocial2();
		this.companySocial3=company.getCompanySocial3();
		this.companyReviewUrl1=company.getCompanyReviewUrl1();
		this.companyReviewUrl2=company.getCompanyReviewUrl2();

		this.closedYear=company.getClosedYear();
		this.veganYear = company.getVeganYear();
        this.veganEndYear = company.getVeganEndYear();

		this.status = company.getCompanyStatus().name();

		brands = new LinkedHashMap<>();

//		this.featureUrlMap=new LinkedHashMap<>();
//		if(company.getIfWomanOwned()!=null && company.getIfWomanOwned()){
//			this.featureUrlMap.put("Women-founded", "");
//		}

		this.featureAreaList= new LinkedList<>();
		if(company.getIfWomanOwned()!= null && company.getIfWomanOwned()){
			this.featureAreaList.add(new AppObject("Women-founded", "", "", ""));
		}

		List<CompanyProductFeature> features = company.getProductFeatures();
		features.sort(Comparator.comparingInt(CompanyProductFeature::getSortOrder));

		if(features.size()>0){
			for(CompanyProductFeature feature  : features){
				this.featureAreaList.add(new AppObject(
						feature.getProductFeature().getFeatureName(),
						(feature.getProductFeature().getRelatedInfoUrlProdFeature()==null
								|| feature.getProductFeature().getRelatedInfoUrlProdFeature().size()==0)
								? "":feature.getProductFeature().getRelatedInfoUrlProdFeature().iterator().next().getUrl(),
						feature.getNotes(),
						feature.getNotesUrl())
				);
			}
		}

//		if(features.size()>0){
//			for(CompanyProductFeature feature  : features){
//				String featureName = feature.getProductFeature().getFeatureName();
//				String notes = feature.getNotes();
//				if(StringUtils.hasText(notes)){
//					featureName += " ("+notes+")";
//				}
//				String featureUrl = (feature.getProductFeature().getRelatedInfoUrlProdFeature()==null
//						|| feature.getProductFeature().getRelatedInfoUrlProdFeature().size()==0)
//						? "":feature.getProductFeature().getRelatedInfoUrlProdFeature().iterator().next().getUrl();
//				this.featureUrlMap.put(featureName, featureUrl);
//			}
//		}

		this.serviceAreaList= new LinkedList<>();
		List<CompanyProductType> types = company.getProductTypes();
		types.sort(Comparator.comparingInt(CompanyProductType::getSortOrder));

		if(types.size()>0){
			for(CompanyProductType type  : types){
				this.serviceAreaList.add(new AppObject(
						type.getProductType().getProductTypeName(),
						type.getProductType().getPageUrl(),
						type.getNotes(),
						type.getNotesUrl())
				);
			}
		}

	}

	public Map<String, Map<String, String>> getBrands() {
		return brands;
	}

	public Boolean getIfStore() {
		return ifStore;
	}

	public void setBrands(Map<String, Map<String, String>> brands) {
		this.brands = brands;
	}

	public String getCompanyNameAndLocation(){
		String info= companyName + " based in ";
		if(! city.isBlank()){
			info+= city +", ";
		}

		if(! state.isBlank()){
			info+= state +", ";
		}

		info += country;

		return info;
	}

	public String getCompanyNameAndLocationSimpleVersion(){
		String info= companyName.replace("Ⓥ", "") + ", ";
		if(! city.isBlank()){
			info+= city +", ";
		}

		info += country;

		return info;
	}

	public String getCompanyInfo(){
		String info= getCompanyNameAndLocation();

		if(!startYear.isBlank()){
			info +=", "+ "founded in "+ startYear+". ";
		}else {
		    info+= ". ";
		}

		if(!ifStore){
			info +="Major products include: ";

			for (Map.Entry<String, Map<String, String>> outerEntry : brands.entrySet()) {
				// Get the key-value pair from the outer map
				String outerKey = outerEntry.getKey();
				Map<String, String> innerMap = outerEntry.getValue();

				if (innerMap != null) {
					for (Map.Entry<String, String> innerEntry : innerMap.entrySet()) {
						info+= innerEntry.getKey() + ", ";
					}
				}
			}
		}


		//log.debug("company desc is: "+ info);
		return info;
	}

//	public Map<String, String> getFeatureUrlMap() {
//		return featureUrlMap;
//	}
//
//	public void setFeatureUrlMap(Map<String, String> featureUrlMap) {
//		this.featureUrlMap = featureUrlMap;
//	}

	public String displayUrl(){
		return AppUtils.getUrlDisplayName(super.getUrl());
	}

	public String displayUrlGeneral(String url){
		return AppUtils.getUrlDisplayName(url);
	}

	public boolean checkIfHasSocial(){
		return (StringUtils.hasText(this.companySocial1) || StringUtils.hasText(this.companySocial2) || StringUtils.hasText(this.companySocial3));
	}

	public boolean checkIfHasReview(){
		return (StringUtils.hasText(this.companyReviewUrl1) || StringUtils.hasText(this.companyReviewUrl2) );
	}

	public String getSocialDomain(String url){
		if(url!=null &&(
				url.equals(companySocial1) || url.equals(companySocial2) || url.equals(companySocial3)
		)){
			String result = AppUtils.getUrlDisplayName(url);

			int firstDotPos = result.indexOf(".");
			int lastDotPos = result.lastIndexOf(".");

			if(firstDotPos != lastDotPos){
			    result = result.substring(firstDotPos + 1);
			}

			result = result.split("\\.")[0];

			return result;

		}else{
			throw new RuntimeException("the input url is not the company's social url: "+ url);
		}
	}

//	public List<String> getHighlights() {
//		return highlights;
//	}
//
//	public void setHighlights(List<String> highlights) {
//		this.highlights = highlights;
//	}

	public String getStoreFormat() {
		return storeFormat;
	}

	public void setStoreFormat(String storeFormat) {
		this.storeFormat = storeFormat;
	}

	public String getClosedYear() {
		return closedYear;
	}

	public void setClosedYear(String closedYear) {
		this.closedYear = closedYear;
	}

	public String getParentCompanyUrl() {
		return parentCompanyUrl;
	}

	public void setParentCompanyUrl(String parentCompanyUrl) {
		this.parentCompanyUrl = parentCompanyUrl;
	}

	public void addRootPathForParentCompanyUrl(String rootPath){
		String originalUrl = this.parentCompanyUrl;
		if(StringUtils.hasText(originalUrl) && originalUrl.startsWith("/")){
			this.parentCompanyUrl = rootPath + originalUrl;
		}
	}

	public List<AppObject> getServiceAreaList() {
		return serviceAreaList;
	}

	public void setServiceAreaList(List<AppObject> serviceAreaList) {
		this.serviceAreaList = serviceAreaList;
	}

	public String getTimeMonthForEvent(){
		if(!StringUtils.hasText(this.publicStockInfo)){
			return "";
		}

		int size = this.publicStockInfo.length();
		if(size <=4){
			return this.publicStockInfo;
		}

		return this.publicStockInfo.substring(0, 3);
	}

	public List<AppObject> getFeatureAreaList() {
		return featureAreaList;
	}

	public void setFeatureAreaList(List<AppObject> featureAreaList) {
		this.featureAreaList = featureAreaList;
	}

	public String getVeganYear() {
		return veganYear;
	}

	public void setVeganYear(String veganYear) {
		this.veganYear = veganYear;
	}

	public String getStatus() {
		return status;
	}

	public void setStatus(String status) {
		this.status = status;
	}

    public String getVeganEndYear() {
        return veganEndYear;
    }

    public void setVeganEndYear(String veganEndYear) {
        this.veganEndYear = veganEndYear;
    }
}
