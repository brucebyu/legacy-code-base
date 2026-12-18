package com.yuveganjmix.entity;

import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.Id;
import javax.persistence.Table;
import javax.validation.constraints.NotNull;

import com.yuveganjmix.app.utils.AppUtils;

import io.jmix.core.entity.annotation.JmixGeneratedValue;
import io.jmix.core.metamodel.annotation.InstanceName;
import io.jmix.core.metamodel.annotation.JmixEntity;

@JmixEntity
@Table(name = "countries")
@Entity
public class Country {
	@JmixGeneratedValue
	@Column(name = "id", nullable = false)
	@Id
	private Integer id;

	@Column(name = "iso2", length = 2)
	private String shortname;

	@InstanceName
	@Column(name = "name", nullable = false, length = 100)
	@NotNull
	private String name;

	@Column(name = "phonecode")
	private String phonecode;

	@Column(name = "SORT_ORDER", nullable = false)
	private Short sortOrder;

	@Column(name = "region")
	private String region;

	@Column(name = "subregion")
	private String subRegion;

	@Column(name = "emoji")
	private String emoji;

	@Column(name = "emojiU")
	private String emojiU;

	public String getSubRegion() {
		return subRegion;
	}

	public void setSubRegion(String subRegion) {
		this.subRegion = subRegion;
	}

	public String getRegion() {
		return region;
	}

	public void setRegion(String region) {
		this.region = region;
	}
	public Short getSortOrder() {
		return sortOrder;
	}

	public void setSortOrder(Short sortOrder) {
		this.sortOrder = sortOrder;
	}

	public void setPhonecode(String phonecode) {
		this.phonecode = phonecode;
	}

	public String getPhonecode() {
		return phonecode;
	}

	public String getName() {
		return name;
	}

	public void setName(String name) {
		this.name = name;
	}

	public String getShortname() {
		return shortname;
	}

	public void setShortname(String shortname) {
		this.shortname = shortname;
	}

	public Integer getId() {
		return id;
	}

	public void setId(Integer id) {
		this.id = id;
	}

	public String getNameUrl(){
		return AppUtils.convertNameToPath(name);
	}

	public String getEmoji() {
		return emoji;
	}

	public void setEmoji(String emoji) {
		this.emoji = emoji;
	}

	public String getEmojiU() {
		return emojiU;
	}

	public void setEmojiU(String emojiU) {
		this.emojiU = emojiU;
	}
}