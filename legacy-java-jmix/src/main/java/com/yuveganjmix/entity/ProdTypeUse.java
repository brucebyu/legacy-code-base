package com.yuveganjmix.entity;

import io.jmix.core.metamodel.datatype.impl.EnumClass;

import javax.annotation.Nullable;

public enum ProdTypeUse implements EnumClass<Integer> {

	PRODUCT_TYPE(10),
	SERVICE_TYPE(15),
	WORLD_TYPE_USE(18),
	RESOURCES_ENTITY(20),
	RESOURCES_LINK(30),
	POSTS_LINK(40),
    NEWS_TYPE(50);

	private Integer id;

	ProdTypeUse(Integer id) {
		this.id = id;
	}

	public Integer getId() {
		return id;
	}

	@Nullable
	public static ProdTypeUse fromId(Integer id) {
		for (ProdTypeUse at : ProdTypeUse.values()) {
			if (at.getId().equals(id)) {
				return at;
			}
		}
		return null;
	}
}