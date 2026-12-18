package com.yuveganjmix.app.utils;

import javax.annotation.Nullable;

import io.jmix.core.metamodel.datatype.impl.EnumClass;

public enum CityVeganBizCatEnum  implements EnumClass<String> {

	City_Vegan_Cat_Animals("Animals"),
	City_Vegan_Cat_Veganism("Veganism"),
	City_Vegan_Cat_Environment("Environment"),
	City_Vegan_Cat_Health("Health"),
	City_Vegan_Cat_Farms("Farms"),
	City_Vegan_Cat_Eats("Eats"),
	City_Vegan_Cat_Shops("Shops"),
	City_Vegan_Cat_Events("Events"),
	City_Vegan_Cat_Hotels("Hotels"),
	City_Vegan_Cat_Products("Products"),
	City_Vegan_Cat_Services("Services")

	;
	private final String id;

	CityVeganBizCatEnum(String id) {
		this.id = id;
	}

	public String getId() {
		return id;
	}

	@Nullable
	public static CityVeganBizCatEnum fromId(String id) {
		for (CityVeganBizCatEnum at : CityVeganBizCatEnum.values()) {
			if (at.getId().equalsIgnoreCase(id)) {
				return at;
			}
		}
		return null;
	}
}
