package com.yuveganjmix.entity;

import io.jmix.core.metamodel.datatype.impl.EnumClass;

import javax.annotation.Nullable;

public enum SitePageType implements EnumClass<Integer> {

	Page(10),
    Category(20),
    Type(30),
    Product(40),
    Entity(50);

	private Integer id;

	SitePageType(Integer id) {
		this.id = id;
	}

	public Integer getId() {
		return id;
	}

	@Nullable
	public static SitePageType fromId(Integer id) {
		for (SitePageType at : SitePageType.values()) {
			if (at.getId().equals(id)) {
				return at;
			}
		}
		return null;
	}
}