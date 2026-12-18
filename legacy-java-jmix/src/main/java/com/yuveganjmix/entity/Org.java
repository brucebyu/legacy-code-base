package com.yuveganjmix.entity;

import java.util.Date;

import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.FetchType;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.Index;
import javax.persistence.JoinColumn;
import javax.persistence.ManyToOne;
import javax.persistence.Table;
import javax.persistence.Temporal;
import javax.persistence.TemporalType;
import javax.persistence.Version;
import javax.validation.constraints.NotNull;

import org.springframework.data.annotation.CreatedBy;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.annotation.LastModifiedBy;
import org.springframework.data.annotation.LastModifiedDate;

import io.jmix.core.metamodel.annotation.InstanceName;
import io.jmix.core.metamodel.annotation.JmixEntity;

@JmixEntity
@Table(name = "ORG", indexes = { @Index(name = "IDX_ORG_LOCATION_COUNTRY", columnList = "LOCATION_COUNTRY_ID"),
		@Index(name = "IDX_ORG_LOCATION_STATE", columnList = "LOCATION_STATE_ID"),
		@Index(name = "IDX_ORG_LOCATION_CITY", columnList = "LOCATION_CITY_ID"),
		@Index(name = "IDX_ORG_BELONGED_ORG_CAT", columnList = "BELONGED_ORG_CAT_ID") })
@Entity
public class Org {
	@Column(name = "ID", nullable = false)
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Integer id;

	@InstanceName
	@Column(name = "NAME", nullable = false)
	@NotNull
	private String name;

	@Column(name = "ORG_URL")
	private String orgUrl;

	@Column(name = "ORG_URL_2", length = 355)
	private String orgUrl2;

	@Column(name = "SORT_ORDER")
	private Short sortOrder;

	@Column(name = "ORG_DESC", length = 355)
	private String orgDesc;

	@Column(name = "NOTES", length = 455)
	private String notes;

	@JoinColumn(name = "LOCATION_COUNTRY_ID", nullable = false)
	@NotNull
	@ManyToOne(fetch = FetchType.LAZY, optional = false)
	private Country locationCountry;

	@JoinColumn(name = "LOCATION_STATE_ID")
	@ManyToOne(fetch = FetchType.LAZY)
	private State locationState;

	@JoinColumn(name = "LOCATION_CITY_ID")
	@ManyToOne(fetch = FetchType.LAZY)
	private City locationCity;

	@Column(name = "IF_VEGAN_ORG", nullable = false)
	@NotNull
	private Boolean ifVeganOrg = false;

	@Column(name = "IF_WOMAN_OWNED")
	private Boolean ifWomanOwned;

	@Column(name = "START_YEAR", length = 4)
	private String startYear;

	@Column(name = "AFFILIATE_PROGRAM_URL", length = 355)
	private String affiliateProgramUrl;

	@Column(name = "GENERAL_CONTACT_EMAIL")
	private String generalContactEmail;

	@Column(name = "CONTACT_PERSON_NAME")
	private String contactPersonName;

	@Column(name = "CONTACT_PERSON_POSITION")
	private Integer contactPersonPosition;

	@Column(name = "CONTACT_PERSON_LINKED_IN")
	private String contactPersonLinkedIn;

	@Column(name = "ORG_STATUS")
	private Integer orgStatus;

	@Column(name = "PARENT_COMPANY", length = 75)
	private String parentCompany;

	@Column(name = "BOUGHT_YEAR", length = 4)
	private String boughtYear;

	@Column(name = "BOUGHT_BY_COMPANY", length = 75)
	private String boughtByCompany;

	@JoinColumn(name = "BELONGED_ORG_CAT_ID")
	@ManyToOne(fetch = FetchType.LAZY)
	private OrgCat belongedOrgCat;

	@Column(name = "SERVICE_TO_REGIONS")
	private String serviceToRegions;

	@Column(name = "PUBLIC_STOCK_INFO", length = 155)
	private String publicStockInfo;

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

	public String getPublicStockInfo() {
		return publicStockInfo;
	}

	public void setPublicStockInfo(String publicStockInfo) {
		this.publicStockInfo = publicStockInfo;
	}

	public String getServiceToRegions() {
		return serviceToRegions;
	}

	public void setServiceToRegions(String serviceToRegions) {
		this.serviceToRegions = serviceToRegions;
	}

	public OrgCat getBelongedOrgCat() {
		return belongedOrgCat;
	}

	public void setBelongedOrgCat(OrgCat belongedOrgCat) {
		this.belongedOrgCat = belongedOrgCat;
	}

	public String getBoughtByCompany() {
		return boughtByCompany;
	}

	public void setBoughtByCompany(String boughtByCompany) {
		this.boughtByCompany = boughtByCompany;
	}

	public String getBoughtYear() {
		return boughtYear;
	}

	public void setBoughtYear(String boughtYear) {
		this.boughtYear = boughtYear;
	}

	public String getParentCompany() {
		return parentCompany;
	}

	public void setParentCompany(String parentCompany) {
		this.parentCompany = parentCompany;
	}

	public String getOrgUrl2() {
		return orgUrl2;
	}

	public void setOrgUrl2(String orgUrl2) {
		this.orgUrl2 = orgUrl2;
	}

	public Boolean getIfWomanOwned() {
		return ifWomanOwned;
	}

	public void setIfWomanOwned(Boolean ifWomanOwned) {
		this.ifWomanOwned = ifWomanOwned;
	}

	public void setOrgDesc(String orgDesc) {
		this.orgDesc = orgDesc;
	}

	public String getAffiliateProgramUrl() {
		return affiliateProgramUrl;
	}

	public void setAffiliateProgramUrl(String affiliateProgramUrl) {
		this.affiliateProgramUrl = affiliateProgramUrl;
	}

	public String getOrgDesc() {
		return orgDesc;
	}

	public String getNotes() {
		return notes;
	}

	public void setNotes(String notes) {
		this.notes = notes;
	}

	public Short getSortOrder() {
		return sortOrder;
	}

	public void setSortOrder(Short sortOrder) {
		this.sortOrder = sortOrder;
	}

	public String getOrgUrl() {
		return orgUrl;
	}

	public void setOrgUrl(String orgUrl) {
		this.orgUrl = orgUrl;
	}

	public CompanyStatus getOrgStatus() {
		return orgStatus == null ? null : CompanyStatus.fromId(orgStatus);
	}

	public void setOrgStatus(CompanyStatus orgStatus) {
		this.orgStatus = orgStatus == null ? null : orgStatus.getId();
	}

	public String getContactPersonLinkedIn() {
		return contactPersonLinkedIn;
	}

	public void setContactPersonLinkedIn(String contactPersonLinkedIn) {
		this.contactPersonLinkedIn = contactPersonLinkedIn;
	}

	public CompanyPosition getContactPersonPosition() {
		return contactPersonPosition == null ? null : CompanyPosition.fromId(contactPersonPosition);
	}

	public void setContactPersonPosition(CompanyPosition contactPersonPosition) {
		this.contactPersonPosition = contactPersonPosition == null ? null : contactPersonPosition.getId();
	}

	public String getContactPersonName() {
		return contactPersonName;
	}

	public void setContactPersonName(String contactPersonName) {
		this.contactPersonName = contactPersonName;
	}

	public String getGeneralContactEmail() {
		return generalContactEmail;
	}

	public void setGeneralContactEmail(String generalContactEmail) {
		this.generalContactEmail = generalContactEmail;
	}

	public String getStartYear() {
		return startYear;
	}

	public void setStartYear(String startYear) {
		this.startYear = startYear;
	}

	public Boolean getIfVeganOrg() {
		return ifVeganOrg;
	}

	public void setIfVeganOrg(Boolean ifVeganOrg) {
		this.ifVeganOrg = ifVeganOrg;
	}

	public City getLocationCity() {
		return locationCity;
	}

	public void setLocationCity(City locationCity) {
		this.locationCity = locationCity;
	}

	public State getLocationState() {
		return locationState;
	}

	public void setLocationState(State locationState) {
		this.locationState = locationState;
	}

	public Country getLocationCountry() {
		return locationCountry;
	}

	public void setLocationCountry(Country locationCountry) {
		this.locationCountry = locationCountry;
	}

	public String getName() {
		return name;
	}

	public void setName(String name) {
		this.name = name;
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
}