package com.yuveganjmix.app.dto;

abstract public class AbstractDto {
	private String url;

	//currently used for Posts cat, type url, july 27, 2023
	private String pageUrl;


	public String getUrl() {
		return url;
	}

	public void setUrl(String url) {
		this.url = url;
	}

	public String getPageUrl() {
		return pageUrl;
	}

	public void setPageUrl(String pageUrl) {
		this.pageUrl = pageUrl;
	}

}
