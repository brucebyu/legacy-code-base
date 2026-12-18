package com.yuveganjmix.entity;

import javax.persistence.DiscriminatorValue;
import javax.persistence.Entity;
import javax.persistence.FetchType;
import javax.persistence.JoinColumn;
import javax.persistence.ManyToOne;

import io.jmix.core.metamodel.annotation.JmixEntity;

@DiscriminatorValue("RelatedInfoUrlTopSubject")
@JmixEntity
@Entity
public class RelatedInfoUrlTopSubject extends RelatedInfoUrl {

	@JoinColumn(name = "BELONGED_TOP_SUBJECT_ID")
	@ManyToOne(fetch = FetchType.LAZY)
	private TopLevelSubject belongedTopSubject;

	public TopLevelSubject getBelongedTopSubject() {
		return belongedTopSubject;
	}

	public void setBelongedTopSubject(TopLevelSubject belongedTopSubject) {
		this.belongedTopSubject = belongedTopSubject;
	}
}