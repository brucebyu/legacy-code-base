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
import javax.validation.constraints.NotNull;

import org.springframework.data.annotation.CreatedBy;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.annotation.LastModifiedBy;
import org.springframework.data.annotation.LastModifiedDate;

import io.jmix.core.metamodel.annotation.Composition;
import io.jmix.core.metamodel.annotation.InstanceName;
import io.jmix.core.metamodel.annotation.JmixEntity;

@JmixEntity
@Table(name = "PRODUCT", indexes = { @Index(name = "IDX_PRODUCT_BELONGED_BRAND", columnList = "BELONGED_BRAND_ID"),
		@Index(name = "IDX_PRODUCT_BELONGED_PRODUCT_TYPE", columnList = "BELONGED_PRODUCT_TYPE_ID"),
		@Index(name = "IDX_PRODUCT_PROD_CAT_GROUP_TYPE", columnList = "PROD_CAT_GROUP_TYPE_ID"),
		@Index(name = "IDX_PRODUCT_UNQ", columnList = "PRODUCT_NAME,BELONGED_BRAND_ID", unique = true)
})
@Entity
public class Product {
	@Column(name = "ID", nullable = false)
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Long id;

	@InstanceName
	@Column(name = "PRODUCT_NAME", nullable = false, length = 355)
	@NotNull
	private String productName;

	@JoinColumn(name = "BELONGED_BRAND_ID")
	@ManyToOne(fetch = FetchType.LAZY)
	private Brand belongedBrand;

	@NotNull
	@JoinColumn(name = "BELONGED_PRODUCT_TYPE_ID", nullable = false)
	@ManyToOne(fetch = FetchType.LAZY, optional = false)
	private ProductType belongedProductType;

	@Column(name = "OPEN_FOOD_FACTS_URL", length = 355)
	private String openFoodFactsUrl;

	@JoinColumn(name = "PROD_CAT_GROUP_TYPE_ID")
	@ManyToOne(fetch = FetchType.LAZY)
	private ProdCatGroupType prodCatGroupType;

	@Column(name = "ABILLION_REVIEW_URL", length = 355)
	private String abillionReviewUrl;

	@Column(name = "DIRECT_DESC_URL", length = 455)
	private String directDescUrl;

	@Column(name = "DIRECT_SELL_URL", length = 655)
	private String directSellUrl;

	@Column(name = "DIRECT_SELL_URL_2", length = 455)
	private String directSellUrl2;

	@Column(name = "AMAZON_URL", length = 767)
	private String amazonUrl;

	@Column(name = "AMAZON_CA_URL", length = 767)
	private String amazonCaUrl;

	@Column(name = "AMAZON_UK_URL", length = 767)
	private String amazonUkUrl;

	@Column(name = "AMAZON_AUS_URL", length = 767)
	private String amazonAusUrl;

	@Column(name = "SORT_ORDER")
	private Integer sortOrder;

	@Composition
	@OneToMany(mappedBy = "product")
	private List<ProductHasProductFeature> productFeatures;

	@Composition
	@OneToMany(mappedBy = "product")
	private List<StoreCarryProduct> storeSellUrls;

	@Column(name = "NOTES")
	private String notes;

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

	public String getPageUrl() {
		return pageUrl;
	}

	public void setPageUrl(String pageUrl) {
		this.pageUrl = pageUrl;
	}

	public ProdCatGroupType getProdCatGroupType() {
		return prodCatGroupType;
	}

	public void setProdCatGroupType(ProdCatGroupType prodCatGroupType) {
		this.prodCatGroupType = prodCatGroupType;
	}

	public String getNotes() {
		return notes;
	}

	public void setNotes(String notes) {
		this.notes = notes;
	}

	public String getDirectSellUrl2() {
		return directSellUrl2;
	}

	public void setDirectSellUrl2(String directSellUrl2) {
		this.directSellUrl2 = directSellUrl2;
	}

	public String getDirectDescUrl() {
		return directDescUrl;
	}

	public void setDirectDescUrl(String directDescUrl) {
		this.directDescUrl = directDescUrl;
	}

	public String getAbillionReviewUrl() {
		return abillionReviewUrl;
	}

	public void setAbillionReviewUrl(String abillionReviewUrl) {
		this.abillionReviewUrl = abillionReviewUrl;
	}

	public List<StoreCarryProduct> getStoreSellUrls() {
		return storeSellUrls;
	}

	public void setStoreSellUrls(List<StoreCarryProduct> storeSellUrls) {
		this.storeSellUrls = storeSellUrls;
	}

	public List<ProductHasProductFeature> getProductFeatures() {
		return productFeatures;
	}

	public void setProductFeatures(List<ProductHasProductFeature> productFeatures) {
		this.productFeatures = productFeatures;
	}

	public String getAmazonAusUrl() {
		return amazonAusUrl;
	}

	public void setAmazonAusUrl(String amazonAusUrl) {
		this.amazonAusUrl = amazonAusUrl;
	}

	public String getAmazonUkUrl() {
		return amazonUkUrl;
	}

	public void setAmazonUkUrl(String amazonUkUrl) {
		this.amazonUkUrl = amazonUkUrl;
	}

	public String getAmazonCaUrl() {
		return amazonCaUrl;
	}

	public void setAmazonCaUrl(String amazonCaUrl) {
		this.amazonCaUrl = amazonCaUrl;
	}

	public String getOpenFoodFactsUrl() {
		return openFoodFactsUrl;
	}

	public void setOpenFoodFactsUrl(String openFoodFactsUrl) {
		this.openFoodFactsUrl = openFoodFactsUrl;
	}

	public String getAmazonUrl() {
		return amazonUrl;
	}

	public void setAmazonUrl(String amazonUrl) {
		this.amazonUrl = amazonUrl;
	}

	public String getDirectSellUrl() {
		return directSellUrl;
	}

	public void setDirectSellUrl(String directSellUrl) {
		this.directSellUrl = directSellUrl;
	}

	public Integer getSortOrder() {
		return sortOrder;
	}

	public void setSortOrder(Integer sortOrder) {
		this.sortOrder = sortOrder;
	}

	public ProductType getBelongedProductType() {
		return belongedProductType;
	}

	public void setBelongedProductType(ProductType belongedProductType) {
		this.belongedProductType = belongedProductType;
	}

	public Brand getBelongedBrand() {
		return belongedBrand;
	}

	public void setBelongedBrand(Brand belongedBrand) {
		this.belongedBrand = belongedBrand;
	}

	public String getProductName() {
		return productName;
	}

	public void setProductName(String productName) {
		this.productName = productName;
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

	public Long getId() {
		return id;
	}

	public void setId(Long id) {
		this.id = id;
	}
}