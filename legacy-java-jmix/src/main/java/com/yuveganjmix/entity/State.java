package com.yuveganjmix.entity;

import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.FetchType;
import javax.persistence.Id;
import javax.persistence.JoinColumn;
import javax.persistence.ManyToOne;
import javax.persistence.Table;
import javax.validation.constraints.NotNull;

import com.yuveganjmix.app.utils.AppUtils;

import io.jmix.core.metamodel.annotation.InstanceName;
import io.jmix.core.metamodel.annotation.JmixEntity;

@JmixEntity
@Table(name = "states")
@Entity
public class State {
	@Column(name = "id", nullable = false)
	@Id
	private Integer id;

	@InstanceName
	@Column(name = "name", nullable = false)
	@NotNull
	private String name;

	@NotNull
	@JoinColumn(name = "country_id", nullable = false)
	@ManyToOne(fetch = FetchType.LAZY, optional = false)
	private Country countryId;

	@Column(name = "SORT_ORDER", nullable = false)
	private Short sortOrder;

	public Short getSortOrder() {
		return sortOrder;
	}

	public void setSortOrder(Short sortOrder) {
		this.sortOrder = sortOrder;
	}

	public Country getCountryId() {
		return countryId;
	}

	public void setCountryId(Country countryId) {
		this.countryId = countryId;
	}

	public String getName() {
		return name;
	}

	public void setName(String name) {
		this.name = name;
	}

	public Integer getId() {
		return id;
	}

	public void setId(Integer id) {
		this.id = id;
	}

	public String getNameUrl(){
		return AppUtils.convertNameToPath(name);
	}

	public String toString(){
		return this.name+", id: "+ this.id;
	}
}