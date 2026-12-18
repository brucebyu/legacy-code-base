package com.yuveganjmix.entity;

import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.Table;
import javax.validation.constraints.NotNull;

import io.jmix.core.metamodel.annotation.InstanceName;
import io.jmix.core.metamodel.annotation.JmixEntity;

@JmixEntity
@Table(name = "PAGE_SUB_TITLE")
@Entity
public class PageSubTitle extends BaseEntity {
	@InstanceName
	@Column(name = "NAME", nullable = false, length = 125)
	@NotNull
	private String name;

	@NotNull
	@Column(name = "SORT_ORDER", nullable = false)
	private Integer sortOrder;

	public void setSortOrder(Integer sortOrder) {
		this.sortOrder = sortOrder;
	}

	public Integer getSortOrder() {
		return sortOrder;
	}

	public String getName() {
		return name;
	}

	public void setName(String name) {
		this.name = name;
	}
}