package com.yuveganjmix.entity;

import io.jmix.core.metamodel.datatype.impl.EnumClass;

import javax.annotation.Nullable;

public enum ProductFeatureType implements EnumClass<Integer> {

	GENERAL(10),
    FOOD(100),
    LIFE_STYLE(10000);

	private Integer id;

	ProductFeatureType(Integer id) {
		this.id = id;
	}

	public Integer getId() {
		return id;
	}

	@Nullable
	public static ProductFeatureType fromId(Integer id) {
		for (ProductFeatureType at : ProductFeatureType.values()) {
			if (at.getId().equals(id)) {
				return at;
			}
		}
		return null;
	}
}