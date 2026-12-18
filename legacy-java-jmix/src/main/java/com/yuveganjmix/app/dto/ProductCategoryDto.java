package com.yuveganjmix.app.dto;

import java.util.List;
import java.util.Set;

import com.yuveganjmix.entity.ProductCategory;
import com.yuveganjmix.entity.ProductType;
import com.yuveganjmix.entity.RelatedInfoUrlProdCat;
import com.yuveganjmix.entity.TopLevelSubject;

public class ProductCategoryDto extends AbstractDto{

	public ProductCategoryDto(ProductCategory productCategory){
		this.id = productCategory.getId();
		this.sortOrder = productCategory.getSortOrder();
		this.relatedInfoUrlProdCats = productCategory.getRelatedInfoUrlProdCats();
		this.productCategoryName = productCategory.getProductCategoryName();
		this.productCategoryUrl = productCategory.getPageUrl();
		this.belongedSubject = productCategory.getBelongedSubject();
		this.productTypes = productCategory.getProductTypes();
	}

	private Integer id;

	private Short sortOrder;

	private TopLevelSubject belongedSubject;

	private List<ProductType> productTypes;

	private Set<RelatedInfoUrlProdCat> relatedInfoUrlProdCats;

	private String productCategoryName;


	private String productCategoryUrl;

	public String getProductCategoryUrl() {
		return productCategoryUrl;
	}

	public void setProductCategoryUrl(String productCategoryUrl) {
		this.productCategoryUrl = productCategoryUrl;
	}

	public Integer getId() {
		return id;
	}

	public void setId(Integer id) {
		this.id = id;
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

	public TopLevelSubject getBelongedSubject() {
		return belongedSubject;
	}

	public void setBelongedSubject(TopLevelSubject belongedSubject) {
		this.belongedSubject = belongedSubject;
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

	public String toString() {
		return "ProductCategory{" +
				"id=" + id +
				", name="+productCategoryName+
				", sortOrder=" + sortOrder +
				", belongedSubject=" + belongedSubject.getSubjectName() +
				", productTypes=" + productTypes +
				", relatedInfoUrlProdCats=" + relatedInfoUrlProdCats +
				'}';
	}
}