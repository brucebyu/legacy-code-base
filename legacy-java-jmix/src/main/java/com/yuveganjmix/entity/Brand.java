package com.yuveganjmix.entity;

import java.util.Date;
import java.util.List;
import java.util.Set;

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
import javax.validation.constraints.NotNull;
import javax.validation.constraints.Pattern;
import javax.validation.constraints.Size;

import org.springframework.data.annotation.CreatedBy;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.annotation.LastModifiedBy;
import org.springframework.data.annotation.LastModifiedDate;

import io.jmix.core.metamodel.annotation.Composition;
import io.jmix.core.metamodel.annotation.InstanceName;
import io.jmix.core.metamodel.annotation.JmixEntity;

@JmixEntity
@Table(name = "BRAND", indexes = {
		@Index(name = "IDX_BRAND_BELONGED_COMPANY", columnList = "BELONGED_COMPANY_ID"),
		@Index(name = "IDX_BRAND_UNQ", columnList = "BRAND_NAME,BELONGED_COMPANY_ID", unique = true)
})
@Entity
public class Brand {
	@Column(name = "ID", nullable = false)
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Long id;

	@InstanceName
	@Column(name = "BRAND_NAME", nullable = false)
	@NotNull
	private String brandName;

	@JoinColumn(name = "BELONGED_COMPANY_ID")
	@ManyToOne(fetch = FetchType.LAZY)
	private Company belongedCompany;

	@Pattern(message = "{msg://com.yuveganjmix.entity/Brand.brandStartYear.validation.Pattern}", regexp = "^\\d{4}$")
	@Size(message = "{msg://com.yuveganjmix.entity/Brand.brandStartYear.validation.Size}", min = 4, max = 4)
	@Column(name = "BRAND_START_YEAR", length = 4)
	private String brandStartYear;

	@Column(name = "DIRECT_SELL_URL")
	private String directSellUrl;

	@Column(name = "DIRECT_SELL_TO_REGIONS")
	private String directSellToRegions;

	@Column(name = "BRAND_DESC")
	private String brandDesc;

	@Column(name = "ABILLION_REVIEW_URL")
	private String abillionReviewUrl;

	@Column(name = "OPEN_FOOD_FACTS_URL", length = 355)
	private String openFoodFactsUrl;

	@Column(name = "SORT_ORDER")
	private Short sortOrder;

	@Column(name = "IF_AFFLIATE_PROGRAM", nullable = false)
	@NotNull
	private Boolean ifAffliateProgram = false;

	@Column(name = "IF_VEGAN_BRAND", nullable = false)
	@NotNull
	private Boolean ifVeganBrand = false;

	@Column(name = "AFFLIATE_PROGRAM_URL")
	private String affliateProgramUrl;

	@Column(name = "AMAZON_PROGRAM_URL")
	private String amazonProgramUrl;

	@Column(name = "AMAZON_CA_PROGRAM_URL")
	private String amazonCaProgramUrl;

	@Column(name = "AMAZON_UK_PROGRAM_URL")
	private String amazonUkProgramUrl;

	@Column(name = "AMAZON_AU_PROGRAM_URL")
	private String amazonAuProgramUrl;

	@Column(name = "COUPON_CODE", length = 100)
	private String couponCode;

	@Column(name = "DIRECT_DESC_URL", length = 200)
	private String directDescUrl;

	@Column(name = "NOTES", length = 350)
	private String notes;



	@Composition
	@OneToMany(mappedBy = "brand")
	private List<BrandProductFeature> productFeatures;

	@Composition
	@OneToMany(mappedBy = "belongedBrand")
	private Set<Product> products;

	@Column(name = "VERSION", nullable = false)
	@Version
	private Integer version;

	@LastModifiedBy
	@Column(name = "LAST_MODIFIED_BY")
	private String lastModifiedBy;

	@LastModifiedDate
	@Column(name = "LAST_MODIFIED_DATE")
	@Temporal(TemporalType.TIMESTAMP)
	private Date lastModifiedDate;

	@CreatedBy
	@Column(name = "CREATED_BY")
	private String createdBy;

	@CreatedDate
	@Column(name = "CREATED_DATE")
	@Temporal(TemporalType.TIMESTAMP)
	private Date createdDate;

	@Column(name = "PAGE_URL", nullable = false)
	private String pageUrl;

	public String getPageUrl() {
		return pageUrl;
	}

	public void setPageUrl(String pageUrl) {
		this.pageUrl = pageUrl;
	}

	public String getAmazonAuProgramUrl() {
		return amazonAuProgramUrl;
	}

	public void setAmazonAuProgramUrl(String amazonAuProgramUrl) {
		this.amazonAuProgramUrl = amazonAuProgramUrl;
	}

	public String getAmazonUkProgramUrl() {
		return amazonUkProgramUrl;
	}

	public void setAmazonUkProgramUrl(String amazonUkProgramUrl) {
		this.amazonUkProgramUrl = amazonUkProgramUrl;
	}

	public String getAmazonCaProgramUrl() {
		return amazonCaProgramUrl;
	}

	public void setAmazonCaProgramUrl(String amazonCaProgramUrl) {
		this.amazonCaProgramUrl = amazonCaProgramUrl;
	}

	public Set<Product> getProducts() {
		return products;
	}

	public List<BrandProductFeature> getProductFeatures() {
		return productFeatures;
	}

	public void setProductFeatures(List<BrandProductFeature> productFeatures) {
		this.productFeatures = productFeatures;
	}

	public String getDirectSellToRegions() {
		return directSellToRegions;
	}

	public void setDirectSellToRegions(String directSellToRegions) {
		this.directSellToRegions = directSellToRegions;
	}

	public String getOpenFoodFactsUrl() {
		return openFoodFactsUrl;
	}

	public void setOpenFoodFactsUrl(String openFoodFactsUrl) {
		this.openFoodFactsUrl = openFoodFactsUrl;
	}

	public String getAbillionReviewUrl() {
		return abillionReviewUrl;
	}

	public void setAbillionReviewUrl(String abillionReviewUrl) {
		this.abillionReviewUrl = abillionReviewUrl;
	}

	public String getBrandDesc() {
		return brandDesc;
	}

	public void setBrandDesc(String brandDesc) {
		this.brandDesc = brandDesc;
	}

	public String getDirectSellUrl() {
		return directSellUrl;
	}

	public void setDirectSellUrl(String directSellUrl) {
		this.directSellUrl = directSellUrl;
	}

	public String getBrandStartYear() {
		return brandStartYear;
	}

	public void setBrandStartYear(String brandStartYear) {
		this.brandStartYear = brandStartYear;
	}

	public String getCouponCode() {
		return couponCode;
	}

	public void setCouponCode(String couponCode) {
		this.couponCode = couponCode;
	}

	public void setIfAffliateProgram(Boolean ifAffliateProgram) {
		this.ifAffliateProgram = ifAffliateProgram;
	}

	public void setAffliateProgramUrl(String affliateProgramUrl) {
		this.affliateProgramUrl = affliateProgramUrl;
	}

	public void setAmazonProgramUrl(String amazonProgramUrl) {
		this.amazonProgramUrl = amazonProgramUrl;
	}

	public Boolean getIfAffliateProgram() {
		return ifAffliateProgram;
	}

	public String getAffliateProgramUrl() {
		return affliateProgramUrl;
	}

	public String getAmazonProgramUrl() {
		return amazonProgramUrl;
	}

	public Short getSortOrder() {
		return sortOrder;
	}

	public void setSortOrder(Short sortOrder) {
		this.sortOrder = sortOrder;
	}

	public Company getBelongedCompany() {
		return belongedCompany;
	}

	public void setBelongedCompany(Company belongedCompany) {
		this.belongedCompany = belongedCompany;
	}

	public String getBrandName() {
		return brandName;
	}

	public void setBrandName(String brandName) {
		this.brandName = brandName;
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

	public Integer getVersion() {
		return version;
	}

	public void setVersion(Integer version) {
		this.version = version;
	}

	public Long getId() {
		return id;
	}

	public void setId(Long id) {
		this.id = id;
	}

	public Boolean getIfVeganBrand() {
		return ifVeganBrand;
	}

	public void setIfVeganBrand(Boolean ifVeganBrand) {
		this.ifVeganBrand = ifVeganBrand;
	}

	public String getDirectDescUrl() {
		return directDescUrl;
	}

	public void setDirectDescUrl(String directDescUrl) {
		this.directDescUrl = directDescUrl;
	}

	public String getNotes() {
		return notes;
	}

	public void setNotes(String notes) {
		this.notes = notes;
	}
}