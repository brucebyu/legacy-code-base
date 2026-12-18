package com.yuveganjmix.entity;

import java.util.Date;
import java.util.Objects;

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

import io.jmix.core.DeletePolicy;
import io.jmix.core.entity.annotation.OnDelete;
import io.jmix.core.metamodel.annotation.InstanceName;
import io.jmix.core.metamodel.annotation.JmixEntity;

@JmixEntity
@Table(name = "STORE_CARRY_PRODUCT", indexes = {
		@Index(name = "IDX_STORE_CARRY_PRODUCT_STORE", columnList = "STORE_ID"),
		@Index(name = "IDX_STORE_CARRY_PRODUCT_PRODUCT", columnList = "PRODUCT_ID"),
		@Index(name = "IDX_STORE_CARRY_PRODUCT_STORE_MULITI_URL_AND_SHORT_NAME", columnList = "STORE_MULITI_URL_AND_SHORT_NAME_ID"),
		@Index(name = "IDX_STORE_CARRY_PRODUCT_UNQ", columnList = "STORE_SELL_URL", unique = true),
		@Index(name = "IDX_STORE_CARRY_PRODUCT_UNQ_1", columnList = "STORE_MULITI_URL_AND_SHORT_NAME_ID, PRODUCT_ID", unique = true) })
@Entity
public class StoreCarryProduct {
	@Column(name = "ID", nullable = false)
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Long id;

	@JoinColumn(name = "STORE_ID", nullable = false)
	@NotNull
	@ManyToOne(fetch = FetchType.LAZY, optional = false)
	private Store store;

	@JoinColumn(name = "PRODUCT_ID", nullable = false)
	@NotNull
	@ManyToOne(fetch = FetchType.LAZY, optional = false)
	private Product product;

	@NotNull
	@Column(name = "STORE_SELL_URL", nullable = false, length = 767)
	private String storeSellUrl;

	@OnDelete(DeletePolicy.UNLINK)
	@JoinColumn(name = "STORE_MULITI_URL_AND_SHORT_NAME_ID")
	@ManyToOne(fetch = FetchType.LAZY)
	private StoreMultiUrlAndShortName storeMultiUrlAndShortName;

	@Column(name = "STORE_SELL_URL_ORDER")
	private Integer storeSellUrlOrder;

	@Column(name = "VERSION", nullable = false)
	@Version
	private Integer version;

	@LastModifiedBy
	@Column(name = "LAST_MODIFIED_BY")
	private String lastModifiedBy;

	@LastModifiedDate
	@Column(name = "LAST_MODIFIED_DATE")
	@Temporal(TemporalType.TIMESTAMP)
	private Date lastModifiedDate;

	@CreatedBy
	@Column(name = "CREATED_BY")
	private String createdBy;

	@CreatedDate
	@Column(name = "CREATED_DATE")
	@Temporal(TemporalType.TIMESTAMP)
	private Date createdDate;

	public String getStoreSellUrl() {
		return storeSellUrl;
	}

	public void setStoreSellUrl(String storeSellUrl) {
		this.storeSellUrl = storeSellUrl;
	}

	public StoreMultiUrlAndShortName getStoreMultiUrlAndShortName() {
		return storeMultiUrlAndShortName;
	}

	public void setStoreMultiUrlAndShortName(StoreMultiUrlAndShortName storeMultiUrlAndShortName) {
		this.storeMultiUrlAndShortName = storeMultiUrlAndShortName;
	}

	public void setStoreSellUrlOrder(Integer storeSellUrlOrder) {
		this.storeSellUrlOrder = storeSellUrlOrder;
	}

	public Integer getStoreSellUrlOrder() {
		return storeSellUrlOrder;
	}

	@InstanceName
	public String getDisplayName() {
		return Objects.requireNonNull(storeMultiUrlAndShortName.getShortName());
	}


	public Product getProduct() {
		return product;
	}

	public void setProduct(Product product) {
		this.product = product;
	}

	public Store getStore() {
		return store;
	}

	public void setStore(Store store) {
		this.store = store;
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

	public Integer getVersion() {
		return version;
	}

	public void setVersion(Integer version) {
		this.version = version;
	}

	public Long getId() {
		return id;
	}

	public void setId(Long id) {
		this.id = id;
	}
}