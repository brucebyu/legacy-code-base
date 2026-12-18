package com.yuveganjmix.entity;

import io.jmix.core.metamodel.datatype.impl.EnumClass;

import javax.annotation.Nullable;

public enum CompanyPosition implements EnumClass<Integer> {

	FOUNDER(10),

	COFOUNDER(15),
    CEO(20),
    CTO(30),
    EMPLOYEE(40);

	private Integer id;

	CompanyPosition(Integer id) {
		this.id = id;
	}

	public Integer getId() {
		return id;
	}

	@Nullable
	public static CompanyPosition fromId(Integer id) {
		for (CompanyPosition at : CompanyPosition.values()) {
			if (at.getId().equals(id)) {
				return at;
			}
		}
		return null;
	}
}