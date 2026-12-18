package com.yuveganjmix.entity;

import java.util.Set;

import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.Index;
import javax.persistence.OneToMany;
import javax.persistence.Table;
import javax.validation.constraints.NotNull;

import io.jmix.core.metamodel.annotation.Composition;
import io.jmix.core.metamodel.annotation.InstanceName;
import io.jmix.core.metamodel.annotation.JmixEntity;

@JmixEntity
@Table(name = "PRODUCT_FEATURE", indexes = {
		@Index(name = "IDX_PRODUCT_FEATURE_UNQ", columnList = "FEATURE_NAME", unique = true) })
@Entity
public class ProductFeature {
	@Column(name = "ID", nullable = false)
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Integer id;

	@NotNull
	@InstanceName
	@Column(name = "FEATURE_NAME", nullable = false)
	private String featureName;

	@Column(name = "SORT_ORDER")
	private Integer sortOrder;

	@Column(name = "FEATURE_TYPE", nullable = false)
	@NotNull
	private Integer featureType;

	@Composition
	@OneToMany(mappedBy = "belongedProductFeature")
	private Set<RelatedInfoUrlProdFeature> relatedInfoUrlProdFeature;

	public Set<RelatedInfoUrlProdFeature> getRelatedInfoUrlProdFeature() {
		return relatedInfoUrlProdFeature;
	}

	public void setRelatedInfoUrlProdFeature(Set<RelatedInfoUrlProdFeature> relatedInfoUrlProdFeature) {
		this.relatedInfoUrlProdFeature = relatedInfoUrlProdFeature;
	}

	public ProductFeatureType getFeatureType() {
		return featureType == null ? null : ProductFeatureType.fromId(featureType);
	}

	public void setFeatureType(ProductFeatureType featureType) {
		this.featureType = featureType == null ? null : featureType.getId();
	}

	public Integer getSortOrder() {
		return sortOrder;
	}

	public void setSortOrder(Integer sortOrder) {
		this.sortOrder = sortOrder;
	}

	public String getFeatureName() {
		return featureName;
	}

	public void setFeatureName(String featureName) {
		this.featureName = featureName;
	}

	public Integer getId() {
		return id;
	}

	public void setId(Integer id) {
		this.id = id;
	}
}