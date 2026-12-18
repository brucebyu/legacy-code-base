package com.yuveganjmix.entity;

import java.util.List;

import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.FetchType;
import javax.persistence.Index;
import javax.persistence.JoinColumn;
import javax.persistence.ManyToOne;
import javax.persistence.OneToMany;
import javax.persistence.Table;
import javax.validation.constraints.NotNull;

import io.jmix.core.metamodel.annotation.Composition;
import io.jmix.core.metamodel.annotation.InstanceName;
import io.jmix.core.metamodel.annotation.JmixEntity;

@JmixEntity
@Table(name = "PROD_CAT_GROUP_TYPE", indexes = {
		@Index(name = "IDX_PROD_CAT_GROUP_TYPE_BELONGED_GROUP_NAME", columnList = "BELONGED_GROUP_NAME_ID") })
@Entity
public class ProdCatGroupType extends BaseEntity {
	@InstanceName
	@Column(name = "NAME", nullable = false)
	@NotNull
	private String name;

	@Column(name = "SORT_ORDER")
	private Short sortOrder;

	@JoinColumn(name = "BELONGED_GROUP_NAME_ID", nullable = false)
	@NotNull
	@ManyToOne(fetch = FetchType.LAZY, optional = false)
	private ProdCatGroupName belongedGroupName;

	@Composition
	@OneToMany(mappedBy = "prodCatGroupType")
	private List<Product> products;

	@Column(name = "NOTES")
	private String notes;

	public List<Product> getProducts() {
		return products;
	}

	public void setProducts(List<Product> products) {
		this.products = products;
	}

	public ProdCatGroupName getBelongedGroupName() {
		return belongedGroupName;
	}

	public void setBelongedGroupName(ProdCatGroupName belongedGroupName) {
		this.belongedGroupName = belongedGroupName;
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