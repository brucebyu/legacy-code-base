package com.yuveganjmix.app.dto;

import java.util.Set;
import java.text.SimpleDateFormat;

import com.yuveganjmix.entity.ProdTypeUse;
import com.yuveganjmix.entity.ProductCategory;
import com.yuveganjmix.entity.ProductType;
import com.yuveganjmix.entity.RelatedInfoUrlProdType;

public class ProductTypeDto extends AbstractDto{
	public final Integer id; //blog entry hero photo name use pattern: post + id
	public final String productTypeName;

	public final String belongedSubject;
	public final String typeDesc;

	public final String belongedProductCategoryName;
	public final Integer belongedProductCategoryId;

	//used for blog entry
	public final String productCategoryUrl;

	public final ProdTypeUse prodTypeUse;

	public final Integer sortOrder;

	public String publishDate;

	public final Set<RelatedInfoUrlProdType> relatedInfoUrlProdTypes;

	public ProductTypeDto(ProductType productType){
		this.id = productType.getId();
		this.productTypeName = productType.getProductTypeName();

		this.belongedProductCategoryName = productType.getBelongedProductCategory().getProductCategoryName();
		this.belongedProductCategoryId = productType.getBelongedProductCategory().getId();

		this.sortOrder = Integer.valueOf(productType.getSortOrder());

		this.relatedInfoUrlProdTypes = productType.getRelatedInfoUrlProdTypes();
		this.prodTypeUse=productType.getProdTypeUse();

		this.publishDate = new SimpleDateFormat("MMMM d, yyyy").format(productType.getCreatedDate());

		//currently only for Posts cat and types page url
		this.setPageUrl(productType.getPageUrl());
		this.productCategoryUrl=productType.getBelongedProductCategory().getPageUrl();

		this.belongedSubject=productType.getBelongedProductCategory().getBelongedSubject().getSubjectName();
		this.typeDesc=productType.getTypeDesc();
	}

}
