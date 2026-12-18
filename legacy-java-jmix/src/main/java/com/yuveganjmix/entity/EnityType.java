package com.yuveganjmix.entity;

import io.jmix.core.metamodel.datatype.impl.EnumClass;

import javax.annotation.Nullable;

public enum EnityType implements EnumClass<Integer> {

	ORGANIZATION(10),
	COMMUNITY(15),
	//enterprise can not be displayed with current resources for company coding, will not be used.
	ENTERPRISE(16),
    MANUFACTURE(20),
    SERVICE(30),
    FARM(40),

    STORE(50),
    EVENT(60),
    GROUP(70),
    DISTRIBUTOR(80),
	ACCOMMODATION(90);

	private Integer id;

	EnityType(Integer id) {
		this.id = id;
	}

	public Integer getId() {
		return id;
	}

	@Nullable
	public static EnityType fromId(Integer id) {
		for (EnityType at : EnityType.values()) {
			if (at.getId().equals(id)) {
				return at;
			}
		}
		return null;
	}
}