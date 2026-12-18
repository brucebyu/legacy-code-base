package com.yuveganjmix.app.utils;

import com.google.common.base.Objects;

public class AppObject {
	private String name="";

	private String value1="";
	private String value2="";
	private String value3="";

	private Integer sortOrder=100;

	public AppObject(){

	}

	public AppObject(String name, String value){
		this.name=name;
		this.value1 = value;
	}

	public AppObject(String name, String value, Integer sortOrder){
		this.name=name;
		this.value1 = value;
		if(sortOrder != null){
			this.sortOrder = sortOrder;
		}
	}

	public AppObject(String name, String value1, String value2) {
		this.name = name;
		this.value1 = value1;
		this.value2 = value2;
	}

	public AppObject(String name, String value1, String value2, Integer sortOrder) {
		this.name = name;
		this.value1 = value1;
		this.value2 = value2;
		if(sortOrder != null){
			this.sortOrder = sortOrder;
		}
	}

	public AppObject(String name, String value1, String value2, String value3) {
		this.name = name;
		this.value1 = value1;
		this.value2 = value2;
		this.value3 = value3;
	}

	public AppObject(String name, String value1, String value2, String value3, Integer sortOrder) {
		this.name = name;
		this.value1 = value1;
		this.value2 = value2;
		this.value3 = value3;
		if(sortOrder != null){
			this.sortOrder = sortOrder;
		}
	}

	public String getName() {
		return name;
	}

	public void setName(String name) {
		this.name = name;
	}

	public String getValue1() {
		return value1;
	}

	public void setValue1(String value1) {
		this.value1 = value1;
	}

	public String getValue2() {
		return value2;
	}

	public void setValue2(String value2) {
		this.value2 = value2;
	}
	public String getValue3() {
		return value3;
	}

	public void setValue3(String value3) {
		this.value3 = value3;
	}

	public Integer getSortOrder() {
		return sortOrder;
	}

	public void setSortOrder(Integer sortOrder) {
		this.sortOrder = sortOrder;
	}

	@Override
	public boolean equals(Object o) {
		if (this == o)
			return true;
		if (o == null || getClass() != o.getClass())
			return false;
		AppObject appObject = (AppObject) o;
		return Objects.equal(name, appObject.name) && Objects.equal(value1, appObject.value1) && Objects.equal(value2,
				appObject.value2) && Objects.equal(value3, appObject.value3) && Objects.equal(sortOrder, appObject.sortOrder) ;
	}

	@Override
	public int hashCode() {
		return Objects.hashCode(name, value1, value2, value3, sortOrder);
	}
}
