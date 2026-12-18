package com.yuveganjmix.entity;

import javax.persistence.DiscriminatorValue;
import javax.persistence.Entity;
import javax.persistence.FetchType;
import javax.persistence.JoinColumn;
import javax.persistence.ManyToOne;

import io.jmix.core.metamodel.annotation.JmixEntity;

@JmixEntity
@Entity
@DiscriminatorValue("RelatedInfoUrlProdType")
public class RelatedInfoUrlProdType extends RelatedInfoUrl {
	@JoinColumn(name = "BELONGED_PRODUCT_TYPE_ID")
	@ManyToOne(fetch = FetchType.LAZY)
	private ProductType belongedProductType;

	public ProductType getBelongedProductType() {
		return belongedProductType;
	}

	public void setBelongedProductType(ProductType belongedProductType) {
		this.belongedProductType = belongedProductType;
	}
}