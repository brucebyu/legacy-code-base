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
@Table(name = "PRODUCT_TYPE",
		indexes = {
			@Index(name = "IDX_PRODUCT_TYPE_BELONGED_PRODUCT_CATEGORY", columnList = "BELONGED_PRODUCT_CATEGORY") },
		uniqueConstraints = {
			@UniqueConstraint(name = "IDX_PRODUCT_TYPE_UNQ", columnNames = { "PRODUCT_TYPE_NAME" }) }
)
//2023/10/10-145937-60a7737d.xml dropped old unq constrain, and add new one for product type name and  belonged category
//since vegan restaurants is in resources and services
//2023/10/18, changed back to original design since product type url should be unique in spring mvc code
@Entity
public class ProductType {

	@Column(name = "ID", nullable = false)
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Integer id;

	@InstanceName
	@Column(name = "PRODUCT_TYPE_NAME", nullable = false)
	@NotNull
	private String productTypeName;

	@NotNull
	@OnDeleteInverse(DeletePolicy.CASCADE)
	@JoinColumn(name = "BELONGED_PRODUCT_CATEGORY", nullable = false)
	@ManyToOne(fetch = FetchType.LAZY, optional = false)
	private ProductCategory belongedProductCategory;

	@Composition
	@OneToMany(mappedBy = "belongedProductType")
	private List<Product> products;

	@Composition
	@OneToMany(mappedBy = "belongedProductType")
	private Set<RelatedInfoUrlProdType> relatedInfoUrlProdTypes;

	@Column(name = "SORT_ORDER")
	private Short sortOrder;

	@Column(name = "PROD_TYPE_USE", nullable = false)
	private Integer prodTypeUse;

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

	@Column(name = "TYPE_DESC", nullable = false)
	private String typeDesc;

	public String getTypeDesc() {
		return typeDesc;
	}

	public void setTypeDesc(String desc) {
		this.typeDesc = desc;
	}

	public String getPageUrl() {
		return pageUrl;
	}

	public void setPageUrl(String pageUrl) {
		this.pageUrl = pageUrl;
	}

	public Set<RelatedInfoUrlProdType> getRelatedInfoUrlProdTypes() {
		return relatedInfoUrlProdTypes;
	}

	public void setRelatedInfoUrlProdTypes(Set<RelatedInfoUrlProdType> relatedInfoUrlProdTypes) {
		this.relatedInfoUrlProdTypes = relatedInfoUrlProdTypes;
	}

	public List<Product> getProducts() {
		return products;
	}

	public void setProducts(List<Product> products) {
		this.products = products;
	}

	public Short getSortOrder() {
		return sortOrder;
	}

	public void setSortOrder(Short sortOrder) {
		this.sortOrder = sortOrder;
	}

	public ProductCategory getBelongedProductCategory() {
		return belongedProductCategory;
	}

	public void setBelongedProductCategory(ProductCategory belongedProductCategory) {
		this.belongedProductCategory = belongedProductCategory;
	}

	public String getProductTypeName() {
		return productTypeName;
	}

	public void setProductTypeName(String productTypeName) {
		this.productTypeName = productTypeName;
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
	public ProdTypeUse getProdTypeUse() {

		return prodTypeUse == null ? null : ProdTypeUse.fromId(prodTypeUse);
	}

	public void setProdTypeUse(ProdTypeUse prodTypeUse) {

		this.prodTypeUse = prodTypeUse == null ? null: prodTypeUse.getId();
	}

}