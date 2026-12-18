package com.yuveganjmix.app.utils;

import io.jmix.core.metamodel.datatype.impl.EnumClass;

import javax.annotation.Nullable;

import org.slf4j.Logger;

public enum  PageTextEnum implements EnumClass<String> {

	SiteDefaultThumbNailUrl("com.yuveganjmix.app.pages.default/thumbnailUrl"),

	IndexTitle("com.yuveganjmix.app.pages.index/title"),
	IndexDesc("com.yuveganjmix.app.pages.index/desc"),

	AboutTitle("com.yuveganjmix.app.pages.about/title"),
	AboutDesc("com.yuveganjmix.app.pages.about/desc"),

	FoodTitle("com.yuveganjmix.app.pages.food/title"),
	FoodDesc("com.yuveganjmix.app.pages.food/desc"),

	LifestyleTitle("com.yuveganjmix.app.pages.lifestyle/title"),
	LifestyleDesc("com.yuveganjmix.app.pages.lifestyle/desc"),

	ResourcesTitle("com.yuveganjmix.app.pages.resources/title"),
	ResourcesDesc("com.yuveganjmix.app.pages.resources/desc"),

	PostsTitle("com.yuveganjmix.app.pages.posts/title"),
	PostsDesc("com.yuveganjmix.app.pages.posts/desc"),

	ServicesTitle("com.yuveganjmix.app.pages.services/title"),
	ServicesDesc("com.yuveganjmix.app.pages.services/desc"),

	WorldTitle("com.yuveganjmix.app.pages.world/title"),
	WorldDesc("com.yuveganjmix.app.pages.world/desc"),

	Animals("com.yuveganjmix.app.pages.city/animals"),
	Veganism("com.yuveganjmix.app.pages.city/veganism"),
	Environment("com.yuveganjmix.app.pages.city/environment"),
	Health("com.yuveganjmix.app.pages.city/health"),
	Events("com.yuveganjmix.app.pages.city/events"),
	Eats("com.yuveganjmix.app.pages.city/eats"),
	Shops("com.yuveganjmix.app.pages.city/shops"),
	Services("com.yuveganjmix.app.pages.city/services"),

	Products("com.yuveganjmix.app.pages.city/products"),
	Hotels("com.yuveganjmix.app.pages.city/hotels"),
	Farms("com.yuveganjmix.app.pages.city/farms"),

	OrgDisclaimer("com.yuveganjmix.app.pages.orgs/disclaimer"),
	ProductDisclaimer("com.yuveganjmix.app.pages.products/disclaimer")

	;

	private final String id;

	PageTextEnum(String id) {
		this.id = id;
	}

	public String getId() {
		return id;
	}

	@Nullable
	public static PageTextEnum fromId(String id) {
		for (PageTextEnum at : PageTextEnum.values()) {
			if (at.getId().equals(id)) {
				return at;
			}
		}
		return null;
	}

	public static PageTextEnum fromPageNameWithElementName(String name){
		for (PageTextEnum at : PageTextEnum.values()) {
			if(at.name().equalsIgnoreCase(name)){
				return at;
			}
		}
		throw new RuntimeException("Can not find PageTextEnum class for given name: "+ name);
	}
}