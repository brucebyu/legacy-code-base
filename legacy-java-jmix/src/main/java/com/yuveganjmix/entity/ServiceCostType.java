package com.yuveganjmix.entity;

import io.jmix.core.metamodel.datatype.impl.EnumClass;

import javax.annotation.Nullable;

public enum ServiceCostType implements EnumClass<Integer> {

	Free(100),
    Paid(200),
    FreeAndPaid(300),
	UNKNOWN(400);

	private Integer id;

	ServiceCostType(Integer id) {
		this.id = id;
	}

	public Integer getId() {
		return id;
	}

	@Nullable
	public static ServiceCostType fromId(Integer id) {
		for (ServiceCostType at : ServiceCostType.values()) {
			if (at.getId().equals(id)) {
				return at;
			}
		}
		return null;
	}
}