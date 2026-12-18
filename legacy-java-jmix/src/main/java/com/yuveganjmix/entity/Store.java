package com.yuveganjmix.entity;

import java.util.Date;
import java.util.List;

import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.FetchType;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.Index;
import javax.persistence.JoinColumn;
import javax.persistence.ManyToOne;
import javax.persistence.OneToMany;
import javax.persistence.Table;
import javax.persistence.Temporal;
import javax.persistence.TemporalType;
import javax.persistence.Version;
import javax.validation.constraints.Email;
import javax.validation.constraints.NotNull;
import javax.validation.constraints.Pattern;
import javax.validation.constraints.Size;

import org.springframework.data.annotation.CreatedBy;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.annotation.LastModifiedBy;
import org.springframework.data.annotation.LastModifiedDate;
import org.springframework.util.StringUtils;

import io.jmix.core.metamodel.annotation.Composition;
import io.jmix.core.metamodel.annotation.InstanceName;
import io.jmix.core.metamodel.annotation.JmixEntity;

@JmixEntity
@Table(name = "STORE", indexes = { @Index(name = "IDX_STORE_LOCATION_COUNTRY", columnList = "LOCATION_COUNTRY_ID"),
		@Index(name = "IDX_STORE_LOCATION_STATE", columnList = "LOCATION_STATE_ID"),
		@Index(name = "IDX_STORE_LOCATION_CITY", columnList = "LOCATION_CITY"),
		@Index(name = "IDX_STORE_BOUGHT_BY_COMPANY", columnList = "BOUGHT_BY_COMPANY_ID"),
		@Index(name = "IDX_STORE_BELONGED_ORG_CAT", columnList = "BELONGED_ORG_CAT_ID") ,
		@Index(name = "IDX_STORE_UNQ", columnList = "STORE_NAME", unique = true)
})
@Entity
public class Store {
	@Column(name = "ID", nullable = false)
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Integer id;

	@InstanceName
	@Column(name = "STORE_NAME", nullable = false)
	@NotNull
	private String storeName;

	@Column(name = "COMPANY_NAME_LOCAL")
	private String companyNameLocal;

	@Column(name = "STORE_DESC", length = 455)
	private String storeDesc;

	@Column(name = "IF_VEGAN_STORE", nullable = false)
	@NotNull
	private Boolean ifVeganStore = false;

	@Column(name = "IF_WOMAN_OWNED")
	private Boolean ifWomanOwned;

	@Column(name = "STORE_URL", nullable = false)
	@NotNull
	private String storeUrl;

	@Column(name = "STORE_AMAZON_URL", length = 355)
	private String storeAmazonUrl;

	@Column(name = "PUBLIC_STOCK_INFO")
	private String publicStockInfo;

	@Column(name = "AFFILIATE_PROGRAM_INFO")
	private String affiliateProgramInfo;

	@JoinColumn(name = "LOCATION_COUNTRY_ID", nullable = false)
	@NotNull
	@ManyToOne(fetch = FetchType.LAZY, optional = false)
	private Country locationCountry;

	@JoinColumn(name = "LOCATION_STATE_ID")
	@ManyToOne(fetch = FetchType.LAZY)
	private State locationState;

	@JoinColumn(name = "LOCATION_CITY")
	@ManyToOne(fetch = FetchType.LAZY)
	private City locationCity;

	@Column(name = "STORE_STATUS", nullable = false)
	@NotNull
	private Integer storeStatus;

	@Column(name = "STORE_FORMAT", nullable = false)
	@NotNull
	private Integer storeFormat;

	@Pattern(message = "{msg://com.yuveganjmix.entity/Store.startYear.validation.Pattern}", regexp = "^\\d{4}$")
	@Size(message = "{msg://com.yuveganjmix.entity/Store.foundYear.validation.Size}", min = 4, max = 4)
	@Column(name = "FOUND_YEAR", length = 4)
	private String startYear;

	@Column(name = "SALE_TO_REGIONS", nullable = false)
	@NotNull
	private String saleToRegions;

	@Column(name = "NOTES", length = 455)
	private String notes;

	@JoinColumn(name = "BOUGHT_BY_COMPANY_ID")
	@ManyToOne(fetch = FetchType.LAZY)
	private Store boughtByCompany;

	@Pattern(message = "{msg://com.yuveganjmix.entity/Store.boughYear.validation.Pattern}", regexp = "^\\d{4}$")
	@Size(message = "{msg://com.yuveganjmix.entity/Store.boughYear.validation.Size}", min = 4, max = 4)
	@Column(name = "BOUGHT_YEAR", length = 4)
	private String boughYear;

	@Email(message = "{msg://com.yuveganjmix.entity/Store.generalContactEmail.validation.Email}", regexp = "^[\\w!#$%&'*+/=?`{|}~^-]+(?:\\.[\\w!#$%&'*+/=?`{|}~^-]+)*@(?:[a-zA-Z0-9-]+\\.)+[a-zA-Z]{2,6}$")
	@Column(name = "GENERAL_CONTACT_EMAIL")
	private String generalContactEmail;

	@Column(name = "CONTACT_PERSON_NAME", length = 60)
	private String contactPersonName;

	@Column(name = "CONTACT_PERSON_POSITION")
	private Integer contactPersonPosition;

	@Email(message = "{msg://com.yuveganjmix.entity/Store.contactPersonEmail.validation.Email}", regexp = "^[\\w!#$%&'*+/=?`{|}~^-]+(?:\\.[\\w!#$%&'*+/=?`{|}~^-]+)*@(?:[a-zA-Z0-9-]+\\.)+[a-zA-Z]{2,6}$")
	@Column(name = "CONTACT_PERSON_EMAIL")
	private String contactPersonEmail;

	@Column(name = "CONTACT_PERSON_LINKED_IN")
	private String contactPesonLinkedIn;

	@Column(name = "CONTACT_PERSON_TWITTER")
	private String contactPersonTwitter;

	@Column(name = "IF_INCLUDE_WHOLESALE")
	private Boolean ifIncludeWholesale;

	@Column(name = "PARENT_COMPANY", length = 75)
	private String parentCompany;

	@JoinColumn(name = "BELONGED_ORG_CAT_ID")
	@ManyToOne(fetch = FetchType.LAZY)
	private OrgCat belongedOrgCat;

	@Column(name = "VERSION", nullable = false)
	@Version
	private Integer version;

	@CreatedBy
	@Column(name = "CREATED_BY")
	private String createdBy;

	@CreatedDate
	@Column(name = "CREATED_DATE")
	@Temporal(TemporalType.TIMESTAMP)
	private Date createdDate;

	@LastModifiedBy
	@Column(name = "LAST_MODIFIED_BY")
	private String lastModifiedBy;

	@LastModifiedDate
	@Column(name = "LAST_MODIFIED_DATE")
	@Temporal(TemporalType.TIMESTAMP)
	private Date lastModifiedDate;

	@Column(name = "PAGE_URL", nullable = false)
	private String pageUrl;

	@Column(name = "PREVIOUS_NAMES", length = 255)
	private String previousNames="";

	@Column(name = "IF_CONTACTED", nullable = false)
	@NotNull
	private Boolean ifContacted=false;

	@Column(name = "COMPANY_SOCIAL1", length = 155)
	private String companySocial1="";

	@Column(name = "COMPANY_SOCIAL2", length = 155)
	private String companySocial2="";

	@Column(name = "COMPANY_SOCIAL3", length = 155)
	private String companySocial3="";

	@Column(name = "COMPANY_REVIEW_URL1", length = 255)
	private String companyReviewUrl1="";
	@Column(name = "COMPANY_REVIEW_URL2", length = 255)
	private String companyReviewUrl2="";

	@Column(name = "CLOSED_YEAR", length = 4)
	private String closedYear="";
	@Column(name = "ADDRESS", length = 100)
	private String address="";

	@Composition
	@OneToMany(mappedBy = "store")
	private List<StoreProductFeature> productFeatures;

	@Composition
	@OneToMany(mappedBy = "store")
	private List<StoreProductType> productTypes;

	@Column(name = "PARENT_COMPANY_URL", length = 75)
	private String parentCompanyUrl="";

	@Column(name = "COMPANY_JOB_URL", length = 175)
	private String companyJobUrl="";

	@Column(name = "EXTRA_FIELD1", length = 100)
	private String extraField1="";

	@Column(name = "SORT_ORDER", nullable = false)
	private Short sortOrder;

	@Column(name = "VEGAN_YEAR", length = 4)
	private String veganYear="";

    @Column(name = "VEGAN_END_YEAR", length = 4)
    private String veganEndYear = "";

    public String getVeganEndYear() {
        return veganEndYear;
    }

    public void setVeganEndYear(String veganEndYear) {
        this.veganEndYear = veganEndYear;
    }

	public String getVeganYear() {
		return veganYear;
	}

	public void setVeganYear(String veganYear) {
		this.veganYear = veganYear;
	}

	public Short getSortOrder() {
		return sortOrder;
	}

	public void setSortOrder(Short sortOrder) {
		this.sortOrder = sortOrder;
	}

	public String getParentCompanyUrl() {
		return parentCompanyUrl;
	}

	public void setParentCompanyUrl(String parentCompanyUrl) {
		this.parentCompanyUrl = parentCompanyUrl;
	}

	public String getClosedYear() {
		return closedYear;
	}

	public void setClosedYear(String closedYear) {
		this.closedYear = closedYear;
	}

	public String getAddress() {
		return address;
	}

	public void setAddress(String address) {
		this.address = address;
	}

	public String getPreviousNames() {
		return previousNames;
	}

	public void setPreviousNames(String previousNames) {
		this.previousNames = previousNames;
	}

	public Boolean getIfContacted() {
		return ifContacted;
	}

	public void setIfContacted(Boolean ifContacted) {
		this.ifContacted = ifContacted;
	}

	public String getCompanySocial1() {
		return companySocial1;
	}

	public void setCompanySocial1(String companySocial1) {
		this.companySocial1 = companySocial1;
	}

	public String getCompanySocial2() {
		return companySocial2;
	}

	public void setCompanySocial2(String companySocial2) {
		this.companySocial2 = companySocial2;
	}

	public String getCompanySocial3() {
		return companySocial3;
	}

	public void setCompanySocial3(String companySocial3) {
		this.companySocial3 = companySocial3;
	}

	public String getCompanyReviewUrl1() {
		return companyReviewUrl1;
	}

	public void setCompanyReviewUrl1(String companyReviewUrl1) {
		this.companyReviewUrl1 = companyReviewUrl1;
	}

	public String getCompanyReviewUrl2() {
		return companyReviewUrl2;
	}

	public void setCompanyReviewUrl2(String companyReviewUrl2) {
		this.companyReviewUrl2 = companyReviewUrl2;
	}

	public String getPageUrl() {
		return pageUrl;
	}

	public void setPageUrl(String pageUrl) {
		this.pageUrl = pageUrl;
	}

	public OrgCat getBelongedOrgCat() {
		return belongedOrgCat;
	}

	public void setBelongedOrgCat(OrgCat belongedOrgCat) {
		this.belongedOrgCat = belongedOrgCat;
	}

	public String getParentCompany() {
		return parentCompany;
	}

	public void setParentCompany(String parentCompany) {
		this.parentCompany = parentCompany;
	}

	public Boolean getIfIncludeWholesale() {
		return ifIncludeWholesale;
	}

	public void setIfIncludeWholesale(Boolean ifIncludeWholesale) {
		this.ifIncludeWholesale = ifIncludeWholesale;
	}

	public String getStoreAmazonUrl() {
		return storeAmazonUrl;
	}

	public void setStoreAmazonUrl(String storeAmazonUrl) {
		this.storeAmazonUrl = storeAmazonUrl;
	}

	public Boolean getIfWomanOwned() {
		return ifWomanOwned;
	}

	public void setIfWomanOwned(Boolean ifWomanOwned) {
		this.ifWomanOwned = ifWomanOwned;
	}

	public String getNotes() {
		return notes;
	}

	public void setNotes(String notes) {
		this.notes = notes;
	}

	public String getSaleToRegions() {
		return saleToRegions;
	}

	public void setSaleToRegions(String saleToRegions) {
		this.saleToRegions = saleToRegions;
	}

	public String getAffiliateProgramInfo() {
		return affiliateProgramInfo;
	}

	public void setAffiliateProgramInfo(String affiliateProgramInfo) {
		this.affiliateProgramInfo = affiliateProgramInfo;
	}

	public String getPublicStockInfo() {
		return publicStockInfo;
	}

	public void setPublicStockInfo(String publicStockInfo) {
		this.publicStockInfo = publicStockInfo;
	}

	public String getBoughYear() {
		return boughYear;
	}

	public void setBoughYear(String boughYear) {
		this.boughYear = boughYear;
	}

	public Store getBoughtByCompany() {
		return boughtByCompany;
	}

	public void setBoughtByCompany(Store boughtByCompany) {
		this.boughtByCompany = boughtByCompany;
	}

	public String getContactPersonTwitter() {
		return contactPersonTwitter;
	}

	public void setContactPersonTwitter(String contactPersonTwitter) {
		this.contactPersonTwitter = contactPersonTwitter;
	}

	public String getContactPesonLinkedIn() {
		return contactPesonLinkedIn;
	}

	public void setContactPesonLinkedIn(String contactPesonLinkedIn) {
		this.contactPesonLinkedIn = contactPesonLinkedIn;
	}

	public String getContactPersonEmail() {
		return contactPersonEmail;
	}

	public void setContactPersonEmail(String contactPersonEmail) {
		this.contactPersonEmail = contactPersonEmail;
	}

	public CompanyPosition getContactPersonPosition() {
		return contactPersonPosition == null ? null : CompanyPosition.fromId(contactPersonPosition);
	}

	public void setContactPersonPosition(CompanyPosition contactPersonPosition) {
		this.contactPersonPosition = contactPersonPosition == null ? null : contactPersonPosition.getId();
	}

	public String getContactPersonName() {
		return contactPersonName;
	}

	public void setContactPersonName(String contactPersonName) {
		this.contactPersonName = contactPersonName;
	}

	public String getGeneralContactEmail() {
		return generalContactEmail;
	}

	public void setGeneralContactEmail(String generalContactEmail) {
		this.generalContactEmail = generalContactEmail;
	}

	public String getStartYear() {
		return startYear;
	}

	public void setStartYear(String startYear) {
		this.startYear = startYear;
	}

	public StoreFormat getStoreFormat() {
		return storeFormat == null ? null : StoreFormat.fromId(storeFormat);
	}

	public void setStoreFormat(StoreFormat storeFormat) {
		this.storeFormat = storeFormat == null ? null : storeFormat.getId();
	}

	public CompanyStatus getStoreStatus() {
		return storeStatus == null ? null : CompanyStatus.fromId(storeStatus);
	}

	public void setStoreStatus(CompanyStatus storeStatus) {
		this.storeStatus = storeStatus == null ? null : storeStatus.getId();
	}

	public City getLocationCity() {
		return locationCity;
	}

	public void setLocationCity(City locationCity) {
		this.locationCity = locationCity;
	}

	public State getLocationState() {
		return locationState;
	}

	public void setLocationState(State locationState) {
		this.locationState = locationState;
	}

	public Country getLocationCountry() {
		return locationCountry;
	}

	public void setLocationCountry(Country locationCountry) {
		this.locationCountry = locationCountry;
	}

	public String getStoreUrl() {
		return storeUrl;
	}

	public void setStoreUrl(String storeUrl) {
		this.storeUrl = storeUrl;
	}

	public Boolean getIfVeganStore() {
		return ifVeganStore;
	}

	public void setIfVeganStore(Boolean ifVeganStore) {
		this.ifVeganStore = ifVeganStore;
	}

	public String getStoreDesc() {
		return storeDesc;
	}

	public void setStoreDesc(String storeDesc) {
		this.storeDesc = storeDesc;
	}

	public String getStoreName() {
		return storeName;
	}

	public void setStoreName(String storeName) {
		this.storeName = storeName;
	}

	public Date getLastModifiedDate() {
		return lastModifiedDate;
	}

	public void setLastModifiedDate(Date lastModifiedDate) {
		this.lastModifiedDate = lastModifiedDate;
	}

	public String getLastModifiedBy() {
		return lastModifiedBy;
	}

	public void setLastModifiedBy(String lastModifiedBy) {
		this.lastModifiedBy = lastModifiedBy;
	}

	public Date getCreatedDate() {
		return createdDate;
	}

	public void setCreatedDate(Date createdDate) {
		this.createdDate = createdDate;
	}

	public String getCreatedBy() {
		return createdBy;
	}

	public void setCreatedBy(String createdBy) {
		this.createdBy = createdBy;
	}

	public Integer getVersion() {
		return version;
	}

	public void setVersion(Integer version) {
		this.version = version;
	}

	public Integer getId() {
		return id;
	}

	public void setId(Integer id) {
		this.id = id;
	}

	public List<StoreProductFeature> getProductFeatures() {
		return productFeatures;
	}

	public void setProductFeatures(List<StoreProductFeature> productFeatures) {
		this.productFeatures = productFeatures;
	}

	public String getCompanyJobUrl() {
		return companyJobUrl;
	}

	public void setCompanyJobUrl(String companyJobUrl) {
		this.companyJobUrl = companyJobUrl;
	}

	public String getExtraField1() {
		return extraField1;
	}

	public void setExtraField1(String extraField1) {
		this.extraField1 = extraField1;
	}

	public List<StoreProductType> getProductTypes() {
		return productTypes;
	}

	public void setProductTypes(List<StoreProductType> productTypes) {
		this.productTypes = productTypes;
	}

	public String getCompanyNameLocal() {
		return companyNameLocal;
	}

	public void setCompanyNameLocal(String companyNameLocal) {
		this.companyNameLocal = companyNameLocal;
	}

	public String getStoreFullName(){
		if(StringUtils.hasText(this.companyNameLocal)){
			return this.storeName + " "+ this.companyNameLocal;
		}
		return this.storeName;
	}
}