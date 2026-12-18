package com.yuveganjmix.entity;

import java.util.Date;

import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.FetchType;
import javax.persistence.Id;
import javax.persistence.Index;
import javax.persistence.JoinColumn;
import javax.persistence.ManyToOne;
import javax.persistence.Table;
import javax.persistence.Temporal;
import javax.persistence.TemporalType;
import javax.persistence.Version;
import javax.validation.constraints.NotNull;
import javax.validation.constraints.Pattern;

import org.springframework.data.annotation.CreatedBy;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.annotation.LastModifiedBy;
import org.springframework.data.annotation.LastModifiedDate;

import io.jmix.core.DeletePolicy;
import io.jmix.core.entity.annotation.JmixGeneratedValue;
import io.jmix.core.entity.annotation.OnDeleteInverse;
import io.jmix.core.metamodel.annotation.InstanceName;
import io.jmix.core.metamodel.annotation.JmixEntity;

@JmixEntity
@Table(name = "COMPANY_PRODUCT_FEATURE", indexes = {
		@Index(name = "IDX_COMPANY_PRODUCT_FEATURE_COMPANY", columnList = "COMPANY_ID"),
		@Index(name = "IDX_COMPANY_PRODUCT_FEATURE_PRODUCT_FEATURE", columnList = "PRODUCT_FEATURE_ID"),
		@Index(name = "IDX_COMPANY_PRODUCT_FEATURE_UNQ", columnList = "COMPANY_ID, PRODUCT_FEATURE_ID", unique = true) })
@Entity
public class CompanyProductFeature {
	@JmixGeneratedValue
	@Column(name = "ID", nullable = false)
	@Id
	private Integer id;

	@NotNull
	@OnDeleteInverse(DeletePolicy.CASCADE)
	@JoinColumn(name = "Company_ID", nullable = false)
	@ManyToOne(fetch = FetchType.LAZY, optional = false)
	private Company company;

	@InstanceName
	@NotNull
	@OnDeleteInverse(DeletePolicy.CASCADE)
	@JoinColumn(name = "PRODUCT_FEATURE_ID", nullable = false)
	@ManyToOne(fetch = FetchType.LAZY, optional = false)
	private ProductFeature productFeature;

	@Column(name = "SORT_ORDER", nullable = false)
	@NotNull
	private Integer sortOrder;

	@Column(name = "VERSION", nullable = false)
	@Version
	private Integer version;

	@CreatedBy
	@Column(name = "CREATED_BY")
	private String createdBy;

	@CreatedDate
	@Column(name = "CREATED_DATE")
	@Temporal(TemporalType.TIMESTAMP)
	private Date createdDate;

	@LastModifiedBy
	@Column(name = "LAST_MODIFIED_BY")
	private String lastModifiedBy;

	@LastModifiedDate
	@Column(name = "LAST_MODIFIED_DATE")
	@Temporal(TemporalType.TIMESTAMP)
	private Date lastModifiedDate;

	@Column(name = "NOTES")
	private String notes;

	@Pattern(message = "{msg://com.yuveganjmix.entity/Company.companyUrl.validation.Pattern}", regexp = "^(http|https).*")
	@Column(name = "NOTES_URL")
	private String notesUrl;

	public String getNotesUrl() {
		return notesUrl;
	}

	public void setNotesUrl(String notesUrl) {
		this.notesUrl = notesUrl;
	}

	public Integer getSortOrder() {
		return sortOrder;
	}

	public void setSortOrder(Integer sortOrder) {
		this.sortOrder = sortOrder;
	}

	public ProductFeature getProductFeature() {
		return productFeature;
	}

	public void setProductFeature(ProductFeature productFeature) {
		this.productFeature = productFeature;
	}

	public Company getCompany() {
		return company;
	}

	public void setCompany(Company company) {
		this.company = company;
	}

	public Date getLastModifiedDate() {
		return lastModifiedDate;
	}

	public void setLastModifiedDate(Date lastModifiedDate) {
		this.lastModifiedDate = lastModifiedDate;
	}

	public String getLastModifiedBy() {
		return lastModifiedBy;
	}

	public void setLastModifiedBy(String lastModifiedBy) {
		this.lastModifiedBy = lastModifiedBy;
	}

	public Date getCreatedDate() {
		return createdDate;
	}

	public void setCreatedDate(Date createdDate) {
		this.createdDate = createdDate;
	}

	public String getCreatedBy() {
		return createdBy;
	}

	public void setCreatedBy(String createdBy) {
		this.createdBy = createdBy;
	}

	public Integer getVersion() {
		return version;
	}

	public void setVersion(Integer version) {
		this.version = version;
	}

	public Integer getId() {
		return id;
	}

	public void setId(Integer id) {
		this.id = id;
	}

	public String getNotes() {
		return notes;
	}

	public void setNotes(String notes) {
		this.notes = notes;
	}
}
