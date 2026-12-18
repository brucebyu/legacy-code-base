package com.yuveganjmix.entity;

import java.util.List;

import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.Index;
import javax.persistence.OneToMany;
import javax.persistence.Table;
import javax.validation.constraints.NotNull;

import io.jmix.core.metamodel.annotation.Composition;
import io.jmix.core.metamodel.annotation.InstanceName;
import io.jmix.core.metamodel.annotation.JmixEntity;

@JmixEntity
@Table(name = "PROD_CAT_GROUP_NAME", indexes = {
		@Index(name = "IDX_PROD_CAT_GROUP_NAME_UNQ", columnList = "NAME", unique = true) })
@Entity
public class ProdCatGroupName extends BaseEntity {
	@InstanceName
	@Column(name = "NAME", nullable = false)
	@NotNull
	private String name;

	@Column(name = "SORT_ORDER")
	private Short sortOrder;

	@Composition
	@OneToMany(mappedBy = "belongedGroupName")
	private List<ProdCatGroupType> groupTypes;

	@Composition
	@OneToMany(mappedBy = "prodCatGroupName")
	private List<ProductCategory> productCategories;

	@Column(name = "NOTES")
	private String notes;

	public List<ProductCategory> getProductCategories() {
		return productCategories;
	}

	public void setProductCategories(List<ProductCategory> productCategories) {
		this.productCategories = productCategories;
	}

	public List<ProdCatGroupType> getGroupTypes() {
		return groupTypes;
	}

	public void setGroupTypes(List<ProdCatGroupType> groupTypes) {
		this.groupTypes = groupTypes;
	}

	public String getNotes() {
		return notes;
	}

	public void setNotes(String notes) {
		this.notes = notes;
	}

	public Short getSortOrder() {
		return sortOrder;
	}

	public void setSortOrder(Short sortOrder) {
		this.sortOrder = sortOrder;
	}

	public String getName() {
		return name;
	}

	public void setName(String name) {
		this.name = name;
	}
}