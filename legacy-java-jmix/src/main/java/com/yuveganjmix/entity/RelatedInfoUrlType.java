package com.yuveganjmix.entity;

import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.Table;
import javax.validation.constraints.NotNull;

import io.jmix.core.metamodel.annotation.InstanceName;
import io.jmix.core.metamodel.annotation.JmixEntity;

@JmixEntity
@Table(name = "RELATED_INFO_URL_TYPE")
@Entity
public class RelatedInfoUrlType extends BaseEntity {
	@InstanceName
	@Column(name = "NAME", nullable = false, length = 75)
	@NotNull
	private String name;

	@NotNull
	@Column(name = "SORT_ORDER", nullable = false)
	private Short sortOrder;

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