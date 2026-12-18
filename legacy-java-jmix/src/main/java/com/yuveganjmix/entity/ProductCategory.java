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
import javax.persistence.UniqueConstraint;
import javax.persistence.Version;
import javax.validation.constraints.NotNull;

import org.springframework.data.annotation.CreatedBy;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.annotation.LastModifiedBy;
import org.springframework.data.annotation.LastModifiedDate;

import io.jmix.core.DeletePolicy;
import io.jmix.core.entity.annotation.OnDeleteInverse;
import io.jmix.core.metamodel.annotation.Composition;
import io.jmix.core.metamodel.annotation.InstanceName;
import io.jmix.core.metamodel.annotation.JmixEntity;

@JmixEntity
@Table(name = "PRODUCT_CATEGORY",
		indexes = {
		@Index(name = "IDX_PRODUCT_CATEGORY_BELONGED_SUBJECT", columnList = "BELONGED_SUBJECT_ID"),
		@Index(name = "IDX_PRODUCT_CATEGORY_PROD_CAT_GROUP_NAME", columnList = "PROD_CAT_GROUP_NAME_ID") },
		uniqueConstraints = {
		@UniqueConstraint(name = "IDX_PRODUCT_CATEGORY_UNQ", columnNames = { "PRODUCT_CATEGORY_NAME" }) })
//2023/10/10-145937-60a7737d.xml dropped old unq constrain, and add new one for product category name and  belonged subject
//since vegan travel is in resources and services subjects
//2023/10/18 changed back sicnce product cat should be unique in spring mvc code
@Entity
public class ProductCategory {

	@Column(name = "ID", nullable = false)
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Integer id;

	@InstanceName
	@Column(name = "PRODUCT_CATEGORY_NAME", nullable = false)
	@NotNull
	private String productCategoryName;

	@OnDeleteInverse(DeletePolicy.UNLINK)
	@JoinColumn(name = "BELONGED_SUBJECT_ID")
	@ManyToOne(fetch = FetchType.LAZY)
	private TopLevelSubject belongedSubject;

	@JoinColumn(name = "PROD_CAT_GROUP_NAME_ID")
	@ManyToOne(fetch = FetchType.LAZY)
	private ProdCatGroupName prodCatGroupName;

	@Composition
	@OneToMany(mappedBy = "belongedProdCat")
	private Set<RelatedInfoUrlProdCat> relatedInfoUrlProdCats;

	@Composition
	@OneToMany(mappedBy = "belongedProductCategory")
	private List<ProductType> productTypes;

	@Column(name = "SORT_ORDER")
	private Short sortOrder;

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

	public List<ProductType> getProductTypes() {
		return productTypes;
	}

	public void setProductTypes(List<ProductType> productTypes) {
		this.productTypes = productTypes;
	}

	public Set<RelatedInfoUrlProdCat> getRelatedInfoUrlProdCats() {
		return relatedInfoUrlProdCats;
	}

	public void setRelatedInfoUrlProdCats(Set<RelatedInfoUrlProdCat> relatedInfoUrlProdCats) {
		this.relatedInfoUrlProdCats = relatedInfoUrlProdCats;
	}

	public ProdCatGroupName getProdCatGroupName() {
		return prodCatGroupName;
	}

	public void setProdCatGroupName(ProdCatGroupName prodCatGroupName) {
		this.prodCatGroupName = prodCatGroupName;
	}

	public TopLevelSubject getBelongedSubject() {
		return belongedSubject;
	}

	public void setBelongedSubject(TopLevelSubject belongedSubject) {
		this.belongedSubject = belongedSubject;
	}

	public String getProductCategoryName() {
		return productCategoryName;
	}

	public void setProductCategoryName(String productCategoryName) {
		this.productCategoryName = productCategoryName;
	}

	public Short getSortOrder() {
		return sortOrder;
	}

	public void setSortOrder(Short sortOrder) {
		this.sortOrder = sortOrder;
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
}