package com.yuveganjmix.entity;

import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.Index;
import javax.persistence.Table;
import javax.persistence.UniqueConstraint;
import javax.validation.constraints.NotNull;

import io.jmix.core.metamodel.annotation.InstanceName;
import io.jmix.core.metamodel.annotation.JmixEntity;

@JmixEntity
@Table(name = "ORG_CAT",
		uniqueConstraints = {
				@UniqueConstraint(name = "IDX_ORG_CAT_UNQ", columnNames = { "NAME" }) }
)
@Entity
public class OrgCat extends BaseEntity {
	@InstanceName
	@Column(name = "NAME", length = 75, nullable = false)
	@NotNull
	private String name;

	@Column(name = "SORT_ORDER")
	private Short sortOrder;

	@NotNull
	@Column(name = "ENTITY_TYPE", nullable = false)
	private Integer entityType;

	public EnityType getEntityType() {
		return entityType == null ? null : EnityType.fromId(entityType);
	}

	public void setEntityType(EnityType entityType) {
		this.entityType = entityType == null ? null : entityType.getId();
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