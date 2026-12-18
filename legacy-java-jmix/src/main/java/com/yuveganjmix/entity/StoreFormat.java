package com.yuveganjmix.entity;

import io.jmix.core.metamodel.datatype.impl.EnumClass;

import javax.annotation.Nullable;

public enum StoreFormat implements EnumClass<Integer> {

	ONLINE(10),
    PHYSICAL(20),
    BOTH(30);

	private Integer id;

	StoreFormat(Integer id) {
		this.id = id;
	}

	public Integer getId() {
		return id;
	}

	@Nullable
	public static StoreFormat fromId(Integer id) {
		for (StoreFormat at : StoreFormat.values()) {
			if (at.getId().equals(id)) {
				return at;
			}
		}
		return null;
	}

	public static String getFormatName(StoreFormat format){
		String formatName = "";
		if(format.getId() ==10){
			formatName = "Online";
		}else if(format.getId() == 20){
			formatName = "Physical";
		}else if(format.getId() == 30){
			formatName = "Physical & Online";
		}
		return formatName;
	}
}