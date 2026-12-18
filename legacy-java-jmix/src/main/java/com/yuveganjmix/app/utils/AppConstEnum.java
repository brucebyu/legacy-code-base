package com.yuveganjmix.app.utils;

import java.util.LinkedList;
import java.util.List;

import io.jmix.core.metamodel.datatype.impl.EnumClass;

import javax.annotation.Nullable;

public enum AppConstEnum implements EnumClass<String> {

	DateTime("yyyy-MM-dd HH:mm:ss"),
	Date("yyyy-MM-dd"),

    Yuvegan_Domain("yuvegan_domain"),
	Yuvegan_Domain_Value("https://yuveganlife.com"),
	Top_Cat_Resource("resource-cats"),
	Top_Cat_Post("post-cats"),
	Top_Cat_Product("product-cats"),

	Top_Cat_Service("service-cats"),

	Top_Cat_World("world"),

	Top_Type_Resource("resources"),
	Top_Type_Post("posts"),
	Top_Type_Product("product-types"),
	Top_Type_Service("services"),
	Top_Type_World("world"),
    Html_Title("title"),
    Html_Desc("desc"),
    Html_Url("url"),
    Html_Modified_Time("modifiedTime"),
    Html_Thumbnail_Url("thumbnailUrl"),
	Html_Thumbnail_Url_Empty("noThumbnailUrl"),

	Html_Root_Path("rootPath"),

	Html_Meta_PageType("pageType"),
	Html_Meta_PageType_Value_Post("article"),
	Html_Meta_PageType_Value_Product("product"),

	Html_Meta_Article_Section("metaArticleSection"),
	Html_Meta_Article_Section_Value("Vegan Diet and Lifestyle"),

	Html_Meta_Robots("metaRobots"),
	Html_Meta_Robots_value_index("index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"),
	Html_Meta_Robots_value_no_index("noindex"),

//	Html_Current_Path("currentPath"),

	Html_Product_Cats_Col1("productCatsCol1"),
	Html_Product_Cats_Col2("productCatsCol2"),
	Html_Product_Cats_Col3("productCatsCol3"),
	Html_Product_Cats_Related_Info("productCatsRelatedInfo"),
	Html_Product_Cat_Name("productCatName"),
	Html_Product_Cat_Path("productCatPath"),
	Html_Product_Cat_Path_Value("/product-cats/"),
	Html_Product_Cat_Url("productCatUrl"),

	Html_Posts_Cats("postsCats"),
	Html_Posts_Cat_Path("postsCatPath"),
	Html_Posts_Cat_Path_Value("/post-cats/"),
	Html_Posts("posts"),
	Html_Posts_Cat_Name("postsCatName"),
	Html_Posts_Types("postsTypes"),

	Html_Post_Type_Path("postTypePath"),
	Html_Post_Type_Path_Value("/posts/"),

	Html_Post_Object("post"),

	Html_Services_Cats("servicesCats"),
	Html_Services_Cat_Path("servicesCatPath"),
	Html_Services_Cat_Path_Value("/service-cats/"),

	Html_Services("services"),
	Html_Services_Cat_Name("servicesCatName"),
	Html_Services_Cat_Url("servicesCatUrl"),

	Html_Services_Types("servicesTypes"),
	Html_Service_Type_Name("serviceTypeName"),
	Html_Service_Type_Path("serviceTypePath"),
	Html_Service_Type_Path_Value("/services/"),
	Html_Service_Type_Url("serviceTypeUrl"),


	Html_World("world"),
	Html_World_Cat_Path("worldCatPath"),
	Html_World_Cat_Path_Value("/world/"),
	Html_World_Type_Path_Value("/world/"),

	Html_Country_Name("countryName"),
	Html_Country_Url("countryUrl"),

	Html_Countries_Type_Path("countriesTypePath"),
	Html_Countries_Type_Path_Value("/countries/"),

	Html_Countries_Col1("countriesCol1"),
	Html_Countries_Col2("countriesCol2"),
	Html_Countries_Col3("countriesCol3"),

	Html_States("states"),

	Html_State_Name("stateName"),
	Html_State_Url("stateUrl"),

	Html_State_No_City("stateNoCity"),

	Html_Cities("cities"),
	Html_City_Name("cityName"),
	Html_City_Url("cityUrl"),

	Html_City_Prods_Services("cityProdsAndServices"),
	Html_City_Subtitles_Map("citySubTitlesMap"),

	Html_City_Weight("cityWeight"),

	Html_Col1("col1"),
	Html_Col2("col2"),
	Html_Col3("col3"),
	Html_Col3_List("col3List"),
	Html_Col1_List("col1List"),

	Html_Resources_Cat_Name("resourcesCatName"),
	Html_Resources_Cats("resourcesCats"),
	Html_Resouces_Cat_Url("resourcesCatUrl"),
	Html_Resouces_Cat_Path("resourcesCatPath"),
	Html_Resouces_Cat_Path_Value("/resource-cats/"),

	Html_Resources_Types("resourcesTypes"),

	Html_Resource_Type_Name("resourceTypeName"),
	Html_Resource_Type_Path("resourceTypePath"),
	Html_Resource_Type_Path_Value("/resources/"),
	Html_Resource_Type_Url("resourceTypeUrl"),
	Html_Resource_Type_Links("resourceLinks"),
	Html_Resource_Entities("resourceEntities"),

	Html_Resource_Entity_Table_Headers("entityTableHeaders"),

	Html_Resource_Entity_Table_Name("Name"),
	Html_Resource_Entity_Table_Inner_Url("InnerUrl"),

	Html_Resource_Entity_Table_Event_Date("Date"),
	Html_Resource_Entity_Table_Event_During("During"),
	Html_Resource_Entity_Table_Event_Format("Format"),
	Html_Resource_Entity_Table_Event_Fee("Fee"),
	Html_Resource_Entity_Table_Replay("Replay"),

	Html_Resource_Entity_Table_Country("Country"),
	Html_Resource_Entity_Table_State("State/Prov"),
	Html_Resource_Entity_Table_City("City"),
	Html_Resource_Entity_Table_Founded_Year("Founded Year"),
	Html_Resource_Entity_Table_Vegan_Year("Vegan Year"),
    Html_Resource_Entity_Table_Vegan_End_Year("Vegan End Year"),
	Html_Resource_Entity_Table_Closed_Year("Closed Year"),
	Html_Resource_Entity_Table_Accommodation_Type("Accom Type"),
	Html_Resource_Entity_Table_Store_Type("Store Type"),
	Html_Resource_Entity_Table_Store_Format("Store Format"),
	Html_Resource_Entity_Table_Company_Type("Company Type"),
	Html_Resource_Entity_Table_IF_WOMEN_FOUND("Women-founded"),

	Html_Product_Types_Col1("productTypesCol1"),
	Html_Product_Types_Col2("productTypesCol2"),
	Html_Product_Types_Col3("productTypesCol3"),

	Html_Product_Types("productTypes"),
	Html_Product_Type_Name("productTypeName"),
	Html_Product_Type_Path("productTypePath"),
	Html_Product_Type_Path_Value("/product-types/"),
	Html_Product_Type_Url("productTypeUrl"),

	Html_Products("products"),
	Html_Product_Name("productName"),
	Html_Product_Path("productPath"),
	Html_Product_Path_Value("/products/"),

	Html_Product_Dto2("productDto2"),

	Html_Product_Disclaimer("disclaimer"),

	Html_Orgs("orgs"),
	Html_Company_Path("companyPath"),
	Html_Company_Path_Value("/orgs/"),
	Html_Company_Dto("companyDto"),
	Html_Brand_Path("brandPath"),
	Html_Brand_Path_Value("/brands/"),
	Html_Top_Subject("subject"),

	Html_Content("content"),

	Html_Stores("stores"),
	Html_Store_Path("storePath"),
	Html_Store_Path_Value("/stores/"),
	Html_Store_Dto("storeDto"),

	Social_Media_Facebook("facebook.com"),
	Social_Media_Twitter("twitter.com"),
	Social_Media_Instagram("instagram.com"),
	Social_Media_LinkedIn("linkedin.com"),
	Social_Media_Pinterest("pinterest.com"),
	Social_Media_YouTube("youtube.com"),
	Social_Media_TikTok("tiktok.com"),
	Social_Media_Meetup("meetup.com"),
	Social_Media_XiaoHongShu("xiaohongshu.com"),
	Social_Media_DouYin("douyin.com"),
//	Social_Media_Snapchat("snapchat.com"),
//	Social_Media_Reddit("reddit.com"),
//	Social_Media_Tumblr("tumblr.com"),
//	Social_Media_Flickr("flickr.com"),
//	Social_Media_Twitch("twitch.tv"),
//	Social_Media_Vimeo("vimeo.com"),
//	Social_Media_WhatsApp("whatsapp.com"),
//	Social_Media_Telegram("telegram.com"),
	Social_Media_Weibo("weibo.com"),
	Social_Media_WeChat("wechat.qq.com")

	;

	private String id;

	AppConstEnum(String id) {
		this.id = id;
	}

	public String getId() {
		return id;
	}

	@Nullable
	public static AppConstEnum fromId(String id) {
		for (AppConstEnum at : AppConstEnum.values()) {
			if (at.getId().equals(id)) {
				return at;
			}
		}
		return null;
	}

	public static List<AppConstEnum> getSocialDomainList(){
		List<AppConstEnum> socialMediaList = new LinkedList<>();
		socialMediaList.add(Social_Media_Facebook);
		socialMediaList.add(Social_Media_LinkedIn);
		socialMediaList.add(Social_Media_Instagram);
		socialMediaList.add(Social_Media_YouTube);
		socialMediaList.add(Social_Media_Twitter);
		socialMediaList.add(Social_Media_Pinterest);
		socialMediaList.add(Social_Media_TikTok);
		socialMediaList.add(Social_Media_Meetup);
//		socialMediaList.add(Social_Media_Snapchat);
//		socialMediaList.add(Social_Media_Reddit);
//		socialMediaList.add(Social_Media_Tumblr);
//		socialMediaList.add(Social_Media_Flickr);
//		socialMediaList.add(Social_Media_Twitch);
//		socialMediaList.add(Social_Media_Vimeo);
//		socialMediaList.add(Social_Media_WhatsApp);
//		socialMediaList.add(Social_Media_Telegram);
		socialMediaList.add(Social_Media_Weibo);
		socialMediaList.add(Social_Media_WeChat);
		socialMediaList.add(Social_Media_XiaoHongShu);
		socialMediaList.add(Social_Media_DouYin);

		return socialMediaList;
	}
}