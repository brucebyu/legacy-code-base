package com.yuveganjmix.entity;

import java.util.Date;

import javax.persistence.Column;
import javax.persistence.DiscriminatorColumn;
import javax.persistence.DiscriminatorType;
import javax.persistence.DiscriminatorValue;
import javax.persistence.Entity;
import javax.persistence.FetchType;
import javax.persistence.Index;
import javax.persistence.Inheritance;
import javax.persistence.InheritanceType;
import javax.persistence.JoinColumn;
import javax.persistence.ManyToOne;
import javax.persistence.Table;
import javax.persistence.Temporal;
import javax.persistence.TemporalType;
import javax.persistence.UniqueConstraint;
import javax.validation.constraints.NotNull;

import io.jmix.core.metamodel.annotation.InstanceName;
import io.jmix.core.metamodel.annotation.JmixEntity;

@JmixEntity
@Table(name = "RELATED_INFO_URL",
		indexes = {
			@Index(name = "IDX_RELATED_INFO_URL_BELONGED_PROD_CATE", columnList = "BELONGED_PROD_CATE_ID"),
			@Index(name = "IDX_RELATED_INFO_URL_BELONGED_PRODUCT_TYPE", columnList = "BELONGED_PRODUCT_TYPE_ID"),
			@Index(name = "IDX_RELATED_INFO_URL_BELONGED_TOP_SUBJECT", columnList = "BELONGED_TOP_SUBJECT_ID"),
			@Index(name = "IDX_RELATED_INFO_URL_BELONGED_PRODUCT_FEATURE", columnList = "BELONGED_PRODUCT_FEATURE_ID"),
			@Index(name = "IDX_RELATED_INFO_URL_PAGE_SUB_TITLE", columnList = "PAGE_SUB_TITLE_ID"),
			@Index(name = "IDX_RELATED_INFO_URL_URL", columnList = "URL"),
			@Index(name = "IDX_RELATED_INFO_URL_RELATED_INFO_URL_TYPE", columnList = "RELATED_INFO_URL_TYPE_ID")
		},
		uniqueConstraints = {
		@UniqueConstraint(name = "IDX_RELATED_INFO_URL_UNQ", columnNames = { "PAGE_SUB_TITLE_ID, URL" }) }
)
@Entity
@DiscriminatorColumn(name = "DTYPE", discriminatorType = DiscriminatorType.STRING, length = 100)
@Inheritance(strategy = InheritanceType.SINGLE_TABLE)
@DiscriminatorValue("RelatedInfoUrl")
public abstract class RelatedInfoUrl extends BaseEntity {
	@InstanceName
	@Column(name = "NAME", nullable = false)
	@NotNull
	private String name;

	@Column(name = "URL", nullable = false, length = 355)
	@NotNull
	private String url;

	@Column(name = "WEB_SITE", length = 75)
	private String webSite;

	@Column(name = "AUTHOR", length = 75)
	private String author;

	@Column(name = "DESC_")
	private String desc;

	@Column(name = "PUBLISH_DATE_TIME")
	@Temporal(TemporalType.TIMESTAMP)
	private Date publishDateTime;

	@Column(name = "NOTES", length = 355)
	private String notes;

	@JoinColumn(name = "PAGE_SUB_TITLE_ID")
	@ManyToOne(fetch = FetchType.LAZY)
	private PageSubTitle pageSubTitle;

	@JoinColumn(name = "RELATED_INFO_URL_TYPE_ID")
	@ManyToOne(fetch = FetchType.LAZY)
	private RelatedInfoUrlType relatedInfoUrlType;

	@Column(name = "SOR_ORDER")
	private Integer sorOrder;

	public RelatedInfoUrlType getRelatedInfoUrlType() {
		return relatedInfoUrlType;
	}

	public void setRelatedInfoUrlType(RelatedInfoUrlType relatedInfoUrlType) {
		this.relatedInfoUrlType = relatedInfoUrlType;
	}

	public PageSubTitle getPageSubTitle() {
		return pageSubTitle;
	}

	public void setPageSubTitle(PageSubTitle pageSubTitle) {
		this.pageSubTitle = pageSubTitle;
	}

	public String getDesc() {
		return desc;
	}

	public void setDesc(String desc) {
		this.desc = desc;
	}

	public String getAuthor() {
		return author;
	}

	public void setAuthor(String author) {
		this.author = author;
	}

	public Date getPublishDateTime() {
		return publishDateTime;
	}

	public void setPublishDateTime(Date publishDateTime) {
		this.publishDateTime = publishDateTime;
	}

	public String getNotes() {
		return notes;
	}

	public void setNotes(String notes) {
		this.notes = notes;
	}

	public Integer getSorOrder() {
		return sorOrder;
	}

	public void setSorOrder(Integer sorOrder) {
		this.sorOrder = sorOrder;
	}

	public String getWebSite() {
		return webSite;
	}

	public void setWebSite(String webSite) {
		this.webSite = webSite;
	}

	public String getUrl() {
		return url;
	}

	public void setUrl(String url) {
		this.url = url;
	}

	public String getName() {
		return name;
	}

	public void setName(String name) {
		this.name = name;
	}
}