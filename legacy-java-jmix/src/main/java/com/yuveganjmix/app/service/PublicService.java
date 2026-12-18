package com.yuveganjmix.app.service;

import static com.yuveganjmix.app.utils.AppUtils.convertNameToPath;
import static com.yuveganjmix.entity.ProdTypeUse.PRODUCT_TYPE;

import java.io.BufferedReader;
import java.io.BufferedWriter;
import java.io.File;
import java.io.FileWriter;

import java.io.IOException;
import java.io.InputStreamReader;
import java.net.HttpURLConnection;
import java.net.URL;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.HashMap;
import java.util.LinkedHashMap;
import java.util.LinkedHashSet;
import java.util.LinkedList;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import java.util.Optional;
import java.util.Set;
import java.util.stream.Collectors;
import java.util.Comparator;

import java.util.concurrent.*;

import org.apache.commons.io.FileUtils;
import org.jsoup.HttpStatusException;
import org.slf4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.scheduling.concurrent.ThreadPoolTaskExecutor;
import org.springframework.stereotype.Service;

import org.jsoup.Jsoup;
import org.jsoup.nodes.Document;

import com.yuveganjmix.app.dto.CityVeganProdAndServiceVO;
import com.yuveganjmix.app.dto.CompanyBrandsDto;
import com.yuveganjmix.app.dto.ProductCategoryDto;
import com.yuveganjmix.app.dto.ProductDto;
import com.yuveganjmix.app.dto.ProductDto2;
import com.yuveganjmix.app.dto.ProductTypeDto;
import com.yuveganjmix.app.utils.AppConstEnum;
import com.yuveganjmix.app.utils.AppObject;
import com.yuveganjmix.app.utils.AppUtils;
import com.yuveganjmix.entity.Brand;
import com.yuveganjmix.entity.BrandProductFeature;
import com.yuveganjmix.entity.City;
import com.yuveganjmix.entity.Company;
import com.yuveganjmix.entity.CompanyProductFeature;
import com.yuveganjmix.entity.CompanyProductType;
import com.yuveganjmix.entity.CompanyStatus;
import com.yuveganjmix.entity.EnityType;
import com.yuveganjmix.entity.OrgCat;
import com.yuveganjmix.entity.PageSubTitle;
import com.yuveganjmix.entity.Product;
import com.yuveganjmix.entity.ProductCategory;
import com.yuveganjmix.entity.ProductFeature;
import com.yuveganjmix.entity.ProductHasProductFeature;
import com.yuveganjmix.entity.ProductType;
import com.yuveganjmix.entity.RelatedInfoUrlProdFeature;
import com.yuveganjmix.entity.RelatedInfoUrlProdType;
import com.yuveganjmix.entity.RelatedInfoUrlTopSubject;
import com.yuveganjmix.entity.SiteGenLog;
import com.yuveganjmix.entity.State;
import com.yuveganjmix.entity.Store;
import com.yuveganjmix.entity.StoreCarryProduct;
import com.yuveganjmix.entity.StoreFormat;
import com.yuveganjmix.entity.StoreProductType;
import com.yuveganjmix.entity.TopLevelSubject;
import com.yuveganjmix.entity.Country;

import io.jmix.core.UnconstrainedDataManager;

@Service
public class PublicService {
	@Value("${root.path}")
	private String ROOT_PATH;

	private final String DOMAIN="https://yuveganlife.com";

	private static final Logger log = org.slf4j.LoggerFactory.getLogger(PublicService.class);
	@Autowired
	private UnconstrainedDataManager dataManager;

	@Autowired
    @Qualifier("siteGenTaskExecutor")
	private ThreadPoolTaskExecutor siteGenThreadPoolTaskExecutor;

	private Map<String, String> prodCatNameAndUrl =new HashMap<>();
	private Map<String, String> prodTypeNameAndUrl =new HashMap<>();
	private Map<String, String>prodNameAndUrl=new HashMap<>();
	private Map<String, ProductDto2>productNameAndObject = new HashMap<>();

	//brandUrl should be companyInnerUrl
	private Map<String, Long> companyInnerUrlAndId = new HashMap<>(); //vegan entities from resources entity type

	private Map<String, Integer> storeInnerUrlAndId = new HashMap<>();

	private Map<String, String>catNameAndBelongedSubject= new HashMap<>();

	private Map<String, Integer>catNameAndColumnNumber = new HashMap<>();


	private Map<Integer, Integer>resourceTypeIdAndOrgCatId = new HashMap<>();

	private Map<String, String> countryUrlAndName = new HashMap<>();
	private Map<String, String> stateUrlAndName = new HashMap<>();
	private Map<String, String> cityUrlAndName = new HashMap<>();
	private Map<String, Integer>cityUrlAndId = new HashMap<>();

	public Map<String, Integer> getCatNameAndColumnNumber() {
		return catNameAndColumnNumber;
	}

	public Map<String, String> getCatNameAndBelongedSubject() {
		return catNameAndBelongedSubject;
	}

	public Map<String, ProductDto2> getProductNameAndObject(){
		return productNameAndObject;
	}

	public Map<String, String> getProdNameAndUrl() {
		return prodNameAndUrl;
	}

	public Map<String, String> getProdCatNameAndUrl() {
		return prodCatNameAndUrl;
	}

	public Map<String, String> getProdTypeNameAndUrl() {
		return prodTypeNameAndUrl;
	}

	public String findProdCatNameByProdTypeName(String url){
		String urlToName =getKeyByValue(prodTypeNameAndUrl, url);
		ProductType result =  dataManager.load(ProductType.class).query("select pt from ProductType pt join fetch ProductCategory "
				+ "where pt.productTypeName = :typeName").parameter("typeName", urlToName).maxResults(1).one();

		return result.getBelongedProductCategory().getProductCategoryName();
	}

	public List<RelatedInfoUrlTopSubject> loadTopSubjectRelatedInfoUrlList(int topSubjectId, int firstNum){

		return dataManager.load(
						RelatedInfoUrlTopSubject.class)
				.query("select riu from RelatedInfoUrlTopSubject riu " + "where riu.belongedTopSubject = :subject "
				//		+ "order by riu.sortOrder "
				)
				//.maxResults(firstNum)
				.parameter("subject", dataManager.getReference(TopLevelSubject.class, topSubjectId)).list();
	}

	public Map<PageSubTitle, List<RelatedInfoUrlProdType>> loadProdTypeRelatedInfoUrls(Integer prodTypeId){
		List<RelatedInfoUrlProdType> list =  dataManager.load(RelatedInfoUrlProdType.class)
				.query("select riu from RelatedInfoUrlProdType riu "
						+ "where riu.belongedProductType = :prodType "
						+ "order by riu.pageSubTitle.sortOrder, riu.sorOrder, riu.name "
				)
				.parameter("prodType", dataManager.getReference(ProductType.class, prodTypeId)).list();

		Map<PageSubTitle, List<RelatedInfoUrlProdType>> map = list.stream()
				.collect(Collectors.groupingBy(RelatedInfoUrlProdType::getPageSubTitle,
						LinkedHashMap::new,
						Collectors.toList()));

		return map;
	}

	public ProductTypeDto getServiceTypeByTypeName(String typeName){
		String trueName=getKeyByValue(prodTypeNameAndUrl, typeName);

//		if(typeName.equals("veganic-farms")){
//			log.error("request is: "+ typeName + ", true name is: "+ trueName);
//		}

		//use pageurl instead of true name
		ProductType productType = dataManager.load(ProductType.class)
				.query("select pt from ProductType pt "
						+ "where pt.pageUrl = :pageUrl and pt.belongedProductCategory.belongedSubject.id = 5 "
				).parameter("pageUrl", typeName)
				.maxResults(1).one();

		//log.error("result is: "+ productType);

		ProductTypeDto dto = new ProductTypeDto(productType);

		return dto;
	}


	public ProductTypeDto getResourceTypeByTypeName(String typeName){
		String trueName=getKeyByValue(prodTypeNameAndUrl, typeName);

		ProductType productType = dataManager.load(ProductType.class)
				.query("select pt from ProductType pt "
						+ "where pt.productTypeName = :trueName  and pt.belongedProductCategory.belongedSubject.id = 3 "
				).parameter("trueName", trueName)
				.maxResults(1).one();

		ProductTypeDto dto = new ProductTypeDto(productType);

		resourceTypeIdAndOrgCatId.put(474, 4); //474 - vegan restaurants ;  4 - org cat vegan restaurants

		resourceTypeIdAndOrgCatId.put(469, 90); //469 - Vegan Accommodations ; 90 - Entity Type vegan accommodation

		resourceTypeIdAndOrgCatId.put(473, 52); // 473 - vegan investment resource type;  52 - org cat vegan investment

		resourceTypeIdAndOrgCatId.put(480, 50); //480 - vegan stores re type; 50 - entity type store

		resourceTypeIdAndOrgCatId.put(460, 20); //460 - vegan company re type; 20 - entity type manufacture

		resourceTypeIdAndOrgCatId.put(462, 41); //460 - vegan organic farm re type; 41 - org cat vegan organic farm

		resourceTypeIdAndOrgCatId.put(463, 2); //463 - animal sanctuary; 2 - org cat animal sanctuary

		resourceTypeIdAndOrgCatId.put(476, 1); //476 - vegan society; 1 - org cat society

		resourceTypeIdAndOrgCatId.put(499, 54); //499 - vegan community; 54 - org cat community

		resourceTypeIdAndOrgCatId.put(510, 5); //510 - vegan bakery; 54- org cat vegan bakery

		resourceTypeIdAndOrgCatId.put(509, 20); //509 - vegan public traded company; 20 - org cat company

		resourceTypeIdAndOrgCatId.put(511, 48); //511 - vegan charities and npos; 48 - org cat charities

		resourceTypeIdAndOrgCatId.put(514, 0); //514 - vegan biz and org in greater vancouver; 0 - company table and store table

		resourceTypeIdAndOrgCatId.put(529, 22); //522 - vegan festivals, expos, events; 22 - org cat festival event

		resourceTypeIdAndOrgCatId.put(540, 51); //540 - vegan media orgs; 51 - org cat media org

		resourceTypeIdAndOrgCatId.put(541, 0); //541 - vegan biz and org in BC except greater vancouver; 0 - company table and store table

		return dto;
	}

	public List<Map<String, String>> loadServiceEntity(ProductTypeDto dto) {
		String companyOrderBy = "order by cpt.sortOrder, cpt.company.companyName ";
		final String eventOrderBy = "order by cpt.company.sortOrder, cpt.company.publicStockInfo, cpt.company.companyName ";

		//for event service product type: conference or festival
		if(dto.id == 585 || dto.id == 688 ){
			companyOrderBy = eventOrderBy;
		}

		final String storeOrderBy = "order by cpt.sortOrder, cpt.store.storeName ";

		Integer id = dto.id;

		List<Map<String, String>> result = new LinkedList<Map<String, String>>();
		//store and shop service cat id is: 647
		Integer catId = dto.belongedProductCategoryId;

		//vegan market (service type id 672) which is in vegan stores service category but not in store company type
		if(catId != 647 || (catId == 647 && id == 672)) {
			List<Company> companies = dataManager.load(Company.class)
					//cpt.company.ifVeganCompany = true
					.query("select cpt.company from CompanyProductType cpt where "
							+ "cpt.productType.id  = :id and  cpt.company.companyStatus = 10 " + companyOrderBy)
					.parameter("id", id)
					.list();

			setResourceEntityCompanyInfo(companies, result, id);
		}else {
			List<Store> stores =  dataManager.load(Store.class).query("select cpt.store from StoreProductType cpt where "
							+ "cpt.productType.id  = :id "
							//+ "and cpt.store.storeStatus = 10 "
							+ "and ( cpt.store.closedYear = '' or cpt.store.closedYear IS NULL ) "
							+ storeOrderBy
					)
					.parameter("id", id)
					.list();

			setResourceEntityStoreInfo(stores, result, id);
		}

		return result;
	}

	public List<Country> getAllCountries(int column){
		String conStr = "";
		String orderStr="";
		if(column == 1){
			conStr = " (c.region = 'Americas' or c.region='Africa') and ";
			orderStr="desc ";
		}else if(column == 2){
			conStr = " (c.region = 'Asia' or c.region='Oceania') and ";
		}else if(column ==3){
			conStr = " c.region = 'Europe' and ";
		}else if(column == 0){ //used for generating website
			conStr = "";
		}

		List<Country> countries = dataManager.load(Country.class)
				.query("select  c from Country c "
						+ "where "
						+ conStr
						+ "(c.id in (select distinct co.locationCountry.id from Company co where co.locationCountry.id = c.id ) "
						+ "or c.id in (select distinct s.locationCountry.id from Store s where s.locationCountry.id = c.id ) )"
						+ "order by c.sortOrder, c.region "
						+ orderStr
						+ ", c.name "
				)
				.list();

		for(Country country: countries) {
			countryUrlAndName.putIfAbsent(country.getNameUrl(), country.getName());
		}

		return countries;

	}

	public Map<String, String> getCountryAndName(){
		return countryUrlAndName;
	}

	public Map<String, String> getStateAndName(){
		return stateUrlAndName;
	}

	public Map<String, String> getCityAndName(){
		return cityUrlAndName;
	}

	public List<State> getAllStates(){
		List<State> states = dataManager.load(State.class)
				.query("select  s from State s "
						+ "where (s.id in (select distinct co.locationState.id from Company co where co.locationState.id = s.id ) "
						+ "or s.id in (select distinct ss.locationState.id from Store ss where ss.locationState.id = s.id ) )"
						+ "order by s.sortOrder, s.name ")
				.list();

		for(State state: states) {
			stateUrlAndName.putIfAbsent(state.getCountryId().getNameUrl()+"/"+state.getNameUrl(), state.getName());
		}

		return states;
	}
	public List<State> getAllStatesByCountry(String trueCountryName, String countryNameUrl){

		List<State> states = dataManager.load(State.class)
				.query("select  s from State s "
						+ "where s.countryId.name = :name "
						+ "and (s.id in (select distinct co.locationState.id from Company co where co.locationState.id = s.id ) "
						+ "or s.id in (select distinct ss.locationState.id from Store ss where ss.locationState.id = s.id ) )"
						+ "order by s.sortOrder, s.name ")
				.parameter("name", trueCountryName)
				.list();

		for(State state: states) {
			stateUrlAndName.putIfAbsent(countryNameUrl+"/"+state.getNameUrl(), state.getName());
		}

		return states;
	}

	public List<City> getAllCities(){
		List<City> cities = dataManager.load(City.class)
				.query("select  c from City c "
						+ "where (c.id in (select distinct co.locationCity.id from Company co where co.locationCity.id = c.id ) "
						+ "or c.id in (select distinct ss.locationCity.id from Store ss where ss.locationCity.id = c.id ) )"
						+ "order by c.sortOrder, c.name ")
				.list();

		for(City city: cities) {
			cityUrlAndName.putIfAbsent(city.getStateId().getCountryId().getNameUrl()+"/"+city.getStateId().getNameUrl()+"/"+city.getNameUrl(), city.getName());
			cityUrlAndId.putIfAbsent(city.getStateId().getCountryId().getNameUrl()+"/"+city.getStateId().getNameUrl()+"/"+city.getNameUrl(), city.getId());
		}

		return cities;
	}

	public List<City> getAllCitiesByStateAndCountry(String trueCountryName, String countryName, String trueStateName, String stateName){
		List<City> cities = dataManager.load(City.class)
				.query("select  c from City c "
						+ "where c.countryId.name = :countryName "
						+ "and c.stateId.name = :stateName  "
						+ "and (c.id in (select distinct co.locationCity.id from Company co where co.locationCity.id = c.id ) "
						+ "or c.id in (select distinct ss.locationCity.id from Store ss where ss.locationCity.id = c.id ) )"
						+ "order by  c.name ")  //c.sortOrder,
				.parameter("countryName", trueCountryName)
				.parameter("stateName", trueStateName)
				.list();

		for(City city: cities) {
			cityUrlAndName.putIfAbsent(countryName+"/"+stateName+"/"+city.getNameUrl(), city.getName());
			cityUrlAndId.putIfAbsent(countryName+"/"+stateName+"/"+city.getNameUrl(), city.getId());
		}

		return cities;
	}

	public CityVeganProdAndServiceVO getAllServicesByCity(String countryUrl, String stateUrl, String cityUrl){
		CityVeganProdAndServiceVO vo = new CityVeganProdAndServiceVO();

        final String veganCondition =
                "and ( cpt.company.closedYear = '' or cpt.company.closedYear IS NULL ) and (cpt.company.veganEndYear IS NULL or cpt.company.veganEndYear ='' ) ";

		final String cptTypeQuery = "select distinct cpt from CompanyProductType cpt "
				+ "where cpt.productType.id  = :typeId and cpt.company.locationCity.id = :cityId ";

		final String cptQuery = "select distinct cpt from CompanyProductType cpt "
				+ "where cpt.productType.belongedProductCategory.id  = :catId and cpt.company.locationCity.id = :cityId "
				+ veganCondition;

		final String cptQueryIn = "select distinct cpt from CompanyProductType cpt "
				+ "where cpt.productType.belongedProductCategory.id  IN :catIds and cpt.company.locationCity.id = :cityId "
				+ veganCondition;

		final String cptOrderBy = "order by  cpt.productType.sortOrder, cpt.productType.productTypeName,  cpt.company.ifVeganCompany desc, cpt.company.sortOrder, cpt.company.companyName ";

		final String cptShopQuery = "select distinct cpt from StoreProductType cpt "
				+ "where cpt.productType.belongedProductCategory.id  = :catId and cpt.store.locationCity.id = :cityId "
				+ "and ( cpt.store.closedYear = '' "
				+ "or cpt.store.closedYear IS NULL ) and (cpt.store.veganEndYear IS NULL or cpt.store.veganEndYear ='' ) ";


		final String cptShopOrderBy = "order by  cpt.productType.sortOrder, cpt.productType.productTypeName, cpt.store.sortOrder, cpt.store.storeName ";

		Integer cityId = cityUrlAndId.get(countryUrl+"/"+stateUrl+"/"+cityUrl);

		//get animal services companies
		List<CompanyProductType> animals = dataManager.load(CompanyProductType.class).query(cptQuery + cptOrderBy)
				.parameter("catId", 636)
				.parameter("cityId", cityId)
				.list();
		addAppObjects(animals, vo.getAnimals());

		List<CompanyProductType> veganisms = dataManager.load(CompanyProductType.class).query(cptQuery + cptOrderBy)
				.parameter("catId", 649)
				.parameter("cityId", cityId)
				.list();
		addAppObjects(veganisms, vo.getVeganism());

		List<CompanyProductType> environments = dataManager.load(CompanyProductType.class).query(cptQuery + cptOrderBy)
				.parameter("catId", 659)
				.parameter("cityId", cityId)
				.list();
		addAppObjects(environments, vo.getEnvironment());

		List<CompanyProductType> healths = dataManager.load(CompanyProductType.class).query(cptQuery + cptOrderBy)
				.parameter("catId", 648)
				.parameter("cityId", cityId)
				.list();
		addAppObjects(healths, vo.getHealth());

		//for food service and meal delivery service, and catering service 2024.08.03
		List<CompanyProductType> eats = dataManager.load(CompanyProductType.class).query(cptQueryIn + cptOrderBy)
				.parameter("catIds", Arrays.asList(637, 656, 660))
				.parameter("cityId", cityId)
				.list();
		addAppObjects(eats, vo.getEats());

		//travel service cat id is 641
		List<Company> events = dataManager.load(Company.class).query(
				"select c from Company c where c.belongedOrgCat.entityType  = :catType "
				+ "and c.locationCity.id = :cityId order by c.sortOrder ")
				.parameter("catType", EnityType.fromId(60)) //event org cat type
				.parameter("cityId", cityId)
				.list();

		for(Company company: events){
			vo.getEvents().add(new CompanyBrandsDto(company));
		}

		List<StoreProductType> shops = dataManager.load(StoreProductType.class).query(cptShopQuery + cptShopOrderBy)
				.parameter("catId", 647)
				.parameter("cityId", cityId)
				.list();
		addAppObjectsForShops(shops, vo.getShops());

		//hotels etc
		List<CompanyProductType> hotels = dataManager.load(CompanyProductType.class).query(cptQuery + cptOrderBy)
				.parameter("catId", 642)
				.parameter("cityId", cityId)
				.list();
		addAppObjects(hotels, vo.getHotels());

		//farms
		List<CompanyProductType> farms = dataManager.load(CompanyProductType.class).query(cptTypeQuery + cptOrderBy)
				.parameter("typeId", 580)
				.parameter("cityId", cityId)
				.list();
		addAppObjects(farms, vo.getFarms());

		final String prodQuery = "select distinct p from Product p "
				+ "where p.belongedProductType.belongedProductCategory.belongedSubject.id  < 3 "
				+ "and p.belongedBrand.belongedCompany.locationCity.id = :cityId "
                + "and p.belongedBrand.belongedCompany.closedYear  = ''  ";
		final String prodOrderBy = "order by  p.belongedProductType.belongedProductCategory.belongedSubject.id, "
				+ "p.belongedProductType.belongedProductCategory.productCategoryName,  "
				+ "p.belongedBrand.belongedCompany.ifVeganCompany desc, p.belongedBrand.belongedCompany.sortOrder, "
				+ "p.belongedBrand.belongedCompany.companyName ";

		//for food and lifestyle products: subject id is: 1 and 2
		List<Product> products = dataManager.load(Product.class)
				.query(prodQuery + prodOrderBy)
				.parameter("cityId", cityId)
				.list();
		addProductsToAppObjects(products, vo.getProducts());

		//services
		final String cptServiceQuery = "select distinct cpt from CompanyProductType cpt "
				+ "where cpt.productType.belongedProductCategory.id NOT IN ( 636, 649, 648, 637, 647, 653, 662, 659, 642, 656, 660 )  " //animal, veganism, health, eats, shops, mfgs, events, environment, accommodations, delivery, catering planning and training
				+ "and  cpt.productType.id <> 585 " //exclude expo, event, festival
				+ "and  cpt.productType.id <> 580 " // veganic farms
				+ "and cpt.company.locationCity.id = :cityId "
                + "and cpt.company.closedYear = '' ";
		final String cptServiceOrderBy = "order by  cpt.productType.sortOrder, cpt.productType.productTypeName,  cpt.company.ifVeganCompany desc, cpt.company.sortOrder, cpt.company.companyName ";

		List<CompanyProductType> services = dataManager.load(CompanyProductType.class).query(cptServiceQuery + cptServiceOrderBy)
				.parameter("cityId", cityId)
				.list();
		addAppObjects(services, vo.getServices());

		//add mfg services such as knowledge base, private mfg.
		final String cptServiceQuery2 = "select distinct cpt from CompanyProductType cpt "
				+ "where cpt.productType.id IN ( 700, 711, 733, 752, 769)  " //mfg education; mfg kb; mfg research; mfg grant; private label mfg
				+ "and cpt.company.locationCity.id = :cityId ";

		List<CompanyProductType> services2 = dataManager.load(CompanyProductType.class).query(cptServiceQuery2 + cptServiceOrderBy)
				.parameter("cityId", cityId)
				.list();
		addAppObjects(services2, vo.getServices());

		return vo;
	}

	private void addProductsToAppObjects(List<Product> products, Map<String, Set<AppObject>> appMap){
		if(products.size()>0){
			String prodCat="";
			for(Product p: products){
				prodCat = p.getBelongedProductType().getBelongedProductCategory().getProductCategoryName();

				if(!appMap.containsKey(prodCat)){
					appMap.put(prodCat, new LinkedHashSet<AppObject>());
				}

				appMap.get(prodCat).add(new AppObject(p.getBelongedBrand().getBrandName(),
						p.getBelongedBrand().getIfVeganBrand().toString(), p.getBelongedBrand().getBelongedCompany().getPageUrl())
				);
			}
		}
	}

	private void addAppObjects(List<CompanyProductType> cpts, Map<String, Set<AppObject>> appMap){
		if(cpts.size()>0){
			String prodType="";
			for(CompanyProductType cpt: cpts){
				prodType = cpt.getProductType().getProductTypeName();

				if(!appMap.containsKey(prodType)){
					appMap.put(prodType, new LinkedHashSet<AppObject>());
				}

				appMap.get(prodType).add(new AppObject(
						cpt.getCompany().getCompanyName(), cpt.getCompany().getIfVeganCompany().toString(), cpt.getCompany().getPageUrl())
				);
			}
		}
	}

	private void addAppObjectsForShops(List<StoreProductType> cpts, Map<String, Set<AppObject>> appMap){
		if(cpts.size()>0){
			String prodType="";
			for(StoreProductType cpt: cpts){
				prodType = cpt.getProductType().getProductTypeName();

				if(!appMap.containsKey(prodType)){
					appMap.put(prodType, new LinkedHashSet<AppObject>());
				}

				appMap.get(prodType).add(new AppObject(cpt.getStore().getStoreName(), cpt.getStore().getIfVeganStore().toString(), cpt.getStore().getPageUrl()));
			}
		}
	}

	public void updateservices(String serviceName){

		if("insertnewservices".equals(serviceName)){

//			//0
//			List<Brand> bs = dataManager.load(Brand.class).query(
//							"select c from Brand c where c.pageUrl is null or c.pageUrl = '' ") //
//					.list();
//
//			for(Brand company: bs){
//				company.setPageUrl(AppUtils.convertNameToPath(company.getBrandName()));
//				dataManager.save(company);
//			}
//
//			for(ProductType store: pt){
//				store.setPageUrl(AppUtils.convertNameToPath(store.getProductTypeName()));
//				dataManager.save(store);
//			}


			return;
		}
	}

	public List<Map<String, String>> loadResourceEntity(ProductTypeDto dto){
		final String companyOrderBy = "order by c.sortOrder, c.companyName ";
		final String storeOrderBy = "order by c.sortOrder, c.storeName ";

		Integer id = dto.id;

		List<Map<String, String>> result = new LinkedList<Map<String, String>>();
		Integer catNameId = resourceTypeIdAndOrgCatId.get(id);

		//this block is used to get entity cat from database
		if(id == 474 //vegan restaurants
				|| id== 473 //vegan investment
				|| id == 462 //veganic farm
				|| id == 463 //animal sanctuary
				|| id == 476 //vegan society
				|| id == 499 //vegan community
				|| id == 510 //vegan bakery
				|| id == 511 //vegan charities
				|| id == 529 //vegan festival, expo, events
				|| id == 540 //vegan media orgs

		 ){
			List<Company> companies = dataManager.load(Company.class).query("select c from Company c where c.ifVeganCompany = true "
							+ "and c.belongedOrgCat  = :cat "
							+ companyOrderBy
					)
					.parameter("cat", dataManager.getReference(OrgCat.class, catNameId)).list();

			setResourceEntityCompanyInfo(companies, result, id);
		}

		//for vegan company or store with job postings
		if(id == 859){
			List<Company> companies = dataManager.load(Company.class).query("select c from Company c where c.ifVeganCompany = true "
							+ "and (c.companyJobUrl is not null and c.companyJobUrl <> '' ) "
							+ "and c.companyStatus = :status "
							+ companyOrderBy
					)
					.parameter("status", CompanyStatus.fromId(10))
					.list();

			setResourceEntityCompanyInfo(companies, result, id);

			List<Store> stores =  dataManager.load(Store.class).query("select c from Store c where c.ifVeganStore = true "
							//+ "and c.storeStatus = :status "
							+ "and (c.companyJobUrl is not null  and c.companyJobUrl <> '') "
							+ "and c.storeStatus = :status "
							+ storeOrderBy
					)
					.parameter("status", CompanyStatus.fromId(10))
					.list();


			setResourceEntityStoreInfo(stores, result, id);
		}

		//this block for public traded vegan companies
		if(id == 509){
			List<Company> companies = dataManager.load(Company.class).query("select c from Company c where c.ifVeganCompany = true "
							+ "and c.publicStockInfo is not null and c.belongedOrgCat.entityType <> :entityType "
							+ companyOrderBy
					)
					.parameter("entityType", EnityType.fromId(60)) //entity type: event
					//Todo: need exclude non profit orgs also!!
					.list();

			setResourceEntityCompanyInfo(companies, result, id);

			List<Store> stores =  dataManager.load(Store.class).query("select c from Store c where c.ifVeganStore = true "
							//+ "and c.storeStatus = :status "
							+ "and c.publicStockInfo is not null "
							+ storeOrderBy
					)
					//.parameter("status", CompanyStatus.fromId(10))
					.list();


			setResourceEntityStoreInfo(stores, result, id);

		}

		//this block is used to get the entity resources from java enum
		if(id == 469 //Vegan Accommodations //469 has been deleted on jun 24, 2024
				|| id == 460 //vegan companies
		){
			List<Company> companies = dataManager.load(Company.class).query("select c from Company c where c.ifVeganCompany = true "
							+ "and ( c.belongedOrgCat.entityType  = :cat  or  c.belongedOrgCat.entityType  =  10 ) "
                            + "and ( c.belongedOrgCat.id not in (1, 2, 3, 48, 51) ) "
							+ companyOrderBy
					)
					.parameter("cat", EnityType.fromId(catNameId))
					.list();

			log.debug("companies size is: "+ companies.size()
					+ "; entity type is: "+ catNameId);

			setResourceEntityCompanyInfo(companies, result, id);
		}

		//only used for stores
		if(id == 480 // vegan store resource type
		){
			List<Store> stores =  dataManager.load(Store.class).query("select c from Store c where c.ifVeganStore = true "
							//+ "and c.storeStatus = :status "
							+ "and c.belongedOrgCat.entityType  = :cat "
							+ storeOrderBy
					)
					.parameter("cat", EnityType.fromId(catNameId))
					//.parameter("status", CompanyStatus.fromId(10))
					.list();

			log.debug("stores size is: "+ stores.size()
					+ "; entity type is: "+ catNameId);

			setResourceEntityStoreInfo(stores, result, id);
		}

		//only used for vegan biz and orgs in greater vancouver
		if(id== 514){
			List<Company> companies = dataManager.load(Company.class).query("select c from Company c where c.ifVeganCompany = true "
							+ "and c.locationCity.id IN ("
							+ "17145, 16761, 17193, 16885, 16253, " //Vancouver, North Van, West Van, Richmond, Burnaby
							+"16155, 16597,  16366, 17202, " //Aldergrove, Langley, Delta, White Rock
							+"17089, 16843,  16839, 16826, 16742, 16696, 16656, 16335 " //Surrey, Port Moody, Port Coquitlam, Pitt Meadows, New Westminster, Mission, Maple Ridge, Coquitlam
							+ ") "
							+ companyOrderBy
					)
					.list();

			setResourceEntityCompanyInfo(companies, result, id);

			List<Store> stores =  dataManager.load(Store.class).query("select c from Store c where c.ifVeganStore = true "
							+ "and c.locationCity.id IN ("
							+ "17145, 16761, 17193, 16885, 16253, " //Vancouver, North Van, West Van, Richmond, Burnaby
							+"16155, 16597,  16366, 17202, " //Aldergrove, Langley, Delta, White Rock
							+"17089, 16843,  16839, 16826, 16742, 16696, 16656, 16335 " //Surrey, Port Moody, Port Coquitlam, Pitt Meadows, New Westminster, Mission, Maple Ridge, Coquitlam
							+ ") "
							+ storeOrderBy
					)
					.list();

			setResourceEntityStoreInfo(stores, result, id);
		}

		//only used for vegan biz and orgs in british columbia except greater vancouver
		if(id== 541){
			List<Company> companies = dataManager.load(Company.class).query("select c from Company c where c.ifVeganCompany = true "
							+ "and c.locationState.id = 875 "
							+ "and c.locationCity.id NOT IN ("
							+ "17145, 16761, 17193, 16885, 16253, " //Vancouver, North Van, West Van, Richmond, Burnaby
							+"16155, 16597,  16366,17202, " //Aldergrove, Langley, Delta, White Rock
							+"17089, 16843,  16839, 16826, 16742, 16696, 16656, 16335 " //Surrey, Port Moody, Port Coquitlam, Pitt Meadows, New Westminster, Mission, Maple Ridge, Coquitlam
							+ ") "
							+ companyOrderBy
					)
					.list();

			setResourceEntityCompanyInfo(companies, result, id);

			List<Store> stores =  dataManager.load(Store.class).query("select c from Store c where c.ifVeganStore = true "
							+ "and c.locationState.id = 875 "
							+ "and c.locationCity.id NOT IN ("
							+ "17145, 16761, 17193, 16885, 16253, " //Vancouver, North Van, West Van, Richmond, Burnaby
							+"16155, 16597,  16366, 17202, " //Aldergrove, Langley, Delta, White Rock
							+"17089, 16843,  16839, 16826, 16742, 16696, 16656, 16335 " //Surrey, Port Moody, Port Coquitlam, Pitt Meadows, New Westminster, Mission, Maple Ridge, Coquitlam
							+ ") "
							+ storeOrderBy
					)
					.list();

			setResourceEntityStoreInfo(stores, result, id);
		}

		//Metro Vancouver vegan eateries
		if(id== 877){
			List<Company> companies = dataManager.load(Company.class).query("select c from Company c "
							+ "where c.ifVeganCompany = true "
							+ "and (c.belongedOrgCat.id  =  4 " //vegan restaurant org cat id
							+ "or c.belongedOrgCat.id = 5 " //vegan bakery cat id
							+ "or c.belongedOrgCat.id = 16 " //vegan meal delivery cat id
							+ "or c.belongedOrgCat.id = 17 " //vegan meal prep delivery cat id
							+ "or c.belongedOrgCat.id = 18 " //vegan meal kit delivery cat id
							+ "or c.id IN (5, 1039 )) " //vegan pudding co., whisk cafe
							+ "and c.locationCity.id IN ("
							+ "17145, 16761, 17193, 16885, 16253, " //Vancouver, North Van, West Van, Richmond, Burnaby
							+"16155, 16597,  16366, 17202, " //Aldergrove, Langley, Delta, White Rock
							+"17089, 16843,  16839, 16826, 16742, 16656, 16335 " //Surrey, Port Moody, Port Coquitlam, Pitt Meadows, New Westminster, Maple Ridge, Coquitlam
							+ ") "
							+ companyOrderBy
					)
					.list();

			setResourceEntityCompanyInfo(companies, result, id);
		}


		return result;
	}

	private void setResourceEntityStoreInfo(List<Store> stores, List<Map<String, String>> result, Integer resourceTypeId ) {
		for (Store store : stores) {
			Map<String, String> map = new LinkedHashMap<>();
			map.put(AppConstEnum.Html_Resource_Entity_Table_Name.getId(), store.getStoreName());

			String innerUrl = convertNameToPath(store.getStoreName());
			map.put(AppConstEnum.Html_Resource_Entity_Table_Inner_Url.getId(), ROOT_PATH + AppConstEnum.Html_Store_Path_Value.getId() + innerUrl);

			map.put(AppConstEnum.Html_Resource_Entity_Table_Store_Type.getId(), store.getBelongedOrgCat().getName());

			//biz in greater vancouver area
			if (resourceTypeId.equals(514)
					|| resourceTypeId.equals(541) //biz in bc except greater vancouver
			) {
				map.put(AppConstEnum.Html_Resource_Entity_Table_City.getId(), store.getLocationCity() == null ? "" : store.getLocationCity().getName());
				map.put(AppConstEnum.Html_Resource_Entity_Table_Founded_Year.getId(), store.getStartYear());
			}else{
				//for resource as stores
				if(resourceTypeId.equals(480)) {
					String formatName = StoreFormat.getFormatName(store.getStoreFormat());
					map.put(AppConstEnum.Html_Resource_Entity_Table_Store_Format.getId(), formatName);

				}

				//for other resource types; all the columns will align with the columns in company table
				map.put(AppConstEnum.Html_Resource_Entity_Table_Country.getId(), store.getLocationCountry().getName());
				map.put(AppConstEnum.Html_Resource_Entity_Table_State.getId(), store.getLocationState() == null ? "" : store.getLocationState().getName());
				map.put(AppConstEnum.Html_Resource_Entity_Table_City.getId(), store.getLocationCity() == null ? "" : store.getLocationCity().getName());
				map.put(AppConstEnum.Html_Resource_Entity_Table_Founded_Year.getId(), store.getStartYear());
			}

			map.put(AppConstEnum.Html_Resource_Entity_Table_IF_WOMEN_FOUND.getId(),
					(store.getIfWomanOwned()!=null && store.getIfWomanOwned())?checkMark:"");

			result.add(map);

			//set store name and inner url temp cache
			storeInnerUrlAndId.put(innerUrl, store.getId());
		}
	}

	private void setResourceEntityCompanyInfo(List<Company> companies, List<Map<String, String>> result, Integer resourceTypeId ){
		for(Company company: companies){
			Map<String, String > map= new LinkedHashMap<>();
			map.put(AppConstEnum.Html_Resource_Entity_Table_Name.getId(), company.getCompanyName());

			String innerUrl =  convertNameToPath(company.getCompanyName());
			map.put(AppConstEnum.Html_Resource_Entity_Table_Inner_Url.getId(),
					ROOT_PATH + AppConstEnum.Html_Company_Path_Value.getId() + innerUrl );

			//for events, add month date, how many days
			if(resourceTypeId.equals(585)//vegan events
				|| resourceTypeId.equals(688) //vegan conferences
			)
			{
				map.put(AppConstEnum.Html_Resource_Entity_Table_Event_Date.getId(), company.getPublicStockInfo());
				map.put(AppConstEnum.Html_Resource_Entity_Table_Event_During.getId(), company.getSaleToRegions());
				map.put(AppConstEnum.Html_Resource_Entity_Table_Event_Fee.getId(), company.getExtraField1());
				map.put(AppConstEnum.Html_Resource_Entity_Table_Event_Format.getId(), company.getContactPersonTwitter());
			}

			//add if replay
			if(resourceTypeId.equals(688)){
				map.put(AppConstEnum.Html_Resource_Entity_Table_Replay.getId(), "");
				List<CompanyProductType> proTypeList =  company.getProductTypes();
				for(CompanyProductType type: proTypeList){
					if(type.getProductType().getProductTypeName().toLowerCase().contains("summits")
							&& type.getNotes()!=null
							&& type.getNotes().toLowerCase().contains("replay")
					){
						map.put(AppConstEnum.Html_Resource_Entity_Table_Replay.getId(), checkMark);
						break;
					}
				}
			}

			if(resourceTypeId.equals(469) //Vegan Accommodations
					|| resourceTypeId.equals(460) //Vegan Companies
					|| resourceTypeId.equals(509) //public traded vegan companies
					|| resourceTypeId.equals(514) //Vegan companies and orgs in greater vancouver
					|| resourceTypeId.equals(541) //biz in bc except greater vancouver
			){
				map.put(AppConstEnum.Html_Resource_Entity_Table_Company_Type.getId(), company.getBelongedOrgCat().getName());
			}

			if(resourceTypeId.equals(877) ){ //vegan eateries in metro vancouver
				//eater type
				String eateryType = "";
				String companyType;
				List<CompanyProductType>  types = company.getProductTypes();
				for(CompanyProductType type: types) {
					companyType = type.getProductType().getProductTypeName();

					if (companyType.contains("baker")
					) {
						eateryType = "Vegan bakery";
						break;
					}

					if (companyType.contains("restaurant")
					) {
						eateryType = "Vegan restaurant";
						break;
					}

					if (companyType.contains("cafe")
					) {
						eateryType = "Vegan cafe, tea, and juice bar";
						break;
					}

					if (companyType.contains("takeout")
					) {
						eateryType = "Vegan takeout";
						break;
					}

					if (companyType.contains("stand")
					) {
						eateryType = "Vegan stand";
						break;
					}

					if (companyType.contains("truck")
					) {
						eateryType = "Vegan food truck";
						break;
					}

					if (companyType.contains("ice cream")
					) {
						eateryType = "Vegan ice cream shop";
						break;
					}

					if (companyType.contains("delivery")
					) {
						eateryType = "Vegan meal delivery";
						break;
					}

				}
				map.put(AppConstEnum.Html_Resource_Entity_Table_Company_Type.getId(), eateryType);
			}

			if(resourceTypeId.equals(514) //greater vancouver
					|| resourceTypeId.equals(541) //biz in bc except greater vancouver
					|| resourceTypeId.equals(877) //eatery in metro vancouver
			){
				map.put(AppConstEnum.Html_Resource_Entity_Table_City.getId(), company.getLocationCity() == null? "" : company.getLocationCity().getName());
				map.put(AppConstEnum.Html_Resource_Entity_Table_Founded_Year.getId(),  company.getStartYear());

				map.put(AppConstEnum.Html_Resource_Entity_Table_Vegan_Year.getId(), company.getVeganYear());
                map.put(AppConstEnum.Html_Resource_Entity_Table_Vegan_End_Year.getId(), company.getVeganEndYear());

				//map.put(AppConstEnum.Html_Resource_Entity_Table_Vegan_Year.getId(), StringUtils.hasText(company.getVeganYear())?company.getVeganYear():company.getStartYear());
				map.put(AppConstEnum.Html_Resource_Entity_Table_Closed_Year.getId(),  company.getClosedYear());

			}
			else{
				map.put(AppConstEnum.Html_Resource_Entity_Table_Country.getId(), company.getLocationCountry().getName());
				map.put(AppConstEnum.Html_Resource_Entity_Table_State.getId(), company.getLocationState() == null? "" : company.getLocationState().getName());
				map.put(AppConstEnum.Html_Resource_Entity_Table_City.getId(), company.getLocationCity() == null? "" : company.getLocationCity().getName());
				map.put(AppConstEnum.Html_Resource_Entity_Table_Founded_Year.getId(),  company.getStartYear());
			}

			if(!resourceTypeId.equals(585)//vegan events
					&& !resourceTypeId.equals(688) //vegan conferences
			) {
				map.put(AppConstEnum.Html_Resource_Entity_Table_IF_WOMEN_FOUND.getId(),
						company.getIfWomanOwned() ? checkMark : "");
			}

			result.add(map);

			//set company name and inner url temp cache
			companyInnerUrlAndId.put(innerUrl, company.getId());
		}

	}

	public List<ProductCategoryDto> getAllProductCat(Integer topSubjectId){
		String productCondition =
				(topSubjectId == 3 || topSubjectId ==4 )? "and pt.belongedProductCategory = pc " : "and pt.belongedProductCategory = pc and pt.products is not empty ";

		//				.query("select pc from ProductCategory pc "
		//						+ "where pc.belongedSubject = :subject "
		//						+ "order by pc.sortOrder"
		//
		//				)
		//				.query("select DISTINCT pt.belongedProductCategory from ProductType pt join fetch pt.products "
		//						+ "where size(pt.products) >= 1 "
		//						//+ "and pc.belongedSubject = :subject "
		//				)

		if(topSubjectId == 5){
			productCondition = "and  pt.belongedProductCategory = pc "
					+ "and "
					+ "(pt.id in ( select  distinct cpt.productType.id from CompanyProductType cpt  where cpt.productType.id = pt.id) "
					+ "or pt.id in (select  distinct spt.productType.id from StoreProductType spt  where spt.productType.id = pt.id) ) ";
		}

		List<ProductCategoryDto> productCategoryDtoList = dataManager.load(ProductCategory.class)
				//				.query("select pc from ProductCategory pc "
				//						+ "where pc.belongedSubject = :subject "
				//						+ "order by pc.sortOrder"
				//
				//				)
				.query("select DISTINCT pc from ProductCategory pc, ProductType pt "
						+ "where pc.belongedSubject = :subject "
						+ productCondition
						+ "order by pc.sortOrder"

				)
				//				.query("select DISTINCT pt.belongedProductCategory from ProductType pt join fetch pt.products "
				//						+ "where size(pt.products) >= 1 "
				//						//+ "and pc.belongedSubject = :subject "
				//				)
				.parameter("subject", dataManager.getReference(TopLevelSubject.class, topSubjectId))
				.list().stream()
				.map(ProductCategoryDto::new).collect(Collectors.toList());

		String subjectName="";
		switch (topSubjectId){
			case 1:
				subjectName = "food";
				break;
			case 2:
				subjectName = "lifestyle";
				break;
		case 3:
				subjectName = "resources";
				break;
		case 4:
				subjectName = "posts";
				break;
		case 5:
				subjectName = "services";
		}

		String prodCatName;
		String prodCatUrl;
		for(ProductCategoryDto pc: productCategoryDtoList){
			prodCatName=pc.getProductCategoryName();
			prodCatUrl= convertNameToPath(prodCatName);
			prodCatNameAndUrl.put(prodCatName, prodCatUrl);
			pc.setUrl( prodCatUrl);

			catNameAndBelongedSubject.put(prodCatName, subjectName);

			//3 column cats:
			// 107 - Supplements and vitamins
			//101 - diary free
			//114 - fruits
			if(pc.getId().equals(107)
				|| pc.getId().equals(101)
				|| pc.getId().equals(114)
			){
				catNameAndColumnNumber.put(prodCatName, 3);
			}else {
				catNameAndColumnNumber.put(prodCatName, 1);
			}
		}

		return productCategoryDtoList;
	}

	public List<ProductTypeDto> getAllTypes(Integer topSubjectId){
		String productCondition =
				(topSubjectId == 3 || topSubjectId ==4 )? " " : "and pt.products is not empty ";

		if(topSubjectId == 5){
			productCondition = "and (pt.id in ( select  distinct cpt.productType.id from CompanyProductType cpt  where cpt.productType.id = pt.id) "
					+ "or pt.id in (select  distinct spt.productType.id from StoreProductType spt  where spt.productType.id = pt.id) ) ";
		}

		List<ProductTypeDto>productTypeDtoList =  dataManager.load(ProductType.class)
				.query("select pt from ProductType pt "
						+ "where pt.belongedProductCategory.belongedSubject = :topSubject "
						+ productCondition
						+ "order by pt.createdDate desc "
				)
				.parameter("topSubject", dataManager.getReference(TopLevelSubject.class, topSubjectId))
				.list()
				.stream().map(ProductTypeDto::new).collect(Collectors.toList());

		for(ProductTypeDto dto: productTypeDtoList){
			String prodTypeName = dto.productTypeName;
			String prodTypeUrl=convertNameToPath(prodTypeName);

			dto.setUrl(prodTypeUrl);
			if(dto.getPageUrl()== null || dto.getPageUrl().isBlank()){
				dto.setPageUrl(prodTypeUrl);
			}

			prodTypeNameAndUrl.put(prodTypeName, dto.getPageUrl());
		}

//		List<ProductType> productTypes = dataManager.load(ProductType.class)
//				.query("select pt from ProductType pt "
//						+ "where pt.belongedProductCategory.belongedSubject = :topSubject "
//						+ productCondition
//						+ "order by pt.createdDate desc ")
//				.parameter("topSubject", dataManager.getReference(TopLevelSubject.class, topSubjectId))
//				.list();
//		log.debug("start calling product types for subject id: "+ topSubjectId);
//		// Use the executor to process each ProductType in parallel
//		List<ProductTypeDto> productTypeDtoList = productTypes.stream()
//				.map(productType -> siteGenThreadPoolTaskExecutor.submit(() -> processProductType(productType)))
//				.map(future -> {
//					try {
//						log.debug("calling future, waiting for return by --- "+ Thread.currentThread().getName());
//						return future.get(); // Wait for the task to complete and get the result
//					} catch (Exception e) {
//						log.error("async call parell work error: "+ e.getMessage());
//						throw new RuntimeException(e);
//					}
//				})
//				.collect(Collectors.toList());
//log.debug("complete product types for subject id: "+ topSubjectId);

		return productTypeDtoList;
	}

	private ProductTypeDto processProductType(ProductType productType) {
		ProductTypeDto dto = new ProductTypeDto(productType);
		String prodTypeName = dto.productTypeName;
		String prodTypeUrl = convertNameToPath(prodTypeName);

		dto.setUrl(prodTypeUrl);
		if (dto.getPageUrl() == null || dto.getPageUrl().isBlank()) {
			dto.setPageUrl(prodTypeUrl);
		}

		// Assuming prodTypeNameAndUrl is a concurrent map or handled in a thread-safe manner
		prodTypeNameAndUrl.put(prodTypeName, dto.getPageUrl());

		return dto;
	}

	public ProductTypeDto getTypeByName(String typeUrl){
		String typeName = getKeyByValue(prodTypeNameAndUrl, typeUrl);

		ProductTypeDto result = new ProductTypeDto(dataManager.load(ProductType.class)
				.query("select pt from ProductType pt "
						+"where pt.productTypeName = :typeName ")
				.parameter("typeName", typeName).one());


		return result;
	}

	public List<ProductTypeDto> getProductTypesByCatName(String catName, String topCat){
		String queryCon = "and pt.products is not empty ";
		String orderCon = ", pt.productTypeName ";

		if(AppConstEnum.Top_Cat_Resource.getId().equals(topCat)
		){
			queryCon = "and pt.belongedProductCategory.belongedSubject.id = 3 ";
			orderCon = ", pt.productTypeName ";
		}

		if(AppConstEnum.Top_Cat_Service.getId().equals(topCat)
		){
			queryCon = "and pt.belongedProductCategory.belongedSubject.id = 5 "
					+ "and "
					+ "(pt.id in ( select  distinct cpt.productType.id from CompanyProductType cpt  where cpt.productType.id = pt.id) "
					+ "or pt.id in (select  distinct spt.productType.id from StoreProductType spt  where spt.productType.id = pt.id) ) ";
			orderCon = ", pt.productTypeName ";
		}

		if(AppConstEnum.Top_Cat_Post.getId().equals(topCat)
		){
			queryCon = "";
			orderCon = ", pt.createdDate desc ";
		}

		String trueName=getKeyByValue(prodCatNameAndUrl, catName);

		List<ProductTypeDto>productTypeDtoList =  dataManager.load(ProductType.class)
				.query("select pt from ProductType pt "
						+ "where LOWER(pt.belongedProductCategory.productCategoryName) = :trueName "
						+ queryCon
						+ "order by pt.sortOrder " + orderCon
				)
				.parameter("trueName", trueName)
				.list().stream().map(ProductTypeDto::new).collect(Collectors.toList());

		String prodTypeName;
		String prodTypeUrl;
		for(ProductTypeDto dto: productTypeDtoList){
			prodTypeName= dto.productTypeName;
			prodTypeUrl=convertNameToPath(prodTypeName);
			prodTypeNameAndUrl.put(prodTypeName, prodTypeUrl);
			dto.setUrl(prodTypeUrl);
		}

		return productTypeDtoList;
	}

	public List<ProductDto> getProductsByTypeName(String typeName){
		String trueName=getKeyByValue(prodTypeNameAndUrl, typeName);

		List<Product> productList= dataManager.load(Product.class)
				.query("select p from Product p "
						+ "where LOWER(p.belongedProductType.productTypeName) = :trueName "
						+ "order by p.sortOrder , p.belongedBrand.brandName,  p.productName "
				)
				.parameter("trueName", trueName)
				.list();

		String prodName;
		String prodUrl;

		List<ProductDto> productDtoList = new ArrayList<>();


		for(Product product: productList){
			ProductDto productDto = new ProductDto(product);
			ProductDto2 productDto2 = new ProductDto2(product);

			prodName= product.getBelongedBrand().getBrandName()+"-"+product.getProductName();
			prodUrl=convertNameToPath(prodName);

			productDto.setUrl(prodUrl);

			Country country = product.getBelongedBrand().getBelongedCompany().getLocationCountry();
			productDto.setProdCountry(country);

			Brand brand = product.getBelongedBrand();

			setProductFeatures(productDto, brand, true);
			productDtoList.add(productDto);

			productDto2.setUrl(prodUrl);

			String companyInnerUrl = convertNameToPath(brand.getBelongedCompany().getCompanyName());
			//not efficient
			companyInnerUrlAndId.put( companyInnerUrl, brand.getBelongedCompany().getId());

			//2023.08.16 use company inner url instead of brand url, since it will point to company page
			productDto.setBrandUrl(companyInnerUrl);
			productDto2.setBrandUrl(companyInnerUrl);

			productDto2.setTypeName(trueName);
			productDto2.setTypeUrl(typeName);

			productDto2.setProdCountry(country);

			String catName = findProdCatNameByProdTypeName(typeName);
			productDto2.setCatName(catName);
			productDto2.setCatUrl(convertNameToPath(catName));

			setProductFeatures2(productDto2, product);
			setStoreSellUrl(productDto2, product);

			productNameAndObject.put(prodUrl, productDto2);

		}

		return productDtoList;
	}

	public CompanyBrandsDto getStoreByName(String nameUrl){
		Integer storeId = storeInnerUrlAndId.get(nameUrl);

		Store store = dataManager.load(Store.class).query("select s from Store s where s.id = :sid")
				.parameter("sid", storeId).one();

		return new CompanyBrandsDto(store);
	}

	public CompanyBrandsDto getCompanyByBrandName(String brandNameUrl){
		Long companyId = companyInnerUrlAndId.get(brandNameUrl);

		Company company = null;

		if(companyId == null){
			company = dataManager.load(Company.class).query("select c from Company c where c.pageUrl = :pageUrl")
					.parameter("pageUrl", brandNameUrl).one();
		}else {
			company = dataManager.load(Company.class).query("select c from Company c where c.id = :cid")
					.parameter("cid", companyId).one();
		}

		CompanyBrandsDto dto = new CompanyBrandsDto(company);

		List<Brand> brands = company.getBrands();

		for(Brand brand: brands){
			Map<String, String> prodNameLinkPair=new HashMap<>();
			String brandName=brand.getBrandName();
			String brandName1= brandName;

			if(brand.getIfVeganBrand()){
				brandName1=brandName+"  " + "Ⓥ";
			}

			for(Product product: brand.getProducts()){
				String productNameUrl=convertNameToPath(brandName+"-"+product.getProductName());
				prodNameLinkPair.put(product.getProductName(), productNameUrl);

				//Todo: set productDto2 into cache!
			}
			dto.getBrands().put(brandName1, prodNameLinkPair);
		}


		return dto;

	}

	private void setStoreSellUrl(ProductDto2 productDto2, Product product){
		List<StoreCarryProduct> storeSellUrls = product.getStoreSellUrls();
		storeSellUrls.sort(Comparator.comparingInt(StoreCarryProduct::getStoreSellUrlOrder));

		for(StoreCarryProduct storeSellUrl: storeSellUrls){
			productDto2.getStoreSellUrlMap().put(storeSellUrl.getStoreMultiUrlAndShortName().getShortName() , storeSellUrl.getStoreSellUrl());
		}
	}

	private void setProductFeatures2(ProductDto2 dto, Product product){
		List<BrandProductFeature>  brandFeatures=  product.getBelongedBrand().getProductFeatures();
		List<CompanyProductFeature> companyFeatures = product.getBelongedBrand().getBelongedCompany().getProductFeatures();

		Map<String, ProductFeature> tempMap=new HashMap<>();

		for(CompanyProductFeature feature: companyFeatures){
			if(feature.getProductFeature().getSortOrder() >9
					&& feature.getProductFeature().getSortOrder() < 30000){
				tempMap.put(feature.getProductFeature().getFeatureName(), feature.getProductFeature());
			}
		}

		for(BrandProductFeature feature: brandFeatures){
			tempMap.put(feature.getProductFeature().getFeatureName(), feature.getProductFeature());
		}

		List<ProductHasProductFeature> productFeatures = product.getProductFeatures();
		for(ProductHasProductFeature feature : productFeatures){
			//Todo: if organic is in brand feature, certfied organic in product feature, then remove organic from featureSet
			//currently make sure there is no such case happening, ensure brand features and product features align with each other

			tempMap.put(feature.getProductFeature().getFeatureName(), feature.getProductFeature());
		}

		List<Map.Entry<String, ProductFeature>> entryList = new ArrayList<>(tempMap.entrySet());

		entryList.sort(Comparator.comparingInt(entry -> entry.getValue().getSortOrder()));

		for (Map.Entry<String, ProductFeature> entry : entryList) {
			Optional<RelatedInfoUrlProdFeature> firstRelatedInfo =entry.getValue().getRelatedInfoUrlProdFeature().stream().findFirst();
			dto.getFeatureUrlMap().put(entry.getKey(), firstRelatedInfo.isPresent()?firstRelatedInfo.get().getUrl() : "");
		}

	}

	private void setProductFeatures(ProductDto dto, Brand brand, boolean setEssentialFeatures) {
		//Step 1: set organic/certified
		//product features from brands; and remove the duplicates if in product features.

		//check if item duplicated
		//check if item is upward or downward, ie. organic in brand features, certified organic in product features.

		List<BrandProductFeature>  brandFeatures=  brand.getProductFeatures();
		for(BrandProductFeature feature: brandFeatures){
			dto.getFeatureMap().put(feature.getProductFeature().getFeatureName(), feature.getProductFeature());

			if(setEssentialFeatures) {
				setEssentialFeatures(dto, feature.getProductFeature());
			}
		}

		List<ProductHasProductFeature> productFeatures = dto.productFeatures;
		for(ProductHasProductFeature feature : productFeatures){
			//Todo: if organic is in brand feature, certfied organic in product feature, then remove organic from featureSet
			//currently make sure there is such case happening, ensure brand features and product features align with each other

			dto.getFeatureMap().put(feature.getProductFeature().getFeatureName(), feature.getProductFeature());

			if(setEssentialFeatures){
				setEssentialFeatures(dto, feature.getProductFeature());
			}
		}
	}

	private final String checkMark="✓";

	private void setEssentialFeatures(ProductDto dto, ProductFeature feature){

		//Todo: refactor these string in message.properties file

		final String certified="Certified";
		final String petaApproved="Peta Approved";

		//organic
		final Integer organicId=2;

		final Integer certifiedOrganicId=3;
		final Integer certifiedOrganicAndNonGmoId=114;

		final Integer veganOrganicId=164;
		final Integer certifiedVeganOrganicId=166;

		//vegan
		final Integer veganId=10;
		final Integer certifiedVeganId=1;
		final Integer veganApprovedByPeta=94;
		final Integer veganApprovedAndNoAnimalTestByPeta=95;
		final Integer veganApprovedAndGlobalAnimalTestByPeta=98;

		//vegan certified by various vegan body except Peta
		Integer[] veganCertifiedBodyIdArray = {254, 255, 256, 257, 278,279,327,328};

		List<Integer> certifiedVeganList = Arrays.asList(veganCertifiedBodyIdArray);

		//gluten free
		final Integer glutenFreeId=4;
		final Integer certifiedGlutenFreeId=5;

		//non-gmo
		final Integer nonGmoId=6;
		final Integer certifiedNonGmoId=7;
		final Integer certifiedNonGmoOrganicId=114;

		//fair trade - don't use
		final Integer fairTradeId= 103;

		final Integer crueltyFreeId = 97;
		final Integer certifiedCrueltyFreeId = 96;

		//no animal testing
		final Integer noAnimalTesting = 110;
		final Integer noAnimalTestingByPeta = 171;

		// 100% recycle Package
		final Integer recyclePackageId=211;
		final Integer onehundredPercentageRecyclePackId=105;

		final Integer compostablePack=37;
		final Integer compostablePlantBasePack=106;

		if(feature.getId().equals( organicId)
				|| feature.getId().equals(veganOrganicId)
		) {
			dto.setOrganic(checkMark);
		}
		if (feature.getId().equals(certifiedOrganicId)
				|| feature.getId().equals(certifiedOrganicAndNonGmoId)
				|| feature.getId().equals(certifiedVeganOrganicId)
		) {
			dto.setOrganic(certified);
		}

		if(feature.getId().equals(veganId)
			|| feature.getId().equals(veganOrganicId)
		){
			dto.setVegan(checkMark);
		}
		if(feature.getId().equals(certifiedVeganId)
			|| feature.getId().equals(certifiedVeganOrganicId)
			|| certifiedVeganList.contains(feature.getId()	)
		){
			dto.setVegan(certified);
		}

		if(feature.getId().equals(veganApprovedByPeta)
				|| feature.getId().equals(veganApprovedAndGlobalAnimalTestByPeta)
				|| feature.getId().equals(veganApprovedAndNoAnimalTestByPeta)
		){
			dto.setVegan(petaApproved);
		}

		if(feature.getId().equals(glutenFreeId)
		){
			dto.setGlutenFree(checkMark);
		}
		if(feature.getId().equals(certifiedGlutenFreeId)
		){
			dto.setGlutenFree(certified);
		}

		if(feature.getId().equals( nonGmoId)
		) {
			dto.setNonGmo(checkMark);
		}
		if(feature.getId().equals( certifiedNonGmoId)
				|| feature.getId().equals(certifiedNonGmoOrganicId)
		) {
			dto.setNonGmo(certified);
		}

		//for animal testing, cruelty Free and recycle packaging, added on Sep 9, 2023
		if(feature.getId().equals(noAnimalTesting)){
			dto.setCrueltyFree("No animal testing");
		}

		if(feature.getId().equals(noAnimalTestingByPeta)
			|| feature.getId().equals(veganApprovedAndGlobalAnimalTestByPeta)
			|| feature.getId().equals(veganApprovedAndNoAnimalTestByPeta)
		){
			dto.setCrueltyFree("No animal Testing Approved by Peta");
		}

		if(feature.getId().equals(crueltyFreeId)){
			dto.setCrueltyFree(checkMark);
		}

		if(feature.getId().equals(certifiedCrueltyFreeId)){
			dto.setCrueltyFree(certified);
		}

		if(feature.getId().equals(recyclePackageId)
			|| feature.getId().equals(onehundredPercentageRecyclePackId)){
			dto.setRecyclablePack("Recyclable");
		}

		if(feature.getId().equals(compostablePack)
				|| feature.getId().equals(compostablePlantBasePack)
		){
			dto.setRecyclablePack("Compostable");
		}

	}

	public static <K, V> K getKeyByValue(Map<K, V> map, V value) {
		for (Map.Entry<K, V> entry : map.entrySet()) {
			if (Objects.equals(value, entry.getValue())) {
				return entry.getKey();
			}
		}
		// If no matching key was found:
		return null;
	}

	public ProductDto2 getProductByName(String prodName) {


		return null;
	}

	private static final String OS_NAME = System.getProperty("os.name").toLowerCase();
	private static final String userHome = System.getProperty("user.home");
	private static final boolean IS_LINUX   = OS_NAME.contains("nix") || OS_NAME.contains("nux") || OS_NAME.contains("aix");
	private static final String productionFileDirLocalLinux= "/data/dev/git-repo/yuvegan-staticweb-cloudflare/yuvegan-staticweb";
	private static final String projectDirLinux = "/data/dev/git-repo/yuvegan-software/yuvegan-monolith-jmix";
	private static final String sourceAssetsFolderLinux  = "/src/main/resources/static";
	private static final String searchIndexDirLinux = "/pagefind";
	private static final String  tempFolderLinux = "/data/temp";

	private static String getProductionFileDirLocal(){
		if(IS_LINUX)
			return userHome + productionFileDirLocalLinux;

		return userHome + productionFileDirLocalLinux.replace("/", "\\");
	}

	private static String getSourceAssetsFolder(){
		if(IS_LINUX)
			return sourceAssetsFolderLinux;

		return sourceAssetsFolderLinux.replace("/", "\\");
	}

	private static String getSearchIndexDir(){
		if(IS_LINUX)
			return searchIndexDirLinux;

		return searchIndexDirLinux.replace("/", "\\");
	}

	private static String getTempFolder(){
		if(IS_LINUX)
			return userHome + tempFolderLinux;

		return userHome + tempFolderLinux.replace("/", "\\");
	}

	private static String getProjectDir(){
		if(IS_LINUX)
			return userHome + projectDirLinux;

		return userHome + projectDirLinux.replace("/", "\\");
	}

	private final String sitemapProduct="sitemap-products.xml";
    private final String localServerDomain = "http://localhost:8080";
    // private final String localServerDomain = "http://192.168.1.74:8080";


	//private final String productionServerDomain = "https://yuveganlife.com";

	public void siteGen(String path) throws IOException {

		//copy images/js/css to tomcat tmp dir
		String sourceAssetsFolder = getProjectDir() + getSourceAssetsFolder();
		copySiteToTempDir(sourceAssetsFolder, path);
		//Files.move(Paths.get(sourceAssetsFolder), Paths.get(path),  StandardCopyOption.REPLACE_EXISTING);

		final String sitemapIndex="sitemap-index.xml";
		final String sitemapPages="sitemap-pages.xml";

		final String sitemapCat="sitemap-categories.xml";
		final String sitemapType="sitemap-types.xml";
		final String sitemapEntity = "sitemap-entities.xml";

		final String sitemapCountry="sitemap-countries.xml";
		final String sitemapState="sitemap-states.xml";
		final String sitemapCity = "sitemap-cities.xml";

		final String catWorldPath = "/"+AppConstEnum.Top_Cat_World.getId()+"/";//should be world dir

		final String typeWorldPath = AppConstEnum.Html_World_Type_Path_Value.getId();

		final String productPath = AppConstEnum.Html_Product_Path_Value.getId();

		final String orgPath = AppConstEnum.Html_Company_Path_Value.getId();
		final String storePath = AppConstEnum.Html_Store_Path_Value.getId();

		String[] topLevelSitemapNames = {
				sitemapPages, sitemapCat, sitemapType, sitemapProduct, sitemapEntity, sitemapCountry, sitemapState, sitemapCity
		};
		genSiteMapIndex(path, topLevelSitemapNames);

		//gen top level pages: index, food, lifestyle, resources, posts, about
		String[] topLevelPageStrings = {
				"index", "food", "lifestyle", "resources", "posts", "about", "404", "services", "world", "search", "disclaimer", "terms", "privacy", "submit"
		};

		Map<String, String> pageUrlWithUpdatedDates = new LinkedHashMap<>();
		for(String page: topLevelPageStrings){
			genPageContent(page, path, "/", pageUrlWithUpdatedDates);
		}

		genSiteMapPage(path,  DOMAIN, sitemapPages, pageUrlWithUpdatedDates);

		log.debug("--- completed top level pages gen ---");

		Map<String, String> catUrlWithUpdatedDates= genCats(path);

		//gen cats sitemap xml
		genSiteMap(path,  DOMAIN, sitemapCat, catUrlWithUpdatedDates);

		log.debug("--- completed cats gen ---");

		Map<String, String> typeUrlWithUpdatedDates= genTypes(path);
		//gen food types

		//gen type sitemap xml
		genSiteMap(path,  DOMAIN, sitemapType, typeUrlWithUpdatedDates);

		log.debug("--- completed types gen ---");

		List<Future<?>> futures = new ArrayList<>();
		ConcurrentHashMap<String, String> countryUrlWithUpdatedDates = new ConcurrentHashMap<>();
		ConcurrentHashMap<String, String> stateUrlWithUpdatedDates = new ConcurrentHashMap<>();
		ConcurrentHashMap<String, String> cityUrlWithUpdatedDates = new ConcurrentHashMap<>();
		ConcurrentHashMap<String, String> prodUrlWithUpdatedDates = new ConcurrentHashMap<>();

		futures.add(siteGenThreadPoolTaskExecutor.submit(() -> {
			List<Country> worldCats = getAllCountries(0);
			try {
				genWorldCat(catWorldPath, path, countryUrlWithUpdatedDates, worldCats, AppConstEnum.Top_Cat_World.getId());
			} catch (IOException e) {
				throw new RuntimeException("gen worldCats error",e);
			}
			genSiteMap(path, DOMAIN, sitemapCountry, countryUrlWithUpdatedDates);
		}));

		futures.add(siteGenThreadPoolTaskExecutor.submit(() -> {
			List<State> worldStates = getAllStates();
			try {
				genStates(typeWorldPath, path, stateUrlWithUpdatedDates, worldStates, AppConstEnum.Top_Type_World.getId());
			} catch (IOException e) {
				throw new RuntimeException("gen worldStates error",e);
			}
			genSiteMap(path, DOMAIN, sitemapState, stateUrlWithUpdatedDates);
		}));

		futures.add(siteGenThreadPoolTaskExecutor.submit(() -> {
			List<City> worldCities = getAllCities();
			try {
				genCities(typeWorldPath, path, cityUrlWithUpdatedDates, worldCities, AppConstEnum.Top_Type_World.getId());
			} catch (IOException e) {
				throw new RuntimeException("gen worldCities error",e);
			}
			genSiteMap(path, DOMAIN, sitemapCity, cityUrlWithUpdatedDates);
		}));

		futures.add(siteGenThreadPoolTaskExecutor.submit(() -> {
			try {
				genProd(productPath, path, AppConstEnum.Html_Products.getId(), prodUrlWithUpdatedDates);
			} catch (IOException e) {
				throw new RuntimeException("gen products error",e);
			}
			genSiteMap(path, DOMAIN, sitemapProduct, prodUrlWithUpdatedDates);
		}));

		// Wait for all tasks to complete
		futures.forEach(future -> {
			try {
				future.get(); // This will block until the task is complete
			} catch (InterruptedException | ExecutionException e) {
				log.error("futures get error for world/states/cities and prods", e); // Handle exceptions appropriately
			}
		});

		log.debug("--- completed world and prod gen ---");

		List<Future<?>> entityFutures = new ArrayList<>();

		//not used, seems linkedhash map works well in concurrent tasks by only adding unique keys
		ConcurrentHashMap<String, String>entityUrlWithUpdatedDatesConcur = new ConcurrentHashMap<>();

		Map<String, String> entityUrlWithUpdatedDates= new LinkedHashMap<>();
		//gen brands' orgs and resources' vegan org entities and service entities
		//genEntity(orgPath, path, AppConstEnum.Html_Orgs.getId(), entityUrlWithUpdatedDates);
		for(String url: companyInnerUrlAndId.keySet()){
			//genPageContent(url, path+AppConstEnum.Html_Orgs.getId(), orgPath, entityUrlWithUpdatedDates);
			entityFutures.add(siteGenThreadPoolTaskExecutor.submit(() -> {
				try {
					genPageContent(url, path+AppConstEnum.Html_Orgs.getId(), orgPath, entityUrlWithUpdatedDates);
				} catch (Exception e) {
					log.error("gen page content for entities error: "+ e.getMessage(), e);
				}
			}));
		}

		entityFutures.forEach(future -> {
			try {
				future.get(); // This will block until the task is complete
			} catch (InterruptedException | ExecutionException e) {
				log.error("gen page content for entities error: "+ e.getMessage(), e);
			}
		});

		log.debug("--- completed org entities gen ---");

		//gen resources' vegan store entities
		genStore(storePath, path, AppConstEnum.Html_Stores.getId(), entityUrlWithUpdatedDates);
		log.debug("--- completed store gen ---");

		//gen entity site xml
		genSiteMap(path, DOMAIN, sitemapEntity, entityUrlWithUpdatedDates);
		log.debug("--- completed site map gen ---");

		//rss gen feed.xml
		String rssContent = getContentPageText(path, "/feed.xml");
		savePageContent(rssContent, "feed.xml", path);

		//gen robots.txt
		String robotsContent = getContentPageText(path, "/robots.txt");
		savePageContent(robotsContent, "robots.txt", path);

		String tempFolder = "/home/bruce/temp";

		//copy it to temp dir; precondition: delete temp dir
		copySiteToTempDir(path, getTempFolder());

		//run npx  pagefind
		genSearchIndex();

		//remove old pagefind folder and copy new paefind folder in static website git repo
		copySiteToTempDir(getTempFolder()+getSearchIndexDir(), getProductionFileDirLocal()+getSearchIndexDir());

	}

	public void genSearchIndex(){
		ProcessBuilder processBuilder = new ProcessBuilder();
		String sitePath = getTempFolder() ;
		try{
            if(IS_LINUX){
                processBuilder.command("bash", "-c", "npx pagefind@1.0.4 --site " + sitePath);
            }else{
                processBuilder.command("cmd", "/c", "npx pagefind@1.4.0 --site " + sitePath);
            }

			processBuilder.directory(new File(getProjectDir()));

			Process process = processBuilder.start();

			StringBuilder output = new StringBuilder();

			BufferedReader reader = new BufferedReader(
					new InputStreamReader(process.getInputStream()));

			String line;
			while ((line = reader.readLine()) != null) {
				output.append(line).append("\n");
			}

			int exitVal = process.waitFor();
			if (exitVal == 0) {
				log.info("Success!");
				log.info(output.toString());

			} else {
				log.error("runShell exit with abnormal condition: "+ exitVal);
				log.error("output info: "+ output.toString());
			}

			process.destroy();
		}catch (Exception e){
			log.error("runShell npx error", e);
		}

	}

	public String getContentPageText(String path, String fileName) throws IOException {
		String result;

		String currentUrl = localServerDomain + ROOT_PATH+fileName;

		URL url = new URL(currentUrl);
		HttpURLConnection connection = (HttpURLConnection) url.openConnection();
		connection.setRequestMethod("GET");
		connection.connect();
		int status = connection.getResponseCode();
		if (status == 200) {
			BufferedReader in = new BufferedReader(new InputStreamReader(connection.getInputStream()));
			String inputLine;
			StringBuilder robotsTxt = new StringBuilder();
			while ((inputLine = in.readLine()) != null) {
				robotsTxt.append(inputLine +"\n");
			}
			in.close();
			result = robotsTxt.toString();
		} else {
			throw new IOException("Failed to retrieve "+fileName+" file");
		}

		//log.debug("robots file content is: "+ result);
		return result;
	}

	public void testSocial(String url) throws IOException{
		List<String> socialUrls = AppUtils.extractSocialMediaUrls(url);
		log.debug("social urls: "+ Arrays.toString(socialUrls.toArray()));

		log.debug("test if npx pagefind works....");
		genSearchIndex();
	}

	private Map<String, String>  genCats(String path)  throws IOException{
		final String catProductPath = "/"+AppConstEnum.Top_Cat_Product.getId()+"/";
		final String catResourcePath = "/"+AppConstEnum.Top_Cat_Resource.getId()+"/";
		final String catPostPath = "/"+AppConstEnum.Top_Cat_Post.getId()+"/";
		final String catServicePath = "/"+AppConstEnum.Top_Cat_Service.getId()+"/";

		// Use a ConcurrentHashMap to ensure thread safety
		ConcurrentHashMap<String, String> catUrlWithUpdatedDates = new ConcurrentHashMap<>();

		// Define a list to hold the Future objects returned by the executor
		List<Future<?>> futures = new ArrayList<>();

		// Submit tasks to the executor
		futures.add(siteGenThreadPoolTaskExecutor.submit(() -> {
			log.debug("calling genFoodCat submit() --- "+ Thread.currentThread().getName());
			List<ProductCategoryDto> foodCats = getAllProductCat(1);
			try {
				genCat(catProductPath, path, catUrlWithUpdatedDates, foodCats, AppConstEnum.Top_Cat_Product.getId());
			} catch (IOException e) {
				throw new RuntimeException("get foodCats() io exception",e);
			}
		}));

		futures.add(siteGenThreadPoolTaskExecutor.submit(() -> {
			log.debug("calling genLifestyleCat submit() --- "+ Thread.currentThread().getName());
			List<ProductCategoryDto> lifestyleCats = getAllProductCat(2);
			try {
				genCat(catProductPath, path, catUrlWithUpdatedDates, lifestyleCats, AppConstEnum.Top_Cat_Product.getId());
			} catch (IOException e) {
				throw new RuntimeException("get lifestyleCats() io exception",e);
			}
		}));

		futures.add(siteGenThreadPoolTaskExecutor.submit(() -> {
			List<ProductCategoryDto> resourceCats = getAllProductCat(3);
			try {
				genCat(catResourcePath, path, catUrlWithUpdatedDates, resourceCats, AppConstEnum.Top_Cat_Resource.getId());
			} catch (IOException e) {
				throw new RuntimeException("get resourceCats() io exception", e);
			}
		}));

		futures.add(siteGenThreadPoolTaskExecutor.submit(() -> {
			List<ProductCategoryDto> postCats = getAllProductCat(4);
			try {
				genCat(catPostPath, path, catUrlWithUpdatedDates, postCats, AppConstEnum.Top_Cat_Post.getId());
			} catch (IOException e) {
				throw new RuntimeException("get postCats() io exception", e);
			}
		}));

		futures.add(siteGenThreadPoolTaskExecutor.submit(() -> {
			log.debug("calling genServiceCat submit() --- "+ Thread.currentThread().getName());
			List<ProductCategoryDto> serviceCats = getAllProductCat(5);
			try {
				genCat(catServicePath, path, catUrlWithUpdatedDates, serviceCats, AppConstEnum.Top_Cat_Service.getId());
			} catch (IOException e) {
				throw new RuntimeException("get serviceCats() io exception", e);
			}
		}));

		// Wait for all tasks to complete
		futures.forEach(future -> {
			try {
				log.debug("calling genVariousCat futureGet() --- "+ Thread.currentThread().getName());
				future.get(); // This will block until the task is complete
			} catch (InterruptedException | ExecutionException e) {
				log.error("Calling future.get() method, got exeption: ", e);
			}
		});

		// Convert ConcurrentHashMap to LinkedHashMap to preserve insertion order
		return new LinkedHashMap<>(catUrlWithUpdatedDates);

	}

	public Map<String, String>  genTypes(String path) {
		final String typeProductPath = AppConstEnum.Html_Product_Type_Path_Value.getId();
		final String typeResourcePath =  AppConstEnum.Html_Resource_Type_Path_Value.getId();
		final String typePostPath = AppConstEnum.Html_Post_Type_Path_Value.getId();
		final String typeServicePath = AppConstEnum.Html_Service_Type_Path_Value.getId();

		// Use a ConcurrentHashMap to ensure thread safety
		ConcurrentHashMap<String, String> typeUrlWithUpdatedDates = new ConcurrentHashMap<>();

		// Define a list to hold the Future objects returned by the executor
		List<Future<?>> futures = new ArrayList<>();

		// Submit tasks to the executor
		futures.add(siteGenThreadPoolTaskExecutor.submit(() -> {
			log.debug("calling genFoodType submit() --- "+ Thread.currentThread().getName());
			List<ProductTypeDto> foodTypes = getAllTypes(1);
			try {
				genType(typeProductPath, path, typeUrlWithUpdatedDates, foodTypes, AppConstEnum.Top_Type_Product.getId());
			} catch (IOException e) {
				throw new RuntimeException("get foodTypes() io exception", e);
			}
		}));

		futures.add(siteGenThreadPoolTaskExecutor.submit(() -> {
			log.debug("calling genLifestyleType submit() --- "+ Thread.currentThread().getName());
			List<ProductTypeDto> lifestyleTypes = getAllTypes(2);
			try {
				genType(typeProductPath, path, typeUrlWithUpdatedDates, lifestyleTypes, AppConstEnum.Top_Type_Product.getId());
			} catch (IOException e) {
				throw new RuntimeException("get lifestyleTypes() io exception", e);
			}
		}));

		futures.add(siteGenThreadPoolTaskExecutor.submit(() -> {
			log.debug("calling genResourceType submit() --- "+ Thread.currentThread().getName());
			List<ProductTypeDto> resourceTypes = getAllTypes(3);
			try {
				genType(typeResourcePath, path, typeUrlWithUpdatedDates, resourceTypes, AppConstEnum.Top_Type_Resource.getId());
			} catch (IOException e) {
				log.error("Throw exception when calling genType --- typeResourcePath:  "
						+ typeResourcePath + "; path: "+ path + "; typeUrlWithUpdatedDates: "+ typeUrlWithUpdatedDates
						+ "; resourceTypes"+ resourceTypes +"; top resource id: "+ AppConstEnum.Top_Type_Resource.getId());
				throw new RuntimeException("get resourceTypes() io exception", e);
			}
		}));

		futures.add(siteGenThreadPoolTaskExecutor.submit(() -> {
			log.debug("calling genProductType submit() --- "+ Thread.currentThread().getName());
			List<ProductTypeDto> postTypes = getAllTypes(4);
			try {
				genType(typePostPath, path, typeUrlWithUpdatedDates, postTypes, AppConstEnum.Top_Type_Post.getId());
			} catch (IOException e) {
				throw new RuntimeException("get postTypes() io exception", e);
			}
		}));

		futures.add(siteGenThreadPoolTaskExecutor.submit(() -> {
			log.debug("calling genServiceType submit() --- "+ Thread.currentThread().getName());
			List<ProductTypeDto> serviceTypes = getAllTypes(5);
			try {
				genType(typeServicePath, path, typeUrlWithUpdatedDates, serviceTypes, AppConstEnum.Top_Type_Service.getId());
			} catch (IOException e) {
				throw new RuntimeException("get serviceTypes() io exception", e);
			}
		}));

		futures.forEach(future -> {
			try {
				log.debug("calling genVariousType future.get() --- "+ Thread.currentThread().getName());
				future.get(); // This will block until the task is complete
			} catch (InterruptedException | ExecutionException e) {
				log.error("Calling future.get() method, got exeption: ", e);
			}
		});

		return new LinkedHashMap<>(typeUrlWithUpdatedDates);
	}
	public void getSocials(String path) {
		//get companies and stores that social is empty and status is active and company url is not social media domain
		List<Store> stores = dataManager.load(Store.class).query("select s from Store s where s.closedYear = :closedYear "
						+ "and (s.companySocial1 is Null or s.companySocial1  = '') "
						+ "and (s.companySocial2 is Null or s.companySocial2  = '') "
						+ "and (s.companySocial3 is Null or s.companySocial3  = '') "
						+ "and s.storeUrl <> 'https://'"
						+ "and s.notes NOT LIKE :word")
				.parameter("closedYear", "")
//				.parameter("social1", "")
//				.parameter("social2", "")
//				.parameter("social3", "")
				.parameter("word", "%no crawl%")
				.list();
		log.debug("stores from db size: "+ stores.size());

		for(Store store: stores){

			List<String> socialUrls = AppUtils.extractSocialMediaUrls(store.getStoreUrl());

			int socialUrlsSize = socialUrls.size();

			if (socialUrlsSize > 0) {
				store.setCompanySocial1(socialUrls.get(0));
				if (socialUrlsSize == 2) {
					store.setCompanySocial2(socialUrls.get(1));
				} else if (socialUrlsSize == 3) {
					store.setCompanySocial2(socialUrls.get(1));
					store.setCompanySocial3(socialUrls.get(2));
				}
			} else {
				log.debug("the store has no social url list, save to db the alert");
				String notes = store.getNotes();
				notes = "no crawl; " + notes;
				store.setNotes(notes);
			}

			dataManager.save(store);
		}

		//for companies social media
		List<Company> companies =  dataManager.load(Company.class).query("select s from Company s where s.closedYear = :closedYear "
						+ "and (s.companySocial1 is Null or s.companySocial1  = '') "
						+ "and (s.companySocial2 is Null or s.companySocial2  = '') "
						+ "and (s.companySocial3 is Null or s.companySocial3  = '') "
						+ "and s.companyUrl <> 'https://'"
						+ "and s.notes NOT LIKE :word")
				.parameter("closedYear", "")
//				.parameter("social1", "")
//				.parameter("social2", "")
//				.parameter("social3", "")
				.parameter("word", "%no crawl%")
				.list();

		log.debug("org from db size: "+ companies.size());

		for(Company company: companies) {
			List<String> socialUrls = AppUtils.extractSocialMediaUrls(company.getCompanyUrl());

			setCompanySocials(company, socialUrls);
//			int socialUrlsSize = socialUrls.size();
//			if (socialUrlsSize > 0) {
//				company.setCompanySocial1(socialUrls.get(0));
//				if (socialUrlsSize == 2) {
//					company.setCompanySocial2(socialUrls.get(1));
//				} else if (socialUrlsSize == 3) {
//					company.setCompanySocial2(socialUrls.get(1));
//					company.setCompanySocial3(socialUrls.get(2));
//				}
//			} else {
//				log.debug("the org has no social url list, save to db the alert");
//				String notes = company.getNotes();
//				notes = "no crawl; " + notes;
//				company.setNotes(notes);
//			}

			dataManager.save(company);
		}

		//move Made in small batch, Members of 1% For The Planet, Handmade, Ethically Sourced, B Corp Certified,
		// 100% Renewable Energy, Bean-to-bar, Direct trade, from brand layer to company layer
		//moveProductFeatureFromBrandToCompany();

	}

	private void setCompanySocials(Company company, List<String> socialUrls){
		int socialUrlsSize = socialUrls.size();
		if (socialUrlsSize > 0) {
			company.setCompanySocial1(socialUrls.get(0));
			if (socialUrlsSize == 2) {
				company.setCompanySocial2(socialUrls.get(1));
			} else if (socialUrlsSize == 3) {
				company.setCompanySocial2(socialUrls.get(1));
				company.setCompanySocial3(socialUrls.get(2));
			}
		} else {
			log.debug("the org has no social url list, save to db the alert");
			String notes = company.getNotes();
			notes = "no crawl; " + notes;
			company.setNotes(notes);
		}

	}

	private void moveProductFeatureFromBrandToCompany(){
		List<BrandProductFeature> brandProductFeatures = dataManager.load(BrandProductFeature.class)
				.query("select bpf from BrandProductFeature bpf where "
						+ "bpf.productFeature.id = 258 " //Made in small batch
						+ "or bpf.productFeature.id = 142 " //Members of 1% For The Planet
						+ "or bpf.productFeature.id = 125 " //Ethically Sourced
						+ "or bpf.productFeature.id = 260 " //Handmade
						+ "or bpf.productFeature.id = 55 " //B Corp Certified
						+ "or bpf.productFeature.id = 180 " //100% Renewable Energy
						+ "or bpf.productFeature.id = 344 " //Bean-to-bar
						+ "or bpf.productFeature.id = 341 " //Direct trade
						+ "or bpf.productFeature.id = 117 " //Rainforest Alliance Certified
						+ "or bpf.productFeature.id = 130 " //Ocean Positive Climate Neutral+
				)
				.list();

		log.debug(" ---- The product features should be moved to company level  in  brands list size: "+ brandProductFeatures.size());

		for(BrandProductFeature brandProductFeature : brandProductFeatures){
			if(brandProductFeature.getProductFeature().getId() == 258
					||  brandProductFeature.getProductFeature().getId() == 142
					||  brandProductFeature.getProductFeature().getId() == 125
					||  brandProductFeature.getProductFeature().getId() == 260
					||  brandProductFeature.getProductFeature().getId() == 55
					||  brandProductFeature.getProductFeature().getId() == 180
					||  brandProductFeature.getProductFeature().getId() == 344
					||  brandProductFeature.getProductFeature().getId() == 341
					||  brandProductFeature.getProductFeature().getId() == 117
					||  brandProductFeature.getProductFeature().getId() == 130

			){
				updateProductFeatureFromBrandToCompany(brandProductFeature);
			}
		}
	}

	private void updateProductFeatureFromBrandToCompany(BrandProductFeature brandProductFeature){
		ProductFeature productFeature = brandProductFeature.getProductFeature();
		Company company = brandProductFeature.getBrand().getBelongedCompany();

		try{
			CompanyProductFeature cpfExist = dataManager.load(CompanyProductFeature.class)
					.query("select  cpf from CompanyProductFeature cpf where cpf.company =  :company  "
							+ "and cpf.productFeature = :productFeature ")
					.parameter("company", dataManager.getReference(Company.class, company.getId()))
					.parameter("productFeature", dataManager.getReference(ProductFeature.class, productFeature.getId()))
					.one();
			log.debug("Product feature: "+ productFeature.getFeatureName() + " exists for the company: "+ company.getCompanyName() +". Ignore this product feature.");

		}catch (Exception e) {
			CompanyProductFeature cpf = dataManager.create(CompanyProductFeature.class);
			cpf.setCompany(company);
			cpf.setProductFeature(productFeature);
			cpf.setSortOrder(productFeature.getSortOrder());
			dataManager.save(cpf);
			log.debug("Product feature: "+ productFeature.getFeatureName() + " was added to the company: "+ brandProductFeature.getBrand().getBrandName());
		}

		dataManager.remove(brandProductFeature);
		log.debug("Product feature: "+ productFeature.getFeatureName() + " removed from the brand: "+ company.getCompanyName());
	}

	private void genStore(String storePath, String path, String topStore, Map<String, String> entityUrlWithUpdatedDates) throws IOException {
		for(String url: storeInnerUrlAndId.keySet()){
			genPageContent(url, path+topStore, storePath, entityUrlWithUpdatedDates);
		}
	}

	private void genEntity(String orgPath, String path, String topOrg, Map<String, String> entityUrlWithUpdatedDates ) throws IOException {
		for(String url: companyInnerUrlAndId.keySet()){
			genPageContent(url, path+topOrg, orgPath, entityUrlWithUpdatedDates);
		}
	}

	private void genProd(String productPath, String path, String topProduct, Map<String, String> prodUrlWithUpdatedDates) throws  IOException{
		//this works only genType() is completed
		for( ProductDto2 dto: productNameAndObject.values()){
			genPageContent(dto.getUrl(), path+topProduct, productPath, prodUrlWithUpdatedDates);
		}

	}

	private void genType(String typePath, String path,  Map<String, String> urlWithUpdatedDates,
			List<ProductTypeDto> typeDtos, String topType) throws IOException {

		for(ProductTypeDto dto: typeDtos){
			genPageContent(dto.getUrl(), path+topType, typePath, urlWithUpdatedDates);

			//query products for this type
			if(dto.prodTypeUse == PRODUCT_TYPE) {
				getProductsByTypeName(dto.getUrl());
			}
		}
	}

	private void genCat(String catPath, String path, Map<String, String> urlWithUpdatedDates,
			List<ProductCategoryDto> catDtos, String topCat) throws IOException {

		for(ProductCategoryDto dto: catDtos){
			genPageContent(dto.getUrl(), path+topCat, catPath, urlWithUpdatedDates);
		}
	}

	private void genWorldCat(String catPath, String path, Map<String, String> urlWithUpdatedDates,
			List<Country> countries, String topCat) throws IOException{
		for(Country country: countries){
			genPageContent(country.getNameUrl(), path+topCat, catPath, urlWithUpdatedDates);
		}
	}

	private void genStates(String worldPath, String path,  Map<String, String> urlWithUpdatedDates,
			List<State> states, String topType) throws IOException {

		for(State state: states){
			genPageContent(state.getCountryId().getNameUrl()+"/"+state.getNameUrl(), path+topType, worldPath, urlWithUpdatedDates);
		}
	}

	private void genCities(String worldPath, String path,  Map<String, String> urlWithUpdatedDates,
			List<City> cities, String topType) throws IOException {

		for(City city: cities){
			genPageContent(city.getCountryId().getNameUrl()+"/"+city.getStateId().getNameUrl()+"/"+city.getNameUrl(),
					path+topType, worldPath, urlWithUpdatedDates);
		}
	}

	private void genSiteMapPage(String path, String domainUrl, String fileName, Map<String, String> fileNameAndUpdatedDates) {
		StringBuilder pageContent = new StringBuilder();
		pageContent.append("<?xml version=\"1.0\" encoding=\"UTF-8\"?>")
				.append("<urlset xmlns=\"http://www.sitemaps.org/schemas/sitemap/0.9\" xmlns:image=\"http://www.google.com/schemas/sitemap-image/1.1\">\n");

		for(String url: fileNameAndUpdatedDates.keySet()){
			//don't gen 404 page
			if(url.equals("/404")){
				continue;
			}

			pageContent.append("\t<url>\n");

			String url2=url;
			if(url.equals("/index")){
				url2 = "/";
			}

			pageContent.append("\t\t<loc>").append(domainUrl).append(url2).append("</loc>\n");
			pageContent.append("\t\t<lastmod>")
					.append(fileNameAndUpdatedDates.get(url))
					.append("</lastmod>\n");
			pageContent.append("\t</url>\n");
		}

		pageContent.append("</urlset>");

		savePageContent(pageContent.toString(), fileName, path);
	}

	private void genSiteMap(String path, String domainUrl, String fileName, Map<String, String> fileNameAndUpdatedDates) {
		StringBuilder pageContent = new StringBuilder();
		pageContent.append("<?xml version=\"1.0\" encoding=\"UTF-8\"?>")
				.append("<urlset xmlns=\"http://www.sitemaps.org/schemas/sitemap/0.9\" xmlns:image=\"http://www.google.com/schemas/sitemap-image/1.1\">\n");

		for(String url: fileNameAndUpdatedDates.keySet()){
			pageContent.append("\t<url>\n");

			pageContent.append("\t\t<loc>").append(domainUrl).append(url).append("</loc>\n");
			pageContent.append("\t\t<lastmod>")
					.append(fileNameAndUpdatedDates.get(url))
					.append("</lastmod>\n");
			pageContent.append("\t</url>\n");
		}

		pageContent.append("</urlset>");

		savePageContent(pageContent.toString(), fileName, path);
	}

	private void genSiteMapIndex(String path, String[] fileNames) {
		StringBuilder pageContent = new StringBuilder();
		pageContent.append("<?xml version=\"1.0\" encoding=\"UTF-8\"?>"
				+ "<sitemapindex xmlns=\"http://www.sitemaps.org/schemas/sitemap/0.9\">\n");

		for(String page: fileNames){
			pageContent.append("\t<sitemap>\n");
			pageContent.append("\t\t<loc>" + DOMAIN + "/").append(page).append("</loc>\n");
			pageContent.append("\t\t<lastmod>").append(AppUtils.getCurrentDateTime(AppConstEnum.Date.getId())).append("</lastmod>\n");
			pageContent.append("\t</sitemap>\n");
		}

		pageContent.append("</sitemapindex>");

		savePageContent(pageContent.toString(), "sitemap-index.xml", path);
	}

	//path is used to store gen content to local disk;
	//queryPath is used for http request
	//new param: , SitePageType pageType
	private void genPageContent(String pageName, String path, String queryPath, Map<String, String> urlWithUpdatedDates) throws IOException {
		String currentUrl = localServerDomain + ROOT_PATH+queryPath + pageName;
		//String productionUrl = productionServerDomain +queryPath + pageName;

		String htmlContent = getPageContent(currentUrl);
		//remove /public from site urls which is ROOT_PATH
		//this string should only be /public path after domain, for "/public/public-vegan-company"
		htmlContent = htmlContent.replaceAll("/public/", "/");

		//this method is very slow, due to network delay
		//String productionHtmlContent = getPageContent(productionUrl);
		String productionHtmlContent =AppUtils.readFileAsString(getProductionFileDirLocal() + queryPath+pageName+".html");

		 String currentDateString = AppUtils.getCurrentDateTime(AppConstEnum.Date.getId() );

		String correctDateString = calculateCorrectDateString(htmlContent, productionHtmlContent, currentDateString);

		htmlContent = htmlContent.replaceFirst(AppUtils.ModTimeString + currentDateString, AppUtils.ModTimeString + correctDateString);

		savePageContent(htmlContent, pageName+".html", path);

		urlWithUpdatedDates.putIfAbsent(queryPath + pageName, correctDateString);

		//Todo in the future
		// save performance with  bulk save when items amount less than 1000. https://docs.jmix.io/jmix/data-access/data-manager.html
//		SiteGenLog log = new SiteGenLog();
//		log.setUrlName(queryPath + pageName);
//		log.setLastModDate(currentDateString);
//		log.setLastVerifiedDate(AppUtils.getCurrentDateTime(AppConstEnum.Date.getId() ));
//		log.setPageType(pageType);
//		savePageUpdateInfoToDB(log);
	}

	private void savePageUpdateInfoToDB(SiteGenLog log) {
		dataManager.save(log);
	}

	private String calculateCorrectDateString(String htmlContent, String productionHtmlContent, String currentDateString){
		final String dateHolder="0000-00-00";

		//initial publish date, but no updated date meta on html page, so the default value is 2023-08-10
		final String firstProductionUpdateDateString="2023-08-10";

		/*
		compare with the page on production site:

		0. if there is no page with same name as current one (got 404 page), then this is the new file with current publish date
		1. if the current page is same as production page, then use the production page (content not changed since last published)
		2. if the current page is not same as production page, then use the current page with current publish date (content has been updated since last published)
		 */
		if(productionHtmlContent.isBlank()){
			return currentDateString;

		}else {

			htmlContent  = htmlContent.replaceFirst(AppUtils.ModTimeString + currentDateString, AppUtils.ModTimeString + dateHolder);

			String productionUpdatedDateString = AppUtils.getUpdatedDateString(productionHtmlContent);
			if( productionUpdatedDateString.isBlank()){
				productionUpdatedDateString = firstProductionUpdateDateString;

				productionHtmlContent = productionHtmlContent.replaceFirst(
						"<meta property=\"article:section\" content=\""+AppConstEnum.Html_Meta_Article_Section_Value.getId()+"\">",
						"<meta property=\"article:section\" content=\""+AppConstEnum.Html_Meta_Article_Section_Value.getId()+"\">"
								+ "\n<meta property=\"article:modified_time\" content=\""+dateHolder+"T00:00:00+00:00\">"
				);
			}else{
				productionHtmlContent = productionHtmlContent.replaceFirst(AppUtils.ModTimeString
						+ productionUpdatedDateString, AppUtils.ModTimeString + dateHolder);
			}

			//use old updated date
			if(htmlContent.equals(productionHtmlContent)){
				currentDateString = productionUpdatedDateString;
			}

		}

		return currentDateString;
	}

	private String getPageContent(String pageName) throws IOException {
		String result ="";
		try {
			Document doc = Jsoup.connect(pageName).get();
			result = doc.html();
		}catch (HttpStatusException e) {
			result = "404 Page Not Found";
			log.error("query yuveganlife.com production site, exception is: "+ e.getMessage() + ". The input pageName is: "+ pageName);
			if(e.getStatusCode() != HttpStatus.NOT_FOUND.value() ){
				throw e;
			}
		}

		return result;
	}

	private void savePageContent(String htmlContent, String fileName, String serverPath) {
		String path=serverPath + "/"+fileName;

		try {
			File file = new File(path);

			if (!file.getParentFile().exists()){
				boolean created = file.getParentFile().mkdirs();
				log.debug("dir created: "+ file.getParentFile().getName());
			}

			if (!file.exists()) {
				boolean created = file.createNewFile();

				if (!created) {
					log.debug("File did not created: "+ file.getAbsolutePath()+" "+ file.getName());
				}
			}

			BufferedWriter writer = new BufferedWriter(new FileWriter(file));
			writer.write(htmlContent);

			writer.close();

		} catch (Exception e) {
			log.error("save html page to local dir error, path is: "+ path, e);
		}
	}

	public void copySiteToTempDir(String pathFrom, String pathTo){
		try{
			//delete temp dir first
			FileUtils.deleteDirectory(new File(pathTo));
			FileUtils.copyDirectory(new File(pathFrom), new File(pathTo));

		}catch (Exception e) {
			log.error("copy yuveganlife site dir to local dir error, path from is: "+ pathFrom+"; path to is: "+ pathTo, e);
		}
	}

}
