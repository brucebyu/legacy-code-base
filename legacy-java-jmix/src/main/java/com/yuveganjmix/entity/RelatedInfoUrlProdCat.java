package com.yuveganjmix.entity;

import javax.persistence.DiscriminatorValue;
import javax.persistence.Entity;
import javax.persistence.FetchType;
import javax.persistence.JoinColumn;
import javax.persistence.ManyToOne;

import io.jmix.core.metamodel.annotation.JmixEntity;

@JmixEntity
@Entity
@DiscriminatorValue("RelatedInfoUrlProdCat")
public class RelatedInfoUrlProdCat extends RelatedInfoUrl {
	@JoinColumn(name = "BELONGED_PROD_CATE_ID")
	@ManyToOne(fetch = FetchType.LAZY)
	private ProductCategory belongedProdCat;

	public ProductCategory getBelongedProdCat() {
		return belongedProdCat;
	}

	public void setBelongedProdCat(ProductCategory belongedProdCat) {
		this.belongedProdCat = belongedProdCat;
	}
}