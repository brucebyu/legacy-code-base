package com.yuveganjmix.app.controller;

import java.io.IOException;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.LinkedHashMap;
import java.util.LinkedList;
import java.util.List;
import java.util.Map;

import javax.servlet.ServletContext;

import org.slf4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.util.StringUtils;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;

import com.yuveganjmix.app.dto.CityVeganProdAndServiceVO;
import com.yuveganjmix.app.dto.CompanyBrandsDto;
import com.yuveganjmix.app.dto.ProductCategoryDto;
import com.yuveganjmix.app.dto.ProductDto;
import com.yuveganjmix.app.dto.ProductDto2;
import com.yuveganjmix.app.dto.ProductTypeDto;
import com.yuveganjmix.app.service.PublicService;
import com.yuveganjmix.app.utils.AppConstEnum;
import com.yuveganjmix.app.utils.AppUtils;
import com.yuveganjmix.app.utils.CityVeganBizCatEnum;
import com.yuveganjmix.app.utils.PageTextEnum;
import com.yuveganjmix.entity.City;
import com.yuveganjmix.entity.ProdTypeUse;
import com.yuveganjmix.entity.State;

import io.jmix.core.Messages;

@Controller
@RequestMapping("/public")
public class PublicController {
	//this value should be empty for production html generation; for dev enviironment, it should be same as top request mapping "/public"
	@Value("${root.path}")
	private String ROOT_PATH;

	@Autowired
	private ServletContext servletContext;

	private static final Logger log = org.slf4j.LoggerFactory.getLogger(PublicController.class);
	@Autowired
	private Messages messages;

	@Autowired
	private PublicService publicService;



	@GetMapping("/")
	public String getHome(Model model) {
		return getIndex(model);
	}

	@RequestMapping(value="/index", method= RequestMethod.GET)
	public String getIndex(Model model) {
		setDefaultPageText("index", model, true);

		List<ProductTypeDto> typeDtoList = publicService.getAllTypes(4).subList(0,3);
		model.addAttribute(AppConstEnum.Html_Posts.getId(), typeDtoList);

		List<ProductCategoryDto> catDtoList = publicService.getAllProductCat(4);
		model.addAttribute(AppConstEnum.Html_Posts_Cats.getId(), catDtoList);

		model.addAttribute(AppConstEnum.Html_Posts_Cat_Path.getId(), AppConstEnum.Html_Posts_Cat_Path_Value.getId());
		model.addAttribute(AppConstEnum.Html_Post_Type_Path.getId(), AppConstEnum.Html_Post_Type_Path_Value.getId());

		return "index";
	}

	@RequestMapping(value="/about", method= RequestMethod.GET)
	public String about(Model model) {
		setDefaultPageText("about", model, true);
		return "about";
	}

	@RequestMapping(value="/food", method= RequestMethod.GET)
	public String food(Model model) {
		setDefaultPageText("food", model, true);

		List<ProductCategoryDto> productCategoryDtoList = publicService.getAllProductCat(1);

		//position is the food category sort order number
		model.addAttribute(AppConstEnum.Html_Product_Cats_Col1.getId(), getProductCatColList(productCategoryDtoList,
				(short) 1, (short) 99));
		model.addAttribute(AppConstEnum.Html_Product_Cats_Col2.getId(), getProductCatColList(productCategoryDtoList,
				(short) 100, (short) 225));
		model.addAttribute(AppConstEnum.Html_Product_Cats_Col3.getId(), getProductCatColList(productCategoryDtoList,
				(short) 230, (short) 599));

		//model.addAttribute(AppConstEnum.Html_Product_Cats_Related_Info.getId(), publicService.loadTopSubjectRelatedInfoUrlList(1, 5));

		model.addAttribute(AppConstEnum.Html_Product_Cat_Path.getId(), AppConstEnum.Html_Product_Cat_Path_Value.getId());

		return "food";
	}

	@RequestMapping(value="/lifestyle", method= RequestMethod.GET)
	public String lifestyle(Model model) {
		setDefaultPageText("lifestyle", model, true);

		List<ProductCategoryDto> productCategoryDtoList = publicService.getAllProductCat(2);

		//position is the lifestyle category sort order number
		model.addAttribute(AppConstEnum.Html_Product_Cats_Col1.getId(), getProductCatColList(productCategoryDtoList,
				(short) 700, (short) 799));
		model.addAttribute(AppConstEnum.Html_Product_Cats_Col2.getId(), getProductCatColList(productCategoryDtoList,
				(short) 800, (short) 899));
		model.addAttribute(AppConstEnum.Html_Product_Cats_Col3.getId(), getProductCatColList(productCategoryDtoList,
				(short) 900, (short) 999));

		model.addAttribute(AppConstEnum.Html_Product_Cat_Path.getId(), AppConstEnum.Html_Product_Cat_Path_Value.getId());

		return "lifestyle";
	}

	@RequestMapping(value="/resources", method= RequestMethod.GET)
	public String resources(Model model) {
		setDefaultPageText("resources", model, true);

		List<ProductCategoryDto> resouceCategoryDtoList = publicService.getAllProductCat(3);

		model.addAttribute(AppConstEnum.Html_Product_Cats_Col1.getId(), getProductCatColList(resouceCategoryDtoList,
				(short) 5000, (short) 6999));
		model.addAttribute(AppConstEnum.Html_Product_Cats_Col2.getId(), getProductCatColList(resouceCategoryDtoList,
				(short) 7000, (short) 7999));
		model.addAttribute(AppConstEnum.Html_Product_Cats_Col3.getId(), getProductCatColList(resouceCategoryDtoList,
				(short) 8000, (short) 8999));

		model.addAttribute(AppConstEnum.Html_Resouces_Cat_Path.getId(), AppConstEnum.Html_Resouces_Cat_Path_Value.getId());

		return "resources";
	}

	@RequestMapping(value="/posts", method= RequestMethod.GET)
	public String posts(Model model) {
		setDefaultPageText("posts", model, true);
		List<ProductCategoryDto> catDtoList = publicService.getAllProductCat(4).subList(0,4);

		model.addAttribute(AppConstEnum.Html_Posts_Cats.getId(), catDtoList);
		model.addAttribute(AppConstEnum.Html_Posts_Cat_Path.getId(), AppConstEnum.Html_Posts_Cat_Path_Value.getId());

		//load all the posts starting with latest publishing date
		List<ProductTypeDto> typeDtoList = publicService.getAllTypes(4);

		model.addAttribute(AppConstEnum.Html_Posts.getId(), typeDtoList);

		model.addAttribute(AppConstEnum.Html_Post_Type_Path.getId(), AppConstEnum.Html_Post_Type_Path_Value.getId());

		return "posts";
	}

	@RequestMapping(value="/posts/{postName}", method= RequestMethod.GET)
	public String post(@PathVariable String postName, Model model) {
		ProductTypeDto dto = publicService.getTypeByName(postName);

		model.addAttribute(AppConstEnum.Html_Post_Object.getId(), dto);
		model.addAttribute(AppConstEnum.Html_Posts_Cat_Path.getId(), AppConstEnum.Html_Posts_Cat_Path_Value.getId());

		model.addAttribute(AppConstEnum.Html_Top_Subject.getId(), publicService.getCatNameAndBelongedSubject().get(dto.belongedProductCategoryName));
		model.addAttribute(AppConstEnum.Html_Posts_Cat_Name.getId(), dto.belongedProductCategoryName);

		model.addAttribute(AppConstEnum.Html_Url.getId(), url("/posts/"+postName));

		setDefaultPageText(dto.productTypeName, model, false);
		setDynamicPageTitleAndDesc(dto.productTypeName, dto.typeDesc, model);


		//over write page type to aritcle
		model.addAttribute(AppConstEnum.Html_Meta_PageType.getId(), AppConstEnum.Html_Meta_PageType_Value_Post.getId());

		//over write meta robots for post id = 794
		//maybe we don't need this setting, still need it since google will put it in result
		if(dto.id == 794){
			model.addAttribute(AppConstEnum.Html_Meta_Robots.getId(), AppConstEnum.Html_Meta_Robots_value_no_index.getId());
		}


		return "post";
	}

	@GetMapping("/post-cats/{catName}")
	public String getPostCatByName(@PathVariable String catName, Model model){

		List<ProductTypeDto> typeDtoList = publicService.getProductTypesByCatName(catName, AppConstEnum.Top_Cat_Post.getId());

		String trueCatName = PublicService.getKeyByValue(publicService.getProdCatNameAndUrl(),catName);
		assert trueCatName != null;

		model.addAttribute(AppConstEnum.Html_Posts_Cat_Name.getId(), trueCatName);
		model.addAttribute(AppConstEnum.Html_Posts_Cat_Path.getId(), AppConstEnum.Html_Posts_Cat_Path_Value.getId());

		model.addAttribute(AppConstEnum.Html_Url.getId(), url(AppConstEnum.Html_Posts_Cat_Path_Value.getId()+catName));
		model.addAttribute(AppConstEnum.Html_Top_Subject.getId(), publicService.getCatNameAndBelongedSubject().get(trueCatName));

		model.addAttribute(AppConstEnum.Html_Posts_Types.getId(), typeDtoList);

		model.addAttribute(AppConstEnum.Html_Post_Type_Path.getId(), AppConstEnum.Html_Post_Type_Path_Value.getId());

		setDefaultPageText(trueCatName, model, false);
		setDynamicPageTitleAndDesc("Discovery vegan articles  for " + trueCatName, "Read vegan information of " + trueCatName + " for a compassion, healthy and sustainable plant-based lifestyle.", model);

		return "postCatByName";
	}


	@GetMapping("/resource-cats/{catName}")
	public String getResourceCatByName(@PathVariable String catName, Model model){

		List<ProductTypeDto> resourceTypeDtoList = publicService.getProductTypesByCatName(catName, AppConstEnum.Top_Cat_Resource.getId());

		String trueCatName = PublicService.getKeyByValue(publicService.getProdCatNameAndUrl(),catName);
		assert trueCatName != null;

		model.addAttribute(AppConstEnum.Html_Resources_Cat_Name.getId(), trueCatName);

		model.addAttribute(AppConstEnum.Html_Url.getId(), url(AppConstEnum.Html_Resouces_Cat_Path_Value.getId()+catName));
		model.addAttribute(AppConstEnum.Html_Top_Subject.getId(), publicService.getCatNameAndBelongedSubject().get(trueCatName));

		model.addAttribute(AppConstEnum.Html_Resources_Types.getId(), resourceTypeDtoList);

		model.addAttribute(AppConstEnum.Html_Resource_Type_Path.getId(), AppConstEnum.Html_Resource_Type_Path_Value.getId());

		setDefaultPageText(trueCatName, model, false);
		setDynamicPageTitleAndDesc(addStrResource(trueCatName), "Discover " + addStrResource(trueCatName) + " for a compassion, healthy and sustainable lifestyle.", model);
		return "resourceCatByName";
	}

	private String addStrResource(String input){
		if(input!=null && !input.toLowerCase().contains("resource")){
			return input + " resources";
		}

		return input;
	}

	@GetMapping("/resources/{typeName}")
	public String getResourceTypeByName(@PathVariable String typeName, Model model){

		ProductTypeDto dto =  publicService.getResourceTypeByTypeName(typeName);

		String catName =publicService.findProdCatNameByProdTypeName(typeName);
		model.addAttribute(AppConstEnum.Html_Resouces_Cat_Url.getId(), publicService.getProdCatNameAndUrl().get(catName));

		model.addAttribute(AppConstEnum.Html_Top_Subject.getId(), publicService.getCatNameAndBelongedSubject().get(catName));

		model.addAttribute(AppConstEnum.Html_Resources_Cat_Name.getId(), catName);

		String reType =PublicService.getKeyByValue(publicService.getProdTypeNameAndUrl(),typeName);
		model.addAttribute(AppConstEnum.Html_Resource_Type_Name.getId(), reType);

		model.addAttribute(AppConstEnum.Html_Resouces_Cat_Path.getId(), AppConstEnum.Html_Resouces_Cat_Path_Value.getId());

		model.addAttribute(AppConstEnum.Html_Resource_Type_Path.getId(), AppConstEnum.Html_Resource_Type_Path_Value.getId());

		model.addAttribute(AppConstEnum.Html_Url.getId(), url(AppConstEnum.Html_Resource_Type_Path_Value.getId()+typeName));

		setDefaultPageText(typeName, model, false);

		setDynamicPageTitleAndDesc( reType + " resources" ,  "Discovery " + reType + " resources for a compassion, healthy and sustainable lifestyle." , model);

		if(dto.prodTypeUse == ProdTypeUse.RESOURCES_LINK){
			model.addAttribute(AppConstEnum.Html_Resource_Type_Links.getId(), publicService.loadProdTypeRelatedInfoUrls(dto.id));
		}

		if(dto.prodTypeUse == ProdTypeUse.RESOURCES_ENTITY){
			List<Map<String, String>> entities =publicService.loadResourceEntity(dto);
			List<String> entityTableHeaders = new LinkedList<>(entities.get(0).keySet());
			entityTableHeaders.remove(AppConstEnum.Html_Resource_Entity_Table_Inner_Url.getId());

			model.addAttribute(AppConstEnum.Html_Resource_Entity_Table_Headers.getId(), entityTableHeaders);
			model.addAttribute(AppConstEnum.Html_Resource_Entities.getId(), entities);

			setText(AppConstEnum.Html_Product_Disclaimer.getId(), PageTextEnum.OrgDisclaimer, model);
		}

		return "resourcesByTypeName";
	}

	@GetMapping("/product-cats/{catName}")
	public String getProductCatByName(@PathVariable String catName, Model model){
		model.addAttribute(AppConstEnum.Html_Product_Type_Path.getId(), AppConstEnum.Html_Product_Type_Path_Value.getId());
		setText(AppConstEnum.Html_Product_Disclaimer.getId(), PageTextEnum.ProductDisclaimer, model);


		List<ProductTypeDto> productTypeDtoList = publicService.getProductTypesByCatName(catName, AppConstEnum.Top_Cat_Product.getId());

		String trueCatName = PublicService.getKeyByValue(publicService.getProdCatNameAndUrl(),catName);
		assert trueCatName != null;

		model.addAttribute(AppConstEnum.Html_Product_Cat_Name.getId(), trueCatName);

		model.addAttribute(AppConstEnum.Html_Url.getId(), url(AppConstEnum.Html_Product_Cat_Path_Value.getId()+catName));
		model.addAttribute(AppConstEnum.Html_Top_Subject.getId(), publicService.getCatNameAndBelongedSubject().get(trueCatName));

		if(publicService.getCatNameAndColumnNumber().get(trueCatName).equals(3)){
			//it works only if 3 columns is set in publiicService.getAllProductCat()
			if(catName.equals("supplements-and-vitamins")){
				model.addAttribute(AppConstEnum.Html_Product_Types_Col1.getId(), getProductTypeColList(productTypeDtoList,
						0, 2999));
				model.addAttribute(AppConstEnum.Html_Product_Types_Col2.getId(), getProductTypeColList(productTypeDtoList,
						3000, 5000));
				model.addAttribute(AppConstEnum.Html_Product_Types_Col3.getId(), getProductTypeColList(productTypeDtoList,
						6000, 9000));
			} else if (catName.equals("dairy-alternatives")) {
				model.addAttribute(AppConstEnum.Html_Product_Types_Col1.getId(), getProductTypeColList(productTypeDtoList,
						0, 999));
				model.addAttribute(AppConstEnum.Html_Product_Types_Col2.getId(), getProductTypeColList(productTypeDtoList,
						1000, 1999));
				model.addAttribute(AppConstEnum.Html_Product_Types_Col3.getId(), getProductTypeColList(productTypeDtoList,
						2000, 4000));
			} else if(catName.equals("fruits")){
				model.addAttribute(AppConstEnum.Html_Product_Types_Col1.getId(), getProductTypeColList(productTypeDtoList,
						0, 3999));
				model.addAttribute(AppConstEnum.Html_Product_Types_Col2.getId(), getProductTypeColList(productTypeDtoList,
						4000, 4999));
				model.addAttribute(AppConstEnum.Html_Product_Types_Col3.getId(), getProductTypeColList(productTypeDtoList,
						5000, 9000));
			}

		}else {
			model.addAttribute(AppConstEnum.Html_Product_Types.getId(), productTypeDtoList);
		}

		model.addAttribute(AppConstEnum.Html_Product_Type_Path.getId(), AppConstEnum.Html_Product_Type_Path_Value.getId());

		setDefaultPageText(trueCatName, model, false);
		setDynamicPageTitleAndDesc("Discovery and compare vegan brands for " + trueCatName, "Choose vegan brands of " + trueCatName, model);

		return "productCatByName";
	}

	@GetMapping("/product-types/{typeName}")
	public String getProductTypeByName(@PathVariable String typeName, Model model){
		List<ProductDto> productDtoList = publicService.getProductsByTypeName(typeName);

		String catName =publicService.findProdCatNameByProdTypeName(typeName);
		model.addAttribute(AppConstEnum.Html_Product_Cat_Url.getId(), publicService.getProdCatNameAndUrl().get(catName));

		model.addAttribute(AppConstEnum.Html_Top_Subject.getId(), publicService.getCatNameAndBelongedSubject().get(catName));

		model.addAttribute(AppConstEnum.Html_Product_Cat_Name.getId(), catName);

		String prodType =PublicService.getKeyByValue(publicService.getProdTypeNameAndUrl(),typeName);
		model.addAttribute(AppConstEnum.Html_Product_Type_Name.getId(), prodType);

		model.addAttribute(AppConstEnum.Html_Url.getId(), url(AppConstEnum.Html_Product_Type_Path_Value.getId()+typeName));

		model.addAttribute(AppConstEnum.Html_Products.getId(), productDtoList);

		model.addAttribute(AppConstEnum.Html_Product_Path.getId(), AppConstEnum.Html_Product_Path_Value.getId());

		model.addAttribute(AppConstEnum.Html_Product_Cat_Path.getId(), AppConstEnum.Html_Product_Cat_Path_Value.getId());

		model.addAttribute(AppConstEnum.Html_Company_Path.getId(), AppConstEnum.Html_Company_Path_Value.getId());

		setText(AppConstEnum.Html_Product_Disclaimer.getId(), PageTextEnum.ProductDisclaimer, model);

		setDefaultPageText(typeName, model, false);

		setDynamicPageTitleAndDesc("Compare the Vegan Brands of "+ prodType , "Discover and compare the top vegan brands of "+ prodType + " for a compassion, healthy and sustainable lifestyle." , model);

		return "productTypeByName";
	}


	@GetMapping("/products/{prodName}")
	public String getProductByName(@PathVariable String prodName, Model model){
		ProductDto2 productDto2=publicService.getProductNameAndObject().get(prodName);

		if(productDto2==null){
			productDto2 = publicService.getProductByName(prodName);
		}

		model.addAttribute(AppConstEnum.Html_Url.getId(), url("/products/"+prodName));

		model.addAttribute(AppConstEnum.Html_Product_Dto2.getId(), productDto2);

		model.addAttribute(AppConstEnum.Html_Top_Subject.getId(), publicService.getCatNameAndBelongedSubject().get(productDto2.getCatName()));

		model.addAttribute(AppConstEnum.Html_Product_Cat_Name.getId(), productDto2.getCatName());
		model.addAttribute(AppConstEnum.Html_Product_Cat_Path.getId(), AppConstEnum.Html_Product_Cat_Path_Value.getId());
		model.addAttribute(AppConstEnum.Html_Product_Cat_Url.getId(), productDto2.getCatUrl());

		model.addAttribute(AppConstEnum.Html_Product_Type_Name.getId(), productDto2.getTypeName());
		model.addAttribute(AppConstEnum.Html_Product_Type_Path.getId(), AppConstEnum.Html_Product_Type_Path_Value.getId());
		model.addAttribute(AppConstEnum.Html_Product_Type_Url.getId(), productDto2.getTypeUrl());

		model.addAttribute(AppConstEnum.Html_Company_Path.getId(), AppConstEnum.Html_Company_Path_Value.getId());

		setText(AppConstEnum.Html_Product_Disclaimer.getId(), PageTextEnum.ProductDisclaimer, model);

		setDefaultPageText(productDto2.getBrandName() + " "+ productDto2.productName, model, false);

		setDynamicPageTitleAndDesc(productDto2.getBrandName() +" "+productDto2.productName, productDto2.getProductInfo(), model);

		model.addAttribute(AppConstEnum.Html_Meta_PageType.getId(), AppConstEnum.Html_Meta_PageType_Value_Product.getId());

		model.addAttribute(AppConstEnum.Html_World_Cat_Path.getId(), AppConstEnum.Html_World_Cat_Path_Value.getId());

		return "productByName";
	}

	@GetMapping("/stores/{storeName}")
	public String getStoreByName(@PathVariable String storeName, Model model){
		CompanyBrandsDto dto= publicService.getStoreByName(storeName);
		dto.addRootPathForParentCompanyUrl(ROOT_PATH);

		model.addAttribute(AppConstEnum.Html_Company_Dto.getId(), dto);

		model.addAttribute(AppConstEnum.Html_Service_Type_Path.getId(), AppConstEnum.Html_Service_Type_Path_Value.getId());

		setText(AppConstEnum.Html_Product_Disclaimer.getId(), PageTextEnum.OrgDisclaimer, model);

		setDefaultPageText(dto.companyName,  model, false);

		setDynamicPageTitleAndDesc(dto.getCompanyNameAndLocationSimpleVersion() , dto.getCompanyInfo(), model);

		model.addAttribute(AppConstEnum.Html_Url.getId(), url(AppConstEnum.Html_Store_Path_Value.getId()+storeName));

		model.addAttribute(AppConstEnum.Html_World_Cat_Path.getId(), AppConstEnum.Html_World_Cat_Path_Value.getId());

		return "companyByBrandName";
	}

	@GetMapping("/orgs/{brandName}")
	public String getCompanyByBrandName(@PathVariable String brandName, Model model){
		CompanyBrandsDto dto= publicService.getCompanyByBrandName(brandName);

		//if parent company url is not empty and it does not contain https:// and start with /
		//it means it is a app's org path, need add the domain
		dto.addRootPathForParentCompanyUrl(ROOT_PATH);

		model.addAttribute(AppConstEnum.Html_Company_Dto.getId(), dto);

		model.addAttribute(AppConstEnum.Html_Url.getId(), url(AppConstEnum.Html_Company_Path_Value.getId()+brandName));

		model.addAttribute(AppConstEnum.Html_World_Cat_Path.getId(), AppConstEnum.Html_World_Cat_Path_Value.getId());

		model.addAttribute(AppConstEnum.Html_Product_Path.getId(), AppConstEnum.Html_Product_Path_Value.getId());

		model.addAttribute(AppConstEnum.Html_Service_Type_Path.getId(), AppConstEnum.Html_Service_Type_Path_Value.getId());

		setText(AppConstEnum.Html_Product_Disclaimer.getId(), PageTextEnum.OrgDisclaimer, model);

		setDefaultPageText(dto.companyName,  model, false);

		setDynamicPageTitleAndDesc(dto.getCompanyNameAndLocationSimpleVersion(), dto.getCompanyInfo(), model);

		return "companyByBrandName";
	}

	@GetMapping("/search")
	public String getSearch(Model model){
		model.addAttribute(AppConstEnum.Html_Url.getId(), "/search");
		setDefaultPageText("Search", model, false);
		setDynamicPageTitleAndDesc("Search Yuveganlife", "Full-Text Search Yuveganlife Website", model);

		return "search";
	}

    @GetMapping("/submit")
    public String getAddNewOrg(Model model){
        model.addAttribute(AppConstEnum.Html_Url.getId(), "/submit");
        setDefaultPageText("Submit a New Vegan Organization or Business", model, false);
        setDynamicPageTitleAndDesc("Submit a New Vegan Organization or Business", "Submit a New Vegan Organization or Business", model);

        return "submit";
    }

	private void setDynamicPageTitleAndDesc(String pageTitle, String pageDesc, Model model){
		model.addAttribute(AppConstEnum.Html_Title.getId(), pageTitle + " - Yuveganlife");

		String shortDesc=pageDesc;
		if(!StringUtils.hasText(pageDesc)){
			shortDesc = pageTitle;
		}

		if(shortDesc.length()>200){
			shortDesc = shortDesc.substring(0, 200) +"...";
		}

		model.addAttribute(AppConstEnum.Html_Desc.getId(), shortDesc);
	}

	private String getText(PageTextEnum pageTextEnum){
		String message = messages.getMessage(pageTextEnum.getId());

		if (!StringUtils.hasText(message)) {
			message = "Yuveganlife.com Default Page";
		}

		return message;
	}

	private void setText(String htmlElement, PageTextEnum textEnum, Model model){
		String text = getText(textEnum);
		//log.debug("html element is: "+ htmlElement + "; text value is: "+ text);
		model.addAttribute(htmlElement, text);
	}

	private void setStaticPageTitleAndDesc(String pageName, Model model){
		try {
			PageTextEnum pageTitleEnum = PageTextEnum.fromPageNameWithElementName(pageName + AppConstEnum.Html_Title.getId());
			//log.debug("pageTitleEnum is: " + pageTitleEnum.getId() + " with input pageName: " + pageName);
			setText(AppConstEnum.Html_Title.getId(), pageTitleEnum, model);

			PageTextEnum pageDescEnum = PageTextEnum.fromPageNameWithElementName(pageName + AppConstEnum.Html_Desc.getId());
			//log.debug("pageDescEnum is: " + pageDescEnum.getId() + " with input pageName: " + pageName);
			setText(AppConstEnum.Html_Desc.getId(), pageDescEnum, model);
		}catch (Exception e) {
			log.error("can not set page title and desc. exception is: "+ e.getMessage());
		}
	}

	//working only for top level url (page name without "/", for example, index, about)
	private void setDefaultPageText(String pageName, Model model, boolean isStaticPage){
		// has error with YYYY-MM-DDThh:mm:ss.sTZD
		String date= AppUtils.getCurrentDateTime(AppConstEnum.Date.getId());
		model.addAttribute(AppConstEnum.Html_Modified_Time.getId(), date);

		model.addAttribute(AppConstEnum.Yuvegan_Domain.getId(), AppConstEnum.Yuvegan_Domain_Value.getId());
		model.addAttribute(AppConstEnum.Html_Root_Path.getId(), ROOT_PATH);

		model.addAttribute(AppConstEnum.Html_Meta_Article_Section.getId(), AppConstEnum.Html_Meta_Article_Section_Value.getId());

		String imagePath = AppConstEnum.Yuvegan_Domain_Value.getId()  + "/images/";
		setPageImageMeta(imagePath, pageName, model, isStaticPage);

		model.addAttribute(AppConstEnum.Html_Meta_PageType.getId(), "website");

		model.addAttribute(AppConstEnum.Html_Meta_Robots.getId(), AppConstEnum.Html_Meta_Robots_value_index.getId());

		if(isStaticPage){
			setStaticPageTitleAndDesc(pageName, model);
			model.addAttribute(AppConstEnum.Html_Url.getId(), url("/"+pageName));
		}

	}

	private String url(String path){
		return AppConstEnum.Yuvegan_Domain_Value.getId()+ ROOT_PATH +path;
	}


	private void setPageImageMeta(String imagePath, String pageName, Model model, Boolean hasImage) {
		//static page has image by default
		if(hasImage){
			model.addAttribute(AppConstEnum.Html_Thumbnail_Url.getId(), imagePath+pageName+".jpg");
		}else {
			//make it work for each post page
			ProductTypeDto postDto = (ProductTypeDto) model.getAttribute(AppConstEnum.Html_Post_Object.getId());
			if( postDto != null){
				model.addAttribute(AppConstEnum.Html_Thumbnail_Url.getId(), imagePath+AppConstEnum.Html_Post_Object.getId()+postDto.id+".jpg");
			}else {
				model.addAttribute(AppConstEnum.Html_Thumbnail_Url.getId(), imagePath+ "logo-with-name-green-brown.png");
				model.addAttribute(AppConstEnum.Html_Thumbnail_Url_Empty.getId(), true);
			}
		}

	}
	private List<ProductCategoryDto> getProductCatColList(List<ProductCategoryDto> productCategoryDto, Short start, Short end){
		List<ProductCategoryDto> result = new ArrayList<>();

		for(ProductCategoryDto dto: productCategoryDto){
			if(dto.getSortOrder() >= start && dto.getSortOrder()<= end ){
				result.add(dto);
			}
		}
		return result;
	}

	private List<ProductTypeDto> getProductTypeColList(List<ProductTypeDto> productTypeDto, Integer start, Integer end){
		List<ProductTypeDto> result = new ArrayList<>();

		for(ProductTypeDto dto: productTypeDto){
			if(dto.sortOrder >= start && dto.sortOrder<= end ){
				result.add(dto);
			}
		}
		return result;
	}


	@GetMapping("/sitegen")
	public String genSiteContent(Model model)  {
		long startTime = System.currentTimeMillis();

		model.addAttribute(AppConstEnum.Html_Url.getId(), "/siteGen");

		String status="Completed! The files were generated in: ";
		try {
			String path = servletContext.getRealPath("/");
			log.debug("server real path is: "+ path);

			status += path;
			publicService.siteGen(path);
		}catch (Exception e){
			status = "Failed: "+ e.getMessage();
			log.error("error in /sitegen request: " + status, e);
		}


		long endTime = System.currentTimeMillis();
		long totalTime = endTime - startTime;
		String totalSeconds="Site Gen Total Time: "+ totalTime/1000 +" seconds";
		model.addAttribute("totaltime", totalSeconds);

		model.addAttribute("status", status);

		setDefaultPageText("siteGen", model, false);
		setDynamicPageTitleAndDesc("Site Generation", "Site Generation", model);

		log.debug(totalSeconds);

		return "siteWork";
	}

	@GetMapping("/testsocial/{domainName}")
	public String testCrawlForCompanyAndStoreSocial(@PathVariable String domainName, Model model)  {
		long startTime = System.currentTimeMillis();

		model.addAttribute(AppConstEnum.Html_Url.getId(), "/testSocial");

		String status="Completed Task!";
		String url = "https://" + domainName;

		try {
			String path = servletContext.getRealPath("/");
			log.debug("server real path is: "+ path);

			status += path;
			publicService.testSocial(url);

			//test delete temp dir
			//publicService.copySiteToTempDir(path, "/home/bruce/temp");

		}catch (Exception e){
			status = "Failed: "+ e.getMessage();
			log.error("error in /testsocial request: " + status + " with url: "+ url) ;
		}

		long endTime = System.currentTimeMillis();
		long totalTime = endTime - startTime;
		String totalSeconds="Crawl Socials Total Time: "+ totalTime/1000 +" seconds";
		model.addAttribute("totaltime", totalSeconds);

		model.addAttribute("status", status);

		setDefaultPageText("testSocials", model, false);
		setDynamicPageTitleAndDesc("Test Socials", "Test Socials", model);

		log.debug(totalSeconds);

		return "siteWork";
	}


	@GetMapping("/testsocial2/{htmlContent}")
	public String testCrawlForCompanyAndStoreSocial2(@PathVariable String htmlContent, Model model)  {
		long startTime = System.currentTimeMillis();

		model.addAttribute(AppConstEnum.Html_Url.getId(), "/testSocial");

		String status="Completed Task!";

		List<String> result  = new ArrayList<>();

		String input= htmlContent;

		input = "<div class=\"col-md-3 social-icons\"><a href=\"https://scontent-ord5-1.cdninstagram.com/v/t51.29350-15/379574023_222099164200203_4727885163269354647_n.jpg\">image test</a>,<a href=\"http://www.facebook.com/pages/Sunflower-Bakery/138627449501203?sk=wall&filter=1\"><img src=\"https://www.sunflowerbakery.org/wp-content/uploads/2016/06/facebook-icon.png\" class=\"img-responsive\" alt=\"Facebook\"></a><a href=\"https://www.instagram.com/sunflower.bakery/\"><img src=\"https://www.sunflowerbakery.org/wp-content/uploads/2016/06/instagram-icon.png\" class=\"img-responsive\" alt=\"Instagram\"></a><a href=\"https://www.linkedin.com/company/sunflower-bakery\"><img src=\"https://www.sunflowerbakery.org/wp-content/uploads/2022/11/linkedin-icon.png\" class=\"img-responsive\" alt=\"LinkedIn\"></a></div>";

		try {
			String path = servletContext.getRealPath("/");
			log.debug("server real path is: "+ path);

			status += path;
			result = AppUtils.processSocialUrls(input);

			log.debug("result is: "+ Arrays.toString(result.toArray()));
		}catch (Exception e){
			status = "Failed: "+ e.getMessage();
			log.error("error in /testsocial request: " + status + " with html content: "+ input) ;
		}


		long endTime = System.currentTimeMillis();
		long totalTime = endTime - startTime;
		String totalSeconds="Crawl Socials Total Time: "+ totalTime/1000 +" seconds";
		model.addAttribute("totaltime", totalSeconds);

		model.addAttribute("status", status);

		setDefaultPageText("testSocials", model, false);
		setDynamicPageTitleAndDesc("Test Socials", "Test Socials", model);

		log.debug(totalSeconds);

		return "siteWork";
	}

	@GetMapping("/getsocials")
	public String crawlForCompanyAndStoreSocial(Model model)  {
		long startTime = System.currentTimeMillis();

		model.addAttribute(AppConstEnum.Html_Url.getId(), "/getSocials");

		String status="Completed Task!";
		try {
			String path = servletContext.getRealPath("/");
			log.debug("server real path is: "+ path);

			status += path;
			publicService.getSocials(path);
		}catch (Exception e){
			status = "Failed: "+ e.getMessage();
			log.error("error in /getsocials request: " +  status);

			log.error("Error", e);
		}


		long endTime = System.currentTimeMillis();
		long totalTime = endTime - startTime;
		String totalSeconds="Crawl Socials Total Time: "+ totalTime/1000 +" seconds";
		model.addAttribute("totaltime", totalSeconds);

		model.addAttribute("status", status);

		setDefaultPageText("crawlSocials", model, false);
		setDynamicPageTitleAndDesc("Crawl Socials", "Crawl Socials", model);

		log.debug(totalSeconds);

		return "siteWork";
	}

	@GetMapping("/robots.txt")
	public String getRobots(){
		return "robots.txt";
	}

	@GetMapping("/feed.xml")
	public String getFeed(){
		return "feed.xml";
	}

	@GetMapping("/getRobots")
	public String genRobots(Model model) throws IOException {
		model.addAttribute(AppConstEnum.Html_Url.getId(), "/genRobots");
		setDefaultPageText("genRobots", model, false);
		setDynamicPageTitleAndDesc("Test Get Robots Text Page", "Test Get Robots Text Page", model);

		String path = servletContext.getRealPath("/");
		log.debug("server real path is: "+ path);

		String content = publicService.getContentPageText(path, "/robots.txt");
		log.debug("content is: "+ content);
		model.addAttribute(AppConstEnum.Html_Content.getId(), content);

		return "siteWork";
	}

	@GetMapping("/getFeed")
	public String genFeed(Model model) throws IOException {
		model.addAttribute(AppConstEnum.Html_Url.getId(), "/getFeed");
		setDefaultPageText("getFeed", model, false);
		setDynamicPageTitleAndDesc("Test Get Feed XML Page", "Test Get Feed XML Page", model);

		String path = servletContext.getRealPath("/");
		log.debug("server real path is: "+ path);

		String content = publicService.getContentPageText(path, "/feed.xml");
		log.debug("content is: "+ content);
		model.addAttribute(AppConstEnum.Html_Content.getId(), content);

		return "siteWork";
	}

	@GetMapping("/404")
	public String getNotFoundPage(Model model){
		model.addAttribute(AppConstEnum.Html_Url.getId(), "/404");
		setDefaultPageText("404", model, false);
		setDynamicPageTitleAndDesc("404 Page Not Found", "404 Page Not Found", model);


		return "404.html";
	}

	@GetMapping("/disclaimer")
	public String getDisclaimer(Model model){
		model.addAttribute(AppConstEnum.Html_Url.getId(), "/disclaimer");
		setDefaultPageText("Disclaimer", model, false);
		setDynamicPageTitleAndDesc("Disclaimer", "Disclaimer", model);


		return "disclaimer.html";
	}

    @GetMapping("/terms")
    public String getTerms(Model model){
        model.addAttribute(AppConstEnum.Html_Url.getId(), "/terms");
        setDefaultPageText("Terms", model, false);
        setDynamicPageTitleAndDesc("Terms", "Terms", model);


        return "terms.html";
    }

    @GetMapping("/privacy")
    public String getPrivacy(Model model){
        model.addAttribute(AppConstEnum.Html_Url.getId(), "/privacy");
        setDefaultPageText("Privacy", model, false);
        setDynamicPageTitleAndDesc("Privacy & Cookies Policy", "Privacy & Cookies Policy", model);


        return "privacy.html";
    }

	@GetMapping("/services")
	public String getServices(Model model){
		setDefaultPageText("services", model, true);
		List<ProductCategoryDto> productCategoryDtoList = publicService.getAllProductCat(5);

		//position is the lifestyle category sort order number
		model.addAttribute(AppConstEnum.Html_Product_Cats_Col1.getId(), getProductCatColList(productCategoryDtoList,
				(short) 10000, (short) 19000));
		model.addAttribute(AppConstEnum.Html_Product_Cats_Col2.getId(), getProductCatColList(productCategoryDtoList,
				(short) 20000, (short) 29000));

		model.addAttribute(AppConstEnum.Html_Product_Cats_Col3.getId(), getProductCatColList(productCategoryDtoList,
				(short) 30000, (short) 32700));
		//IMPORTANT: signed short max value is: 32767 IMPORTANT!

		model.addAttribute(AppConstEnum.Html_Services_Cat_Path.getId(), AppConstEnum.Html_Services_Cat_Path_Value.getId());


		return "services.html";
	}

	@GetMapping("/service-cats/{catName}")
	public String getServiceCatByName(@PathVariable String catName, Model model){

		List<ProductTypeDto> typeDtoList = publicService.getProductTypesByCatName(catName, AppConstEnum.Top_Cat_Service.getId());

		String trueCatName = PublicService.getKeyByValue(publicService.getProdCatNameAndUrl(),catName);
		assert trueCatName != null;

		model.addAttribute(AppConstEnum.Html_Services_Cat_Name.getId(), trueCatName);

		model.addAttribute(AppConstEnum.Html_Url.getId(), url(AppConstEnum.Html_Services_Cat_Path_Value.getId()+catName));
		model.addAttribute(AppConstEnum.Html_Top_Subject.getId(), publicService.getCatNameAndBelongedSubject().get(trueCatName));

		model.addAttribute(AppConstEnum.Html_Services_Types.getId(), typeDtoList);

		model.addAttribute(AppConstEnum.Html_Service_Type_Path.getId(), AppConstEnum.Html_Service_Type_Path_Value.getId());

		setDefaultPageText(trueCatName, model, false);
		setDynamicPageTitleAndDesc("Vegan Directory: " + trueCatName, "Discover " + trueCatName + " for a compassion, healthy and sustainable lifestyle.", model);
		return "serviceCatByName";
	}

	@GetMapping("/services/{typeName}")
	public String getServiceTypeByName(@PathVariable String typeName, Model model){

		ProductTypeDto dto =  publicService.getServiceTypeByTypeName(typeName);

		String catName =publicService.findProdCatNameByProdTypeName(typeName);
		model.addAttribute(AppConstEnum.Html_Services_Cat_Url.getId(), publicService.getProdCatNameAndUrl().get(catName));

		model.addAttribute(AppConstEnum.Html_Top_Subject.getId(), publicService.getCatNameAndBelongedSubject().get(catName));

		model.addAttribute(AppConstEnum.Html_Services_Cat_Name.getId(), catName);

		String reType =PublicService.getKeyByValue(publicService.getProdTypeNameAndUrl(),typeName);
		model.addAttribute(AppConstEnum.Html_Service_Type_Name.getId(), reType);

		model.addAttribute(AppConstEnum.Html_Services_Cat_Path.getId(), AppConstEnum.Html_Services_Cat_Path_Value.getId());

		model.addAttribute(AppConstEnum.Html_Service_Type_Path.getId(), AppConstEnum.Html_Service_Type_Path_Value.getId());

		model.addAttribute(AppConstEnum.Html_Url.getId(), url(AppConstEnum.Html_Service_Type_Path_Value.getId()+typeName));

		setDefaultPageText(typeName, model, false);

		setDynamicPageTitleAndDesc( reType ,  "Discovery " + reType + " for a compassion, healthy and sustainable lifestyle." , model);


		List<Map<String, String>> entities =publicService.loadServiceEntity(dto);
		if(entities!=null & entities.size()>0){
			List<String> entityTableHeaders = new LinkedList<>(entities.get(0).keySet());
			entityTableHeaders.remove(AppConstEnum.Html_Resource_Entity_Table_Inner_Url.getId());

			model.addAttribute(AppConstEnum.Html_Resource_Entity_Table_Headers.getId(), entityTableHeaders);
			model.addAttribute(AppConstEnum.Html_Resource_Entities.getId(), entities);
		}

		setText(AppConstEnum.Html_Product_Disclaimer.getId(), PageTextEnum.OrgDisclaimer, model);


		return "servicesByTypeName";
	}

	@GetMapping("/world")
	public String getWorld(Model model){
		model.addAttribute(AppConstEnum.Html_Url.getId(), "/world");
		setDefaultPageText("world", model, true);

		model.addAttribute(AppConstEnum.Html_Countries_Col1.getId(), publicService.getAllCountries(1));
		model.addAttribute(AppConstEnum.Html_Countries_Col2.getId(), publicService.getAllCountries(2));
		model.addAttribute(AppConstEnum.Html_Countries_Col3.getId(), publicService.getAllCountries(3));

		model.addAttribute(AppConstEnum.Html_World_Cat_Path.getId(), AppConstEnum.Html_World_Cat_Path_Value.getId());

		return "world";
	}

	@GetMapping("/world/{countryName}")
	public String getCountryByName(@PathVariable String countryName, Model model){

		String trueCountryName = publicService.getCountryAndName().get(countryName);
		assert StringUtils.hasText(trueCountryName);

		model.addAttribute(AppConstEnum.Html_World_Cat_Path.getId(), AppConstEnum.Html_World_Cat_Path_Value.getId());

		model.addAttribute(AppConstEnum.Html_Top_Subject.getId(), AppConstEnum.Html_World.getId());
		model.addAttribute(AppConstEnum.Html_Country_Name.getId(), trueCountryName);
		model.addAttribute(AppConstEnum.Html_Country_Url.getId(), countryName);

		model.addAttribute(AppConstEnum.Html_Url.getId(), url(AppConstEnum.Html_World_Cat_Path_Value.getId()+countryName));

		setDefaultPageText(trueCountryName, model, false);
		setDynamicPageTitleAndDesc( "Vegan "+ trueCountryName ,  "Discovery vegan products and services in "+ trueCountryName , model);

		//get the states/provinces
		List<State> states = publicService.getAllStatesByCountry(trueCountryName, countryName);

		//log.debug("states for country size: "+ states.size());
		//log.debug("states for the country: "+ Arrays.toString(states.toArray()));

		// if list >10 items, split it to 3 column
		if(states.size()> 8){
			List<List<State>> lists= new LinkedList<>();
			int num = states.size()/3;
			lists.add(states.subList(0, num));
			lists.add(states.subList(num, 2*num));
			lists.add(states.subList(2*num, states.size()));

			//log.debug("after grouped into 3 columns, the list size is: "+ lists.size());
			//log.debug("after grouped into 3 columns, the list is: "+ Arrays.toString(lists.toArray()));

			model.addAttribute(AppConstEnum.Html_Col3_List.getId(), lists);
		}else{
			model.addAttribute(AppConstEnum.Html_States.getId(), states);
		}

		return "countryByName";
	}

	@GetMapping("/world/{countryName}/{stateName}")
	public String getCountryStateByName(@PathVariable("countryName") String countryName, @PathVariable("stateName") String stateName, Model model)
			throws IllegalAccessException {

		String trueCountryName = publicService.getCountryAndName().get(countryName);
		assert StringUtils.hasText(trueCountryName);

		String trueStateName = publicService.getStateAndName().get(countryName+"/"+stateName);
		assert StringUtils.hasText(trueStateName);


		model.addAttribute(AppConstEnum.Html_World_Cat_Path.getId(), AppConstEnum.Html_World_Cat_Path_Value.getId());

		model.addAttribute(AppConstEnum.Html_Top_Subject.getId(), AppConstEnum.Html_World.getId());
		model.addAttribute(AppConstEnum.Html_Country_Name.getId(), trueCountryName);
		model.addAttribute(AppConstEnum.Html_Country_Url.getId(), countryName);

		model.addAttribute(AppConstEnum.Html_Url.getId(), url(AppConstEnum.Html_World_Cat_Path_Value.getId()
				+countryName+"/"+stateName));

		model.addAttribute(AppConstEnum.Html_State_Name.getId(), trueStateName);
		model.addAttribute(AppConstEnum.Html_State_Url.getId(), stateName);

		setDefaultPageText( trueCountryName+"-"+trueStateName, model, false);
		setDynamicPageTitleAndDesc( "Vegan "+ trueStateName + ", " + trueCountryName ,  "Discovery vegan products and services in "+ trueStateName + "," + trueCountryName , model);

		//get the cities
		List<City> cities = publicService.getAllCitiesByStateAndCountry(trueCountryName, countryName, trueStateName, stateName);

		// if list >10 items, split it to 3 (column
		if(cities!=null && cities.size() >0) {
			if (cities.size() > 8) {
				List<List<City>> lists = new LinkedList<>();
				int num = cities.size() / 3;
				log.debug("the num is: " + num);
				lists.add(cities.subList(0, num));
				lists.add(cities.subList(num, 2 * num));
				lists.add(cities.subList(2 * num, cities.size()));

				model.addAttribute(AppConstEnum.Html_Col3_List.getId(), lists);
				//log.debug("after convert 3 columns of cities, the city list is: "+ Arrays.toString(lists.toArray()));
			} else {
				model.addAttribute(AppConstEnum.Html_Cities.getId(), cities);
			}
		}

		return "stateByName";
	}

	@GetMapping("/world/{countryName}/{stateName}/{cityName}")
	public String getCountryStateCityByName(@PathVariable("countryName") String countryName, @PathVariable("stateName") String stateName,
			@PathVariable("cityName") String cityName, Model model) throws IllegalAccessException {

		String trueCountryName = publicService.getCountryAndName().get(countryName);
		assert StringUtils.hasText(trueCountryName);

		model.addAttribute(AppConstEnum.Html_World_Cat_Path.getId(), AppConstEnum.Html_World_Cat_Path_Value.getId());

		model.addAttribute(AppConstEnum.Html_Top_Subject.getId(), AppConstEnum.Html_World.getId());
		model.addAttribute(AppConstEnum.Html_Country_Name.getId(), trueCountryName);
		model.addAttribute(AppConstEnum.Html_Country_Url.getId(), countryName);

		model.addAttribute(AppConstEnum.Html_Url.getId(), url(AppConstEnum.Html_World_Cat_Path_Value.getId()
				+countryName+"/"+stateName+"/"+cityName));

		String trueStateName = publicService.getStateAndName().get(countryName+"/"+stateName);
		model.addAttribute(AppConstEnum.Html_State_Name.getId(), trueStateName);
		model.addAttribute(AppConstEnum.Html_State_Url.getId(), stateName);

		String trueCityName = publicService.getCityAndName().get(countryName+"/"+stateName+"/"+cityName);
		model.addAttribute(AppConstEnum.Html_City_Name.getId(), trueCityName);
		model.addAttribute(AppConstEnum.Html_City_Url.getId(), cityName);

		setDefaultPageText( trueCountryName+"-"+trueStateName+"-"+ trueCityName, model, false);
		setDynamicPageTitleAndDesc( "Vegan "+ trueCityName +", "+ trueStateName + ", " + trueCountryName ,  "Discovery vegan products and services in " + trueCityName +","+ trueStateName + "," + trueCountryName , model);

		//set city weight for pagesearch
		String cityWeight = "8.5";

		//set weight to 10 for vancouver, toronto, ottawa, new york, LA
		if(
				(stateName.equals("british-columbia") && cityName.equals("vancouver")) ||
						(stateName.equals("ontario") && cityName.equals("toronto")) ||
						(stateName.equals("ontario") && cityName.equals("ottawa")) ||
						(stateName.equals("united-states") && cityName.equals("new-york")) ||
						(stateName.equals("california") && cityName.equals("los-angeles"))
		){
			cityWeight = "10";
		}

		model.addAttribute(AppConstEnum.Html_City_Weight.getId(), cityWeight);

		//get vegan items in the city: animals, veganism, eats, shops, events, products, services
		CityVeganProdAndServiceVO vo = publicService.getAllServicesByCity(countryName, stateName, cityName);

		List<CityVeganBizCatEnum> cityVeganBizCatEnums = vo.getCitySubTitleEnum();

//		log.debug("cityVo animal services size:  " + vo.getAnimals().size()
//				+ "\n city sub title list is: "+ Arrays.toString(cityVeganBizCatEnums.toArray()));

		if(cityVeganBizCatEnums.size()>0) {
			Map<String, String> citySubTitleKeyValueMap = new LinkedHashMap<>();

			for(CityVeganBizCatEnum n: cityVeganBizCatEnums){
				String key = n.getId();
				String value = getText(PageTextEnum.valueOf(key));
				citySubTitleKeyValueMap.put( key, value);
			}

			model.addAttribute(AppConstEnum.Html_City_Subtitles_Map.getId(), citySubTitleKeyValueMap);
			model.addAttribute(AppConstEnum.Html_City_Prods_Services.getId(), vo);

			model.addAttribute(AppConstEnum.Html_Company_Path.getId(), AppConstEnum.Html_Company_Path_Value.getId());
			model.addAttribute(AppConstEnum.Html_Store_Path.getId(), AppConstEnum.Html_Store_Path_Value.getId());
		}


		return "cityByName";
	}

	@GetMapping("/updateservices")
	public String updateCompanyServices(Model model)  {
		long startTime = System.currentTimeMillis();

		model.addAttribute(AppConstEnum.Html_Url.getId(), "/updateservices");

		String status="Completed Task!";
		String serviceName = "insertnewservices";
		try {
			String path = servletContext.getRealPath("/");
			log.debug("server real path is: "+ path);

			status += path;

			publicService.updateservices(serviceName);
		}catch (Exception e){
			status = "Failed: "+ e.getMessage();
			log.error("error in /updateservices request: " + status);
		}


		long endTime = System.currentTimeMillis();
		long totalTime = endTime - startTime;
		String totalSeconds="Update service name: " + serviceName +" spent "+ totalTime/1000 +" seconds";
		model.addAttribute("totaltime", totalSeconds);

		model.addAttribute("status", status);

		setDefaultPageText("updateServices", model, false);
		setDynamicPageTitleAndDesc("Update Services", "Update Services", model);

		log.debug(totalSeconds);

		return "siteWork";
	}

}