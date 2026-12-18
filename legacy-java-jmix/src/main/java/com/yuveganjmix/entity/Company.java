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
@Table(name = "COMPANY", indexes = {
		@Index(name = "IDX_COMPANY_LOCATION_COUNTRY", columnList = "LOCATION_COUNTRY_ID"),
		@Index(name = "IDX_COMPANY_LOCATION_STATE", columnList = "LOCATION_STATE_ID"),
		@Index(name = "IDX_COMPANY_LOCATION_CITY", columnList = "LOCATION_CITY_ID"),
		@Index(name = "IDX_COMPANY_BOUGHT_BY_COMPANY", columnList = "BOUGHT_BY_COMPANY_ID"),
		@Index(name = "IDX_COMPANY_BELONGED_ORG_CAT", columnList = "BELONGED_ORG_CAT_ID"),
		@Index(name = "IDX_COMPANY_UNQ1", columnList = "COMPANY_NAME", unique = true)
})
@Entity
public class Company {
	@Column(name = "ID", nullable = false)
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Long id;

	@InstanceName
	@NotNull
	@Column(name = "COMPANY_NAME", nullable = false)
	private String companyName;

	@Column(name = "COMPANY_NAME_LOCAL")
	private String companyNameLocal;

	@Column(name = "COMPANY_DESC", length = 455)
	private String companyDesc;

	@Column(name = "PUBLIC_STOCK_INFO")
	private String publicStockInfo;

	@Column(name = "SORT_ORDER")
	private Short sortOrder;

	@Column(name = "COMPANY_STATUS")
	private Integer companyStatus;

	@JoinColumn(name = "LOCATION_COUNTRY_ID")
	@ManyToOne(fetch = FetchType.LAZY)
	private Country locationCountry;

	@JoinColumn(name = "LOCATION_STATE_ID")
	@ManyToOne(fetch = FetchType.LAZY)
	private State locationState;

	@JoinColumn(name = "LOCATION_CITY_ID")
	@ManyToOne(fetch = FetchType.LAZY)
	private City locationCity;

	@NotNull
	@Size(message = "{msg://com.yuveganjmix.entity/Company.companyUrl.validation.Size}", min = 6, max = 255)
	@Pattern(message = "{msg://com.yuveganjmix.entity/Company.companyUrl.validation.Pattern}", regexp = "^(http|https).*")
	@Column(name = "COMPANY_URL", nullable = false)
	private String companyUrl;

	@Size(message = "{msg://com.yuveganjmix.entity/Company.startYear.validation.Size}", min = 4, max = 4)
	@Pattern(message = "{msg://com.yuveganjmix.entity/Company.startYear.validation.Pattern}", regexp = "^\\d{4}$")
	@Column(name = "START_DATE", length = 4)
	private String startYear;

	@Column(name = "IF_VEGAN_COMPANY", nullable = false)
	@NotNull
	private Boolean ifVeganCompany = false;

	@Email(message = "{msg://com.yuveganjmix.entity/Company.generalContactEmail.validation.Email}", regexp = "^[\\w!#$%&'*+/=?`{|}~^-]+(?:\\.[\\w!#$%&'*+/=?`{|}~^-]+)*@(?:[a-zA-Z0-9-]+\\.)+[a-zA-Z]{2,6}$")
	@Column(name = "GENERAL_CONTACT_EMAIL")
	private String generalContactEmail;

	@Column(name = "CONTACT_PERSON_POSITION")
	private Integer contactPersonPosition;

	@Column(name = "CONTACT_PERSON_NAME")
	private String contactPersonName;

	@Email(message = "{msg://com.yuveganjmix.entity/Company.contactPersonEmail.validation.Email}", regexp = "^[\\w!#$%&'*+/=?`{|}~^-]+(?:\\.[\\w!#$%&'*+/=?`{|}~^-]+)*@(?:[a-zA-Z0-9-]+\\.)+[a-zA-Z]{2,6}$")
	@Column(name = "CONTACT_PERSON_EMAIL")
	private String contactPersonEmail;

	@Column(name = "CONTACT_PERSON_LINKEDIN")
	private String contactPersonLinkedin;

	@Column(name = "CONTACT_PERSON_TWITTER")
	private String contactPersonTwitter;

	@Column(name = "CONTACT_HISTORY", length = 455)
	private String contactHistory;

	@JoinColumn(name = "BOUGHT_BY_COMPANY_ID")
	@ManyToOne(fetch = FetchType.LAZY)
	private Company boughtByCompany;

	@Pattern(message = "{msg://com.yuveganjmix.entity/Company.boughtByYear.validation.Pattern}", regexp = "^\\d{4}$")
	@Size(message = "{msg://com.yuveganjmix.entity/Company.boughtByYear.validation.Size}", min = 4, max = 4)
	@Column(name = "BOUGHT_BY_YEAR", length = 4)
	private String boughtByYear;

	@Column(name = "PARENT_COMPANY", length = 75)
	private String parentCompany;

	@NotNull
	@Column(name = "IF_WOMAN_OWNED", nullable = false)
	private Boolean ifWomanOwned = false;

	@Column(name = "SALE_TO_REGIONS")
	private String saleToRegions;

	@JoinColumn(name = "BELONGED_ORG_CAT_ID")
	@ManyToOne(fetch = FetchType.LAZY)
	private OrgCat belongedOrgCat;

	@Column(name = "NOTES", length = 455)
	private String notes;

	@Composition
	@OneToMany(mappedBy = "belongedCompany")
	private List<Brand> brands;

	@Composition
	@OneToMany(mappedBy = "company")
	private List<CompanyProductFeature> productFeatures;

	@Composition
	@OneToMany(mappedBy = "company")
	private List<CompanyProductType> productTypes;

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

	@Column(name = "IF_CONTACTED")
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

	@Column(name = "PARENT_COMPANY_URL", length = 75)
	private String parentCompanyUrl="";

	@Column(name = "COMPANY_JOB_URL", length = 175)
	private String companyJobUrl="";

	@Column(name = "EXTRA_FIELD1", length = 100)
	private String extraField1="";

//	@Pattern(message = "{msg://com.yuveganjmix.entity/year.validation.Pattern}", regexp = "^\\d{4}$")
//	@Size(message = "{msg://com.yuveganjmix.entity/Company.boughtByYear.validation.Size}", min = 4, max = 4)
	//only the field is null, it works with nullable  for optional field
	@Column(name = "VEGAN_YEAR", length = 4)
	private String veganYear;

    @Column(name = "VEGAN_END_YEAR", length = 4)
    private String veganEndYear;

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

	public List<Brand> getBrands() {
		return brands;
	}

	public void setBrands(List<Brand> brands) {
		this.brands = brands;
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

	public String getContactHistory() {
		return contactHistory;
	}

	public void setContactHistory(String contactHistory) {
		this.contactHistory = contactHistory;
	}

	public String getContactPersonTwitter() {
		return contactPersonTwitter;
	}

	public void setContactPersonTwitter(String contactPersonTwitter) {
		this.contactPersonTwitter = contactPersonTwitter;
	}

	public String getContactPersonLinkedin() {
		return contactPersonLinkedin;
	}

	public void setContactPersonLinkedin(String contactPersonLinkedin) {
		this.contactPersonLinkedin = contactPersonLinkedin;
	}

	public String getPublicStockInfo() {
		return publicStockInfo;
	}

	public void setPublicStockInfo(String publicStockInfo) {
		this.publicStockInfo = publicStockInfo;
	}

	public String getCompanyDesc() {
		return companyDesc;
	}

	public void setCompanyDesc(String companyDesc) {
		this.companyDesc = companyDesc;
	}

	public Boolean getIfWomanOwned() {
		return ifWomanOwned;
	}

	public void setIfWomanOwned(Boolean ifWomanOwned) {
		this.ifWomanOwned = ifWomanOwned;
	}

	public String getBoughtByYear() {
		return boughtByYear;
	}

	public void setBoughtByYear(String boughtByYear) {
		this.boughtByYear = boughtByYear;
	}

	public Company getBoughtByCompany() {
		return boughtByCompany;
	}

	public void setBoughtByCompany(Company boughtByCompany) {
		this.boughtByCompany = boughtByCompany;
	}

	public String getContactPersonEmail() {
		return contactPersonEmail;
	}

	public void setContactPersonEmail(String contactPersonEmail) {
		this.contactPersonEmail = contactPersonEmail;
	}

	public String getContactPersonName() {
		return contactPersonName;
	}

	public void setContactPersonName(String contactPersonName) {
		this.contactPersonName = contactPersonName;
	}

	public CompanyPosition getContactPersonPosition() {
		return contactPersonPosition == null ? null : CompanyPosition.fromId(contactPersonPosition);
	}

	public void setContactPersonPosition(CompanyPosition contactPersonPosition) {
		this.contactPersonPosition = contactPersonPosition == null ? null : contactPersonPosition.getId();
	}

	public String getGeneralContactEmail() {
		return generalContactEmail;
	}

	public void setGeneralContactEmail(String generalContactEmail) {
		this.generalContactEmail = generalContactEmail;
	}

	public Boolean getIfVeganCompany() {
		return ifVeganCompany;
	}

	public void setIfVeganCompany(Boolean ifVeganCompany) {
		this.ifVeganCompany = ifVeganCompany;
	}

	public void setStartYear(String startYear) {
		this.startYear = startYear;
	}

	public String getStartYear() {
		return startYear;
	}

	public String getCompanyUrl() {
		return companyUrl;
	}

	public void setCompanyUrl(String companyUrl) {
		this.companyUrl = companyUrl;
	}

	public CompanyStatus getCompanyStatus() {
		return companyStatus == null ? null : CompanyStatus.fromId(companyStatus);
	}

	public void setCompanyStatus(CompanyStatus companyStatus) {
		this.companyStatus = companyStatus == null ? null : companyStatus.getId();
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

	public Short getSortOrder() {
		return sortOrder;
	}

	public void setSortOrder(Short sortOrder) {
		this.sortOrder = sortOrder;
	}

	public String getCompanyName() {
		return companyName;
	}

	public void setCompanyName(String companyName) {
		this.companyName = companyName;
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

	public Long getId() {
		return id;
	}

	public void setId(Long id) {
		this.id = id;
	}

	public List<CompanyProductFeature> getProductFeatures() {
		return productFeatures;
	}

	public void setProductFeatures(List<CompanyProductFeature> productFeatures) {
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

	public List<CompanyProductType> getProductTypes() {
		return productTypes;
	}

	public void setProductTypes(List<CompanyProductType> productTypes) {
		this.productTypes = productTypes;
	}

	public String getCompanyNameLocal() {
		return companyNameLocal;
	}

	public void setCompanyNameLocal(String companyNameLocal) {
		this.companyNameLocal = companyNameLocal;
	}

	public String getCompanyFullName(){
		if(StringUtils.hasText(this.companyNameLocal)){
			return this.companyName + " "+ this.companyNameLocal;
		}
		return this.companyName;
	}
}