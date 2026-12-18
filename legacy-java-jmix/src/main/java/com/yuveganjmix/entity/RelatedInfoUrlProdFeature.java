package com.yuveganjmix.entity;

import javax.persistence.DiscriminatorValue;
import javax.persistence.Entity;
import javax.persistence.FetchType;
import javax.persistence.JoinColumn;
import javax.persistence.ManyToOne;

import io.jmix.core.metamodel.annotation.JmixEntity;

@DiscriminatorValue("RelatedInfoUrlProdFeature")
@JmixEntity
@Entity
public class RelatedInfoUrlProdFeature extends RelatedInfoUrl {
	@JoinColumn(name = "BELONGED_PRODUCT_FEATURE_ID")
	@ManyToOne(fetch = FetchType.LAZY)
	private ProductFeature belongedProductFeature;

	public ProductFeature getBelongedProductFeature() {
		return belongedProductFeature;
	}

	public void setBelongedProductFeature(ProductFeature belongedProductFeature) {
		this.belongedProductFeature = belongedProductFeature;
	}
}