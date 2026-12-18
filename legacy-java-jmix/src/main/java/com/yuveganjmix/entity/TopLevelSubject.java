package com.yuveganjmix.entity;

import java.util.Set;

import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.Id;
import javax.persistence.OneToMany;
import javax.persistence.Table;
import javax.persistence.UniqueConstraint;
import javax.persistence.Version;
import javax.validation.constraints.NotNull;

import io.jmix.core.entity.annotation.JmixGeneratedValue;
import io.jmix.core.metamodel.annotation.Composition;
import io.jmix.core.metamodel.annotation.InstanceName;
import io.jmix.core.metamodel.annotation.JmixEntity;

@JmixEntity
@Table(name = "TOP_LEVEL_SUBJECT", uniqueConstraints = {
		@UniqueConstraint(name = "IDX_TOP_LEVEL_SUBJECT_UNQ", columnNames = { "SUBJECT_NAME" }) })
@Entity
public class TopLevelSubject {
	@Column(name = "ID", nullable = false)
	@Id
	private Integer id;

	@InstanceName
	@NotNull
	@Column(name = "SUBJECT_NAME", nullable = false)
	private String subjectName;

	@Composition
	@OneToMany(mappedBy = "belongedTopSubject")
	private Set<RelatedInfoUrlTopSubject> relatedInfoUrlTopSubjects;

	@Column(name = "VERSION", nullable = false)
	@Version
	private Integer version;

	public Set<RelatedInfoUrlTopSubject> getRelatedInfoUrlTopSubjects() {
		return relatedInfoUrlTopSubjects;
	}

	public void setRelatedInfoUrlTopSubjects(Set<RelatedInfoUrlTopSubject> relatedInfoUrlTopSubjects) {
		this.relatedInfoUrlTopSubjects = relatedInfoUrlTopSubjects;
	}

	public String getSubjectName() {
		return subjectName;
	}

	public void setSubjectName(String subjectName) {
		this.subjectName = subjectName;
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