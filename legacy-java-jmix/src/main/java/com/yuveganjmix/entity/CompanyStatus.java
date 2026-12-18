package com.yuveganjmix.entity;

import io.jmix.core.metamodel.datatype.impl.EnumClass;

import javax.annotation.Nullable;

public enum CompanyStatus implements EnumClass<Integer> {

	ACTIVE(10),
    INACTIVE(20),
    CLOSED(30),

	DONOT_SHOWN(40);

	private final Integer id;

	CompanyStatus(Integer id) {
		this.id = id;
	}

	public Integer getId() {
		return id;
	}

	@Nullable
	public static CompanyStatus fromId(Integer id) {
		for (CompanyStatus at : CompanyStatus.values()) {
			if (at.getId().equals(id)) {
				return at;
			}
		}
		return null;
	}
}