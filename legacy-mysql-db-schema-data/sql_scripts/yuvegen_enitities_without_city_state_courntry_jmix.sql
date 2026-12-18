-- MySQL dump 10.13  Distrib 8.0.29, for Linux (x86_64)
--
-- Host: localhost    Database: yuvegandb1
-- ------------------------------------------------------
-- Server version	5.7.40-log

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `BRAND`
--

DROP TABLE IF EXISTS `BRAND`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `BRAND` (
  `ID` bigint(20) NOT NULL AUTO_INCREMENT,
  `BRAND_NAME` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `BELONGED_COMPANY_ID` bigint(20) DEFAULT NULL,
  `VERSION` int(11) NOT NULL,
  `LAST_MODIFIED_BY` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `LAST_MODIFIED_DATE` datetime DEFAULT NULL,
  `DELETED_BY` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `DELETED_DATE` datetime DEFAULT NULL,
  `CREATED_BY` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `CREATED_DATE` datetime DEFAULT NULL,
  `SORT_ORDER` smallint(6) DEFAULT NULL,
  `AFFLIATE_PROGRAM_URL` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `AMAZON_PROGRAM_URL` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `COUPON_CODE` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `IF_AFFLIATE_PROGRAM` bit(1) NOT NULL,
  `BRAND_START_YEAR` varchar(4) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `ABILLION_REVIEW_URL` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `BRAND_DESC` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `DIRECT_SELL_URL` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `OPEN_FOOD_FACTS_URL` varchar(355) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `DIRECT_SELL_TO_REGIONS` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  PRIMARY KEY (`ID`),
  KEY `IDX_BRAND_BELONGED_COMPANY` (`BELONGED_COMPANY_ID`),
  CONSTRAINT `FK_BRAND_ON_BELONGED_COMPANY` FOREIGN KEY (`BELONGED_COMPANY_ID`) REFERENCES `COMPANY` (`ID`)
) ENGINE=InnoDB AUTO_INCREMENT=12 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `BRAND`
--

LOCK TABLES `BRAND` WRITE;
/*!40000 ALTER TABLE `BRAND` DISABLE KEYS */;
INSERT INTO `BRAND` VALUES (1,'Beyond Meat',1,5,'admin','2023-04-25 00:07:37',NULL,NULL,'admin','2023-04-21 17:54:04',100,NULL,'https://www.amazon.com/stores/BeyondMeat/page/CD119722-2C93-4249-989C-9A78BEF05743',NULL,_binary '','2012','https://www.abillion.com/explore/products?q=beyond+meat',NULL,'https://www.beyondmeat.com/en-US/products/','https://world.openfoodfacts.org/cgi/search.pl?search_terms=beyond+meat',NULL),(2,'akua',2,3,'admin','2023-04-23 03:15:16',NULL,NULL,'admin','2023-04-22 20:19:33',100,NULL,'https://www.amazon.com/stores/AKUA/AKUA/page/65A47BE3-FBB7-41E1-A800-A31256175F5D',NULL,_binary '\0','2019',NULL,NULL,'https://akua.co/collections/shop-all-products',NULL,'US'),(3,'All Vegetarian Inc.',3,3,'admin','2023-04-23 03:15:36',NULL,NULL,'admin','2023-04-22 22:05:30',100,NULL,NULL,NULL,_binary '\0',NULL,'https://www.abillion.com/brands/all-vegetarian-inc-10000599',NULL,'https://veganforall.com/collections/shop-now',NULL,'US'),(4,'Artisan Grains',4,2,'admin','2023-04-23 03:16:29',NULL,NULL,'admin','2023-04-22 22:20:37',100,NULL,'https://www.amazon.co.uk/stores/Artisan+Grains/page/F225F140-3F24-473D-A3AD-C7D131276F7A',NULL,_binary '\0',NULL,NULL,NULL,NULL,NULL,'N/A'),(5,'Vegan Pudding & Co.',5,3,'admin','2023-04-24 15:23:29',NULL,NULL,'admin','2023-04-22 23:38:40',100,NULL,NULL,NULL,_binary '\0',NULL,'https://www.abillion.com/brands/vegan-pudding-and-co-10003397',NULL,'http://www.veganpuddingco.com/shop.html',NULL,'Canada'),(6,'Smart Bites',6,2,'admin','2023-04-23 03:18:42',NULL,NULL,'admin','2023-04-22 23:53:43',100,NULL,NULL,NULL,_binary '\0',NULL,'https://www.abillion.com/brands/smart-bite-10104191',NULL,'https://www.smartbitesnacks.com/collections/all',NULL,'US and Canada'),(7,'Astrid Och Aporna',7,2,'admin','2023-04-23 03:18:59',NULL,NULL,'admin','2023-04-23 00:09:27',100,NULL,NULL,NULL,_binary '\0',NULL,'https://www.abillion.com/brands/astrid-och-aporna-10017460',NULL,NULL,NULL,'N/A'),(8,'Thrive Plant Co.',8,2,'admin','2023-04-23 03:19:18',NULL,NULL,'admin','2023-04-23 00:31:54',100,NULL,NULL,NULL,_binary '\0','2023',NULL,NULL,'https://thriveplantco.com/products/vegan-protein',NULL,'Canada'),(9,'Barvecue',9,2,'admin','2023-04-23 03:19:39',NULL,NULL,'admin','2023-04-23 03:11:14',100,NULL,NULL,NULL,_binary '\0','2017',NULL,NULL,'https://barvecue.com/pages/buy-online',NULL,'US'),(10,'San Remo',10,2,'admin','2023-04-23 03:36:19',NULL,NULL,'admin','2023-04-23 03:36:04',100,NULL,NULL,NULL,_binary '\0',NULL,NULL,NULL,NULL,NULL,'n/a'),(11,'Better Nature',11,1,NULL,'2023-04-23 04:07:38',NULL,NULL,'admin','2023-04-23 04:07:38',100,NULL,'https://www.amazon.co.uk/stores/BetterNatureFoods/page/B04A101C-BB0A-4470-BBA6-CDEA76DE4684',NULL,_binary '\0',NULL,NULL,NULL,'https://www.betternaturetempeh.co/shop',NULL,'UK');
/*!40000 ALTER TABLE `BRAND` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `BRAND_PRODUCT_FEATURE`
--

DROP TABLE IF EXISTS `BRAND_PRODUCT_FEATURE`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `BRAND_PRODUCT_FEATURE` (
  `ID` int(11) NOT NULL,
  `BRAND_ID` bigint(20) NOT NULL,
  `PRODUCT_FEATURE_ID` int(11) NOT NULL,
  `SORT_ORDER` int(11) NOT NULL,
  `VERSION` int(11) NOT NULL,
  `CREATED_BY` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `CREATED_DATE` datetime DEFAULT NULL,
  `LAST_MODIFIED_BY` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `LAST_MODIFIED_DATE` datetime DEFAULT NULL,
  PRIMARY KEY (`ID`),
  UNIQUE KEY `IDX_BRAND_PRODUCT_FEATURE_UNQ` (`BRAND_ID`,`PRODUCT_FEATURE_ID`),
  KEY `IDX_BRAND_PRODUCT_FEATURE_BRAND` (`BRAND_ID`),
  KEY `IDX_BRAND_PRODUCT_FEATURE_PRODUCT_FEATURE` (`PRODUCT_FEATURE_ID`),
  CONSTRAINT `FK_BRAND_PRODUCT_FEATURE_ON_BRAND` FOREIGN KEY (`BRAND_ID`) REFERENCES `BRAND` (`ID`),
  CONSTRAINT `FK_BRAND_PRODUCT_FEATURE_ON_PRODUCT_FEATURE` FOREIGN KEY (`PRODUCT_FEATURE_ID`) REFERENCES `PRODUCT_FEATURE` (`ID`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `BRAND_PRODUCT_FEATURE`
--

LOCK TABLES `BRAND_PRODUCT_FEATURE` WRITE;
/*!40000 ALTER TABLE `BRAND_PRODUCT_FEATURE` DISABLE KEYS */;
INSERT INTO `BRAND_PRODUCT_FEATURE` VALUES (101,5,10,100,1,'admin','2023-04-24 15:05:46',NULL,'2023-04-24 15:05:46'),(202,5,15,100,1,'admin','2023-04-24 15:23:29',NULL,'2023-04-24 15:23:29');
/*!40000 ALTER TABLE `BRAND_PRODUCT_FEATURE` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `COMPANY`
--

DROP TABLE IF EXISTS `COMPANY`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `COMPANY` (
  `ID` bigint(20) NOT NULL AUTO_INCREMENT,
  `COMPANY_NAME` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `CREATED_BY` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `CREATED_DATE` datetime DEFAULT NULL,
  `LAST_MODIFIED_BY` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `LAST_MODIFIED_DATE` datetime DEFAULT NULL,
  `DELETED_BY` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `DELETED_DATE` datetime DEFAULT NULL,
  `SORT_ORDER` smallint(6) DEFAULT NULL,
  `COMPANY_STATUS` int(11) DEFAULT NULL,
  `LOCATION_CITY_ID` int(11) DEFAULT NULL,
  `LOCATION_COUNTRY_ID` int(11) DEFAULT NULL,
  `LOCATION_STATE_ID` int(11) DEFAULT NULL,
  `COMPANY_URL` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `START_DATE` varchar(4) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `GENERAL_CONTACT_EMAIL` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `IF_VEGAN_COMPANY` bit(1) NOT NULL,
  `BOUGHT_BY_COMPANY_ID` bigint(20) DEFAULT NULL,
  `BOUGHT_BY_YEAR` varchar(4) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `COMPANY_DESC` varchar(455) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `CONTACT_PERSON_EMAIL` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `CONTACT_PERSON_NAME` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `CONTACT_PERSON_POSITION` int(11) DEFAULT NULL,
  `IF_WOMAN_OWNED` bit(1) NOT NULL,
  `PUBLIC_STOCK_INFO` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `CONTACT_PERSON_LINKEDIN` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `CONTACT_PERSON_TWITTER` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `CONTACT_HISTORY` varchar(455) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `SALE_TO_REGIONS` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `NOTES` varchar(455) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  PRIMARY KEY (`ID`),
  KEY `IDX_COMPANY_LOCATION_CITY` (`LOCATION_CITY_ID`),
  KEY `IDX_COMPANY_LOCATION_COUNTRY` (`LOCATION_COUNTRY_ID`),
  KEY `IDX_COMPANY_LOCATION_STATE` (`LOCATION_STATE_ID`),
  KEY `IDX_COMPANY_BOUGHT_BY_COMPANY` (`BOUGHT_BY_COMPANY_ID`),
  CONSTRAINT `FK_COMPANY_ON_BOUGHT_BY_COMPANY` FOREIGN KEY (`BOUGHT_BY_COMPANY_ID`) REFERENCES `COMPANY` (`ID`),
  CONSTRAINT `FK_COMPANY_ON_LOCATION_CITY` FOREIGN KEY (`LOCATION_CITY_ID`) REFERENCES `cities` (`id`),
  CONSTRAINT `FK_COMPANY_ON_LOCATION_COUNTRY` FOREIGN KEY (`LOCATION_COUNTRY_ID`) REFERENCES `countries` (`id`),
  CONSTRAINT `FK_COMPANY_ON_LOCATION_STATE` FOREIGN KEY (`LOCATION_STATE_ID`) REFERENCES `states` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=12 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `COMPANY`
--

LOCK TABLES `COMPANY` WRITE;
/*!40000 ALTER TABLE `COMPANY` DISABLE KEYS */;
INSERT INTO `COMPANY` VALUES (1,'Beyond Meat Inc.','admin','2023-04-19 22:34:07','admin','2023-04-21 17:10:35',NULL,NULL,100,10,115937,233,1416,'https://www.beyondmeat.com/','2009',NULL,_binary '',NULL,NULL,NULL,NULL,'Ethan Brown',10,_binary '\0','NASDAQ:BYND','https://www.linkedin.com/in/ethan-brown-b985a247',NULL,NULL,'\'\'',NULL),(2,'AKUA','admin','2023-04-20 02:56:35','admin','2023-04-23 03:17:05',NULL,NULL,100,10,122795,233,1452,'https://akua.co/','2017',NULL,_binary '',NULL,NULL,NULL,NULL,'Courtney Boyd Myers, Matthew Lebo',15,_binary '',NULL,NULL,NULL,NULL,'US',NULL),(3,'All Vegetarian Inc.','admin','2023-04-22 22:04:23',NULL,'2023-04-22 22:04:23',NULL,NULL,100,10,115928,233,1416,'https://veganforall.com/','1993','info@veganforall.com',_binary '',NULL,NULL,NULL,NULL,NULL,NULL,_binary '\0',NULL,NULL,NULL,NULL,'US',NULL),(4,'Artisan Grains','admin','2023-04-22 22:15:21','admin','2023-04-23 03:16:23',NULL,NULL,100,10,52014,232,2336,'https://www.artisangrains.co.uk/','2012',NULL,_binary '',NULL,NULL,NULL,NULL,'Sam Jacobi',10,_binary '\0',NULL,NULL,NULL,NULL,'\'\'','natural ingredients'),(5,'Vegan Pudding & Co.','admin','2023-04-22 23:33:32','admin','2023-04-23 03:16:45',NULL,NULL,100,10,17145,39,875,'http://www.veganpuddingco.com/','2015','veganpuddingco@gmail.com',_binary '',NULL,NULL,NULL,NULL,'Sora Takayama',10,_binary '\0',NULL,NULL,NULL,NULL,'\'\'',NULL),(6,'Smart Bites Snacks','admin','2023-04-22 23:49:45','admin','2023-04-22 23:50:20',NULL,NULL,100,10,17145,39,875,'https://www.smartbitesnacks.com/','2007',NULL,_binary '',NULL,NULL,NULL,NULL,'Martin Ondrasek and Blanka Ondrasek',15,_binary '\0',NULL,'https://ca.linkedin.com/in/martin-ondrasek-97baa2102',NULL,NULL,'US and Canada',NULL),(7,'Astrid Och Aporna','admin','2023-04-23 00:05:54',NULL,'2023-04-23 00:05:54',NULL,NULL,100,10,103517,213,1541,'https://astridochaporna.se/','2007','info@kalefoods.com',_binary '',NULL,NULL,NULL,NULL,NULL,NULL,_binary '\0',NULL,NULL,NULL,NULL,'N/A',NULL),(8,'Thrive Plant Co.','admin','2023-04-23 00:26:50',NULL,'2023-04-23 00:26:50',NULL,NULL,100,10,NULL,39,866,'https://thriveplantco.com/','2023','hello@thriveplantco.com',_binary '',NULL,NULL,NULL,NULL,'Ryan Herniman',10,_binary '\0',NULL,'https://ca.linkedin.com/in/ryanherniman',NULL,NULL,'Canada',NULL),(9,'Barvecue','admin','2023-04-23 03:08:56',NULL,'2023-04-23 03:08:56',NULL,NULL,100,10,114647,233,1447,'https://barvecue.com/','2017',NULL,_binary '',NULL,NULL,NULL,NULL,'Gary Cooper Jr.,Zack Werner, Jeni Cooper',15,_binary '\0',NULL,NULL,NULL,NULL,'US',NULL),(10,'San Remo Food Importers Ltd.','admin','2023-04-23 03:33:25',NULL,'2023-04-23 03:33:25',NULL,NULL,100,10,17145,39,875,'https://sanremofoods.com/','1985','info@sanremofoods.com',_binary '\0',NULL,NULL,NULL,NULL,NULL,NULL,_binary '\0',NULL,NULL,NULL,NULL,'N/A','San Remo Brand Canned beans are vegan products'),(11,'Better Nature Ltd','admin','2023-04-23 03:52:10',NULL,'2023-04-23 03:52:10',NULL,NULL,100,10,50388,232,2336,'https://www.betternaturetempeh.co/','2018','hello@betternaturefoods.co',_binary '\0',NULL,NULL,NULL,NULL,'Amadeus Driando, Chris Kong, Fabio Rinaldo, Elin Roberts',15,_binary '\0',NULL,'https://id.linkedin.com/in/driando/',NULL,NULL,'UK',NULL);
/*!40000 ALTER TABLE `COMPANY` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `CONTINENTS`
--

DROP TABLE IF EXISTS `CONTINENTS`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `CONTINENTS` (
  `code` varchar(2) COLLATE utf8mb4_unicode_ci NOT NULL,
  `name` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  PRIMARY KEY (`code`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `CONTINENTS`
--

LOCK TABLES `CONTINENTS` WRITE;
/*!40000 ALTER TABLE `CONTINENTS` DISABLE KEYS */;
INSERT INTO `CONTINENTS` VALUES ('AF','Africa'),('AN','Antarctica'),('AS','Asia'),('EU','Europe'),('NA','North America'),('OC','Oceania'),('SA','South America');
/*!40000 ALTER TABLE `CONTINENTS` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `DATABASECHANGELOG`
--

DROP TABLE IF EXISTS `DATABASECHANGELOG`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `DATABASECHANGELOG` (
  `ID` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `AUTHOR` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `FILENAME` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `DATEEXECUTED` datetime NOT NULL,
  `ORDEREXECUTED` int(11) NOT NULL,
  `EXECTYPE` varchar(10) COLLATE utf8mb4_unicode_ci NOT NULL,
  `MD5SUM` varchar(35) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `DESCRIPTION` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `COMMENTS` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `TAG` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `LIQUIBASE` varchar(20) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `CONTEXTS` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `LABELS` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `DEPLOYMENT_ID` varchar(10) COLLATE utf8mb4_unicode_ci DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `DATABASECHANGELOG`
--

LOCK TABLES `DATABASECHANGELOG` WRITE;
/*!40000 ALTER TABLE `DATABASECHANGELOG` DISABLE KEYS */;
INSERT INTO `DATABASECHANGELOG` VALUES ('1','data','io/jmix/data/liquibase/changelog/001-data.xml','2023-04-19 20:00:28',1,'EXECUTED','8:54d483c7877cd3008e00d3ace3520c01','createTable tableName=SYS_SEQUENCE','',NULL,'4.11.0','!cuba',NULL,'1934427820'),('1','ui-data','io/jmix/uidata/liquibase/changelog/001-ui-data.xml','2023-04-19 20:00:28',2,'EXECUTED','8:eb9a995e63e9721e5c0d41ef59d75f53','createTable tableName=UI_SETTING','',NULL,'4.11.0',NULL,NULL,'1934427820'),('2','ui-data','io/jmix/uidata/liquibase/changelog/001-ui-data.xml','2023-04-19 20:00:28',3,'EXECUTED','8:9b2741cf42ed98a04110bdc8eda09792','createTable tableName=UI_FILTER_CONFIGURATION','',NULL,'4.11.0',NULL,NULL,'1934427820'),('3','ui-data','io/jmix/uidata/liquibase/changelog/001-ui-data.xml','2023-04-19 20:00:28',4,'EXECUTED','8:5bde97a30f2ad570342f7733ebd74776','addColumn tableName=UI_FILTER_CONFIGURATION','',NULL,'4.11.0',NULL,NULL,'1934427820'),('4','ui-data','io/jmix/uidata/liquibase/changelog/001-ui-data.xml','2023-04-19 20:00:28',5,'EXECUTED','8:8d5d3ffa3d4b15a3dfd956e818bbd5b5','addColumn tableName=UI_FILTER_CONFIGURATION; renameColumn newColumnName=CONFIGURATION_ID, oldColumnName=CODE, tableName=UI_FILTER_CONFIGURATION','',NULL,'4.11.0',NULL,NULL,'1934427820'),('5','ui-data','io/jmix/uidata/liquibase/changelog/001-ui-data.xml','2023-04-19 20:00:28',6,'EXECUTED','8:e61cc50fd8b4a76acd0ce1c6fcd6c77a','createTable tableName=UI_TABLE_PRESENTATION','',NULL,'4.11.0','!cuba',NULL,'1934427820'),('1','security-data','io/jmix/securitydata/liquibase/changelog/001-security-data.xml','2023-04-19 20:00:28',7,'EXECUTED','8:503f3f1463afb1a6ee2f72a85913268d','createTable tableName=SEC_RESOURCE_ROLE; createTable tableName=SEC_ROW_LEVEL_ROLE; createTable tableName=SEC_RESOURCE_POLICY; createTable tableName=SEC_ROW_LEVEL_POLICY; createTable tableName=SEC_ROLE_ASSIGNMENT','',NULL,'4.11.0',NULL,NULL,'1934427820'),('2-mysql','security-data','io/jmix/securitydata/liquibase/changelog/001-security-data.xml','2023-04-19 20:00:28',8,'EXECUTED','8:dfbf24026eacae849114cbabdfa382c8','addColumn tableName=SEC_RESOURCE_ROLE; createIndex indexName=IDX_RESOURCE_ROLE_UN_C, tableName=SEC_RESOURCE_ROLE; sql','',NULL,'4.11.0',NULL,NULL,'1934427820'),('3-mysql','security-data','io/jmix/securitydata/liquibase/changelog/001-security-data.xml','2023-04-19 20:00:28',9,'EXECUTED','8:de06a61b0f5ff58822d84a73e7a77a9d','addColumn tableName=SEC_ROW_LEVEL_ROLE; createIndex indexName=IDX_ROW_LEVEL_ROLE_UN_C, tableName=SEC_ROW_LEVEL_ROLE; sql','',NULL,'4.11.0',NULL,NULL,'1934427820'),('4','security-data','io/jmix/securitydata/liquibase/changelog/001-security-data.xml','2023-04-19 20:00:28',10,'EXECUTED','8:604553db900aa6050bcdd0bd49ff2085','createTable tableName=persistent_logins','',NULL,'4.11.0',NULL,NULL,'1934427820'),('1','security-data','io/jmix/securitydata/liquibase/changelog/002-security-data.xml','2023-04-19 20:00:28',11,'EXECUTED','8:37a554d561f02064fd71dfd0f02278f7','addColumn tableName=SEC_RESOURCE_ROLE; addColumn tableName=SEC_ROW_LEVEL_ROLE','',NULL,'4.11.0',NULL,NULL,'1934427820'),('2','security-data','io/jmix/securitydata/liquibase/changelog/002-security-data.xml','2023-04-19 20:00:28',12,'EXECUTED','8:5c34b3970ba6bbc4416659e74155e59b','addColumn tableName=SEC_RESOURCE_ROLE','',NULL,'4.11.0',NULL,NULL,'1934427820'),('1','security-data','io/jmix/securitydata/liquibase/changelog/003-security-data.xml','2023-04-19 20:00:28',13,'EXECUTED','8:d98c112d8f942229e70a9b60fdeeca4f','createTable tableName=SEC_USER_SUBSTITUTION','',NULL,'4.11.0','!cuba',NULL,'1934427820'),('1','yuvgenlife-jmix-app','com/yuveganjmix/liquibase/changelog/010-init-user.xml','2023-04-19 20:00:29',14,'EXECUTED','8:1d9ed0cf021da9c0832f9557ecfba176','createTable tableName=USER_','',NULL,'4.11.0','!cuba',NULL,'1934427820'),('2','yuvgenlife-jmix-app','com/yuveganjmix/liquibase/changelog/010-init-user.xml','2023-04-19 20:00:29',15,'EXECUTED','8:63c5b17e175271a24edc8e664beca638','createIndex indexName=IDX_USER__ON_USERNAME, tableName=USER_','',NULL,'4.11.0','!cuba',NULL,'1934427820'),('3','yuvgenlife-jmix-app','com/yuveganjmix/liquibase/changelog/010-init-user.xml','2023-04-19 20:00:29',16,'EXECUTED','8:ac158511d8a5a5c827cd6f3ff858ac4a','insert tableName=USER_; insert tableName=USER_','',NULL,'4.11.0','!cuba',NULL,'1934427820'),('4','yuvgenlife-jmix-app','com/yuveganjmix/liquibase/changelog/010-init-user.xml','2023-04-19 20:00:29',17,'EXECUTED','8:eb22dd77008053ea3412055fa334d8af','insert tableName=SEC_ROLE_ASSIGNMENT; insert tableName=SEC_ROLE_ASSIGNMENT','',NULL,'4.11.0','!cuba',NULL,'1934427820'),('1','yuvgenlife-jmix-app','com/yuveganjmix/liquibase/changelog/2023/04/14-094915-60a7737d.xml','2023-04-19 20:00:29',18,'EXECUTED','8:74accdabbef59f72529b37090456d2f8','createTable tableName=TOP_LEVEL_SUBJECT','',NULL,'4.11.0',NULL,NULL,'1934427820'),('1','yuvgenlife-jmix-app','com/yuveganjmix/liquibase/changelog/2023/04/14-103758-60a7737d.xml','2023-04-19 20:00:29',19,'EXECUTED','8:84ce3288dd16c5d0a68829a085fdfc93','createTable tableName=PRODUCT_CATEGORY','',NULL,'4.11.0',NULL,NULL,'1934427820'),('2','yuvgenlife-jmix-app','com/yuveganjmix/liquibase/changelog/2023/04/14-103758-60a7737d.xml','2023-04-19 20:00:29',20,'EXECUTED','8:83ffac7d699a36ae08e995a55722478b','addUniqueConstraint constraintName=IDX_TOP_LEVEL_SUBJECT_UNQ, tableName=TOP_LEVEL_SUBJECT','',NULL,'4.11.0',NULL,NULL,'1934427820'),('3','yuvgenlife-jmix-app','com/yuveganjmix/liquibase/changelog/2023/04/14-103758-60a7737d.xml','2023-04-19 20:00:29',21,'EXECUTED','8:b47bf5fe795edf019d9d5b512a3f4acc','createIndex indexName=IDX_PRODUCT_CATEGORY_BELONGED_SUBJECT, tableName=PRODUCT_CATEGORY; addForeignKeyConstraint baseTableName=PRODUCT_CATEGORY, constraintName=FK_PRODUCT_CATEGORY_ON_BELONGED_SUBJECT, referencedTableName=TOP_LEVEL_SUBJECT','',NULL,'4.11.0',NULL,NULL,'1934427820'),('4','yuvgenlife-jmix-app','com/yuveganjmix/liquibase/changelog/2023/04/14-103758-60a7737d.xml','2023-04-19 20:00:29',22,'EXECUTED','8:51a4dbe8ad0d4363699d2fe9b8a1574e','createIndex indexName=IDX_PRODUCT_CATEGORY_UNQ, tableName=PRODUCT_CATEGORY','',NULL,'4.11.0',NULL,NULL,'1934427820'),('1','yuvgenlife-jmix-app','com/yuveganjmix/liquibase/changelog/2023/04/15-163732-60a7737d.xml','2023-04-19 20:00:29',23,'EXECUTED','8:a964925da54b17c9e6341ae281a24c8f','createTable tableName=PRODUCT_TYPE','',NULL,'4.11.0',NULL,NULL,'1934427820'),('2','yuvgenlife-jmix-app','com/yuveganjmix/liquibase/changelog/2023/04/15-163732-60a7737d.xml','2023-04-19 20:00:29',24,'EXECUTED','8:def09ccf26bc3bd17c8afc473c091080','createIndex indexName=IDX_PRODUCT_TYPE_BELONGED_PRODUCT_CATEGORY, tableName=PRODUCT_TYPE; addForeignKeyConstraint baseTableName=PRODUCT_TYPE, constraintName=FK_PRODUCT_TYPE_ON_BELONGED_PRODUCT_CATEGORY, referencedTableName=PRODUCT_CATEGORY','',NULL,'4.11.0',NULL,NULL,'1934427820'),('1','yuvgenlife-jmix-app','com/yuveganjmix/liquibase/changelog/2023/04/15-164237-60a7737d.xml','2023-04-19 20:00:29',25,'EXECUTED','8:2b3aa8fdbf48b1bd34cb59bc896a5a75','addColumn tableName=PRODUCT_TYPE','',NULL,'4.11.0',NULL,NULL,'1934427820'),('1','yuvgenlife-jmix-app','com/yuveganjmix/liquibase/changelog/2023/04/16-202553-60a7737d.xml','2023-04-19 20:00:29',26,'EXECUTED','8:6a34bad30fc007e13d8deb95b1fc6bd9','createTable tableName=BRAND','',NULL,'4.11.0',NULL,NULL,'1934427820'),('2','yuvgenlife-jmix-app','com/yuveganjmix/liquibase/changelog/2023/04/16-202553-60a7737d.xml','2023-04-19 20:00:29',27,'EXECUTED','8:a8717f0516ece6bda4154a3e22c1d259','createTable tableName=COMPANY','',NULL,'4.11.0',NULL,NULL,'1934427820'),('3','yuvgenlife-jmix-app','com/yuveganjmix/liquibase/changelog/2023/04/16-202553-60a7737d.xml','2023-04-19 20:00:29',28,'EXECUTED','8:0fc10691a576a835ef9c8fc5acbc66ac','createTable tableName=PRODUCT','',NULL,'4.11.0',NULL,NULL,'1934427820'),('4','yuvgenlife-jmix-app','com/yuveganjmix/liquibase/changelog/2023/04/16-202553-60a7737d.xml','2023-04-19 20:00:29',29,'EXECUTED','8:a2b2ac46765fa744d0308096586142b7','createIndex indexName=IDX_BRAND_BELONGED_COMPANY, tableName=BRAND; addForeignKeyConstraint baseTableName=BRAND, constraintName=FK_BRAND_ON_BELONGED_COMPANY, referencedTableName=COMPANY','',NULL,'4.11.0',NULL,NULL,'1934427820'),('5','yuvgenlife-jmix-app','com/yuveganjmix/liquibase/changelog/2023/04/16-202553-60a7737d.xml','2023-04-19 20:00:29',30,'EXECUTED','8:05049e66071a5deaf10c935823c22aee','createIndex indexName=IDX_PRODUCT_BELONGED_BRAND, tableName=PRODUCT; addForeignKeyConstraint baseTableName=PRODUCT, constraintName=FK_PRODUCT_ON_BELONGED_BRAND, referencedTableName=BRAND','',NULL,'4.11.0',NULL,NULL,'1934427820'),('6','yuvgenlife-jmix-app','com/yuveganjmix/liquibase/changelog/2023/04/16-202553-60a7737d.xml','2023-04-19 20:00:29',31,'EXECUTED','8:7469906b3917d7a625cf441a566583c0','createIndex indexName=IDX_PRODUCT_BELONGED_PRODUCT_TYPE, tableName=PRODUCT; addForeignKeyConstraint baseTableName=PRODUCT, constraintName=FK_PRODUCT_ON_BELONGED_PRODUCT_TYPE, referencedTableName=PRODUCT_TYPE','',NULL,'4.11.0',NULL,NULL,'1934427820'),('1','yuvgenlife-jmix-app','com/yuveganjmix/liquibase/changelog/2023/04/16-203447-60a7737d.xml','2023-04-19 20:00:29',32,'EXECUTED','8:ee25394f28216c70b3c9cd93dae086a1','addColumn tableName=BRAND','',NULL,'4.11.0',NULL,NULL,'1934427820'),('2','yuvgenlife-jmix-app','com/yuveganjmix/liquibase/changelog/2023/04/16-203447-60a7737d.xml','2023-04-19 20:00:30',33,'EXECUTED','8:76bd492c9a7d1b938235dbe6e12da569','addColumn tableName=COMPANY','',NULL,'4.11.0',NULL,NULL,'1934427820'),('3','yuvgenlife-jmix-app','com/yuveganjmix/liquibase/changelog/2023/04/16-203447-60a7737d.xml','2023-04-19 20:00:30',34,'EXECUTED','8:d8bfa9fedcf71f9819077536391215bf','addColumn tableName=PRODUCT','',NULL,'4.11.0',NULL,NULL,'1934427820'),('1','yuvgenlife-jmix-app','com/yuveganjmix/liquibase/changelog/2023/04/19-111229-60a7737d.xml','2023-04-19 20:00:30',35,'EXECUTED','8:cc57964764be70f15c2be1355326386d','createTable tableName=CONTINENTS','',NULL,'4.11.0',NULL,NULL,'1934427820'),('2','yuvgenlife-jmix-app','com/yuveganjmix/liquibase/changelog/2023/04/19-111229-60a7737d.xml','2023-04-19 20:00:30',36,'EXECUTED','8:0edb48c9d537f5ea513d6b5fe6c905d6','addColumn tableName=COMPANY','',NULL,'4.11.0',NULL,NULL,'1934427820'),('3','yuvgenlife-jmix-app','com/yuveganjmix/liquibase/changelog/2023/04/19-111229-60a7737d.xml','2023-04-19 20:00:30',37,'EXECUTED','8:2998678e5a1968d6608dea0710fa1ebd','createIndex indexName=IDX_COMPANY_LOCATION_CITY, tableName=COMPANY','',NULL,'4.11.0',NULL,NULL,'1934427820'),('4','yuvgenlife-jmix-app','com/yuveganjmix/liquibase/changelog/2023/04/19-111229-60a7737d.xml','2023-04-19 20:00:30',38,'EXECUTED','8:249fed4dbbda0d2646ee6fcdb6098b43','createIndex indexName=IDX_COMPANY_LOCATION_COUNTRY, tableName=COMPANY','',NULL,'4.11.0',NULL,NULL,'1934427820'),('5','yuvgenlife-jmix-app','com/yuveganjmix/liquibase/changelog/2023/04/19-111229-60a7737d.xml','2023-04-19 20:00:30',39,'EXECUTED','8:e18423385e2105384b41d60da492cdcf','createIndex indexName=IDX_COMPANY_LOCATION_STATE, tableName=COMPANY','',NULL,'4.11.0',NULL,NULL,'1934427820'),('1','yuvgenlife-jmix-app','com/yuveganjmix/liquibase/changelog/2023/04/19-112913-60a7737d.xml','2023-04-19 20:00:30',40,'EXECUTED','8:f409e98bc205fe359f1ef8edb3f006d7','addForeignKeyConstraint baseTableName=COMPANY, constraintName=FK_COMPANY_ON_LOCATION_CITY, referencedTableName=cities','',NULL,'4.11.0',NULL,NULL,'1934427820'),('2','yuvgenlife-jmix-app','com/yuveganjmix/liquibase/changelog/2023/04/19-112913-60a7737d.xml','2023-04-19 20:00:30',41,'EXECUTED','8:77d9a8bf339f04817e4d924b1acfed43','addForeignKeyConstraint baseTableName=COMPANY, constraintName=FK_COMPANY_ON_LOCATION_COUNTRY, referencedTableName=countries','',NULL,'4.11.0',NULL,NULL,'1934427820'),('3','yuvgenlife-jmix-app','com/yuveganjmix/liquibase/changelog/2023/04/19-112913-60a7737d.xml','2023-04-19 20:00:30',42,'EXECUTED','8:7f6ff9401349062b75d96ff05c7ff0b0','addForeignKeyConstraint baseTableName=COMPANY, constraintName=FK_COMPANY_ON_LOCATION_STATE, referencedTableName=states','',NULL,'4.11.0',NULL,NULL,'1934427820'),('1','yuvgenlife-jmix-app','com/yuveganjmix/liquibase/changelog/2023/04/19-151534-60a7737d.xml','2023-04-19 22:17:34',43,'EXECUTED','8:02083153c721ac881bc6f5feaa75c245','addColumn tableName=COMPANY','',NULL,'4.11.0',NULL,NULL,'1942653683'),('1','yuvgenlife-jmix-app','com/yuveganjmix/liquibase/changelog/2023/04/19-155422-60a7737d.xml','2023-04-19 22:54:44',44,'EXECUTED','8:35fb7ba482070fd68ad188b71fa1513e','addColumn tableName=COMPANY','',NULL,'4.11.0',NULL,NULL,'1944883940'),('2','yuvgenlife-jmix-app','com/yuveganjmix/liquibase/changelog/2023/04/19-155422-60a7737d.xml','2023-04-19 22:54:44',45,'EXECUTED','8:e96aee63231c8afe41ae86ff315a69ba','addColumn tableName=COMPANY; addNotNullConstraint columnName=IF_VEGAN_COMPANY, tableName=COMPANY','',NULL,'4.11.0',NULL,NULL,'1944883940'),('1','yuvgenlife-jmix-app','com/yuveganjmix/liquibase/changelog/2023/04/19-192907-60a7737d.xml','2023-04-20 02:32:22',46,'EXECUTED','8:c00f7000fec750b1d371599b8557587d','addColumn tableName=BRAND','',NULL,'4.11.0',NULL,NULL,'1957942452'),('2','yuvgenlife-jmix-app','com/yuveganjmix/liquibase/changelog/2023/04/19-192907-60a7737d.xml','2023-04-20 02:32:22',47,'EXECUTED','8:e2bad338a6dcacc9375799579a5b5ae8','addColumn tableName=COMPANY','',NULL,'4.11.0',NULL,NULL,'1957942452'),('3','yuvgenlife-jmix-app','com/yuveganjmix/liquibase/changelog/2023/04/19-192907-60a7737d.xml','2023-04-20 02:32:23',48,'EXECUTED','8:4c29b68a92d64f34509b407497cf00da','addColumn tableName=BRAND; addNotNullConstraint columnName=IF_AFFLIATE_PROGRAM, tableName=BRAND','',NULL,'4.11.0',NULL,NULL,'1957942452'),('4','yuvgenlife-jmix-app','com/yuveganjmix/liquibase/changelog/2023/04/19-192907-60a7737d.xml','2023-04-20 02:32:23',49,'EXECUTED','8:d84772a19a8dbcea433d71759a729f2f','addColumn tableName=COMPANY; addNotNullConstraint columnName=IF_WOMAN_OWNED, tableName=COMPANY','',NULL,'4.11.0',NULL,NULL,'1957942452'),('5','yuvgenlife-jmix-app','com/yuveganjmix/liquibase/changelog/2023/04/19-192907-60a7737d.xml','2023-04-20 02:32:23',50,'EXECUTED','8:5cac00fea0e15cae9fb2f115e0c3da37','createIndex indexName=IDX_COMPANY_BOUGHT_BY_COMPANY, tableName=COMPANY; addForeignKeyConstraint baseTableName=COMPANY, constraintName=FK_COMPANY_ON_BOUGHT_BY_COMPANY, referencedTableName=COMPANY','',NULL,'4.11.0',NULL,NULL,'1957942452'),('1','yuvgenlife-jmix-app','com/yuveganjmix/liquibase/changelog/2023/04/19-195437-60a7737d.xml','2023-04-20 02:54:51',51,'EXECUTED','8:887510f708e0c52968b95fbe80af4c33','addColumn tableName=BRAND','',NULL,'4.11.0',NULL,NULL,'1959290866'),('1','yuvgenlife-jmix-app','com/yuveganjmix/liquibase/changelog/2023/04/20-080919-60a7737d.xml','2023-04-20 15:10:17',52,'EXECUTED','8:4cee927f08f68617aef6861594d937ec','createTable tableName=PRODUCT_FEATURE','',NULL,'4.11.0',NULL,NULL,'2003417099'),('2','yuvgenlife-jmix-app','com/yuveganjmix/liquibase/changelog/2023/04/20-080919-60a7737d.xml','2023-04-20 15:10:17',53,'EXECUTED','8:d45fa9302573c2bec7815d1439c65667','addColumn tableName=BRAND','',NULL,'4.11.0',NULL,NULL,'2003417099'),('3','yuvgenlife-jmix-app','com/yuveganjmix/liquibase/changelog/2023/04/20-080919-60a7737d.xml','2023-04-20 15:10:17',54,'EXECUTED','8:652bdd374dadc856fd55392845fc3c45','addColumn tableName=PRODUCT','',NULL,'4.11.0',NULL,NULL,'2003417099'),('4','yuvgenlife-jmix-app','com/yuveganjmix/liquibase/changelog/2023/04/20-080919-60a7737d.xml','2023-04-20 15:10:17',55,'EXECUTED','8:374100ae4a1147dfee374c6f931694a2','addColumn tableName=COMPANY','',NULL,'4.11.0',NULL,NULL,'2003417099'),('1','yuvgenlife-jmix-app','com/yuveganjmix/liquibase/changelog/2023/04/20-084112-60a7737d.xml','2023-04-20 15:41:34',56,'EXECUTED','8:208872ad6b946ce9fd8936eb289b863c','createTable tableName=BRAND_PRODUCT_FEATURE','',NULL,'4.11.0',NULL,NULL,'2005293883'),('2','yuvgenlife-jmix-app','com/yuveganjmix/liquibase/changelog/2023/04/20-084112-60a7737d.xml','2023-04-20 15:41:34',57,'EXECUTED','8:4700bfc557177920cd3a01ff670d09b9','createIndex indexName=IDX_BRAND_PRODUCT_FEATURE_BRAND, tableName=BRAND_PRODUCT_FEATURE; addForeignKeyConstraint baseTableName=BRAND_PRODUCT_FEATURE, constraintName=FK_BRAND_PRODUCT_FEATURE_ON_BRAND, referencedTableName=BRAND','',NULL,'4.11.0',NULL,NULL,'2005293883'),('3','yuvgenlife-jmix-app','com/yuveganjmix/liquibase/changelog/2023/04/20-084112-60a7737d.xml','2023-04-20 15:41:34',58,'EXECUTED','8:dd75a717aca1d26aad6dda8f9965b7a1','createIndex indexName=IDX_BRAND_PRODUCT_FEATURE_PRODUCT_FEATURE, tableName=BRAND_PRODUCT_FEATURE; addForeignKeyConstraint baseTableName=BRAND_PRODUCT_FEATURE, constraintName=FK_BRAND_PRODUCT_FEATURE_ON_PRODUCT_FEATURE, referencedTableName=PRODUCT_...','',NULL,'4.11.0',NULL,NULL,'2005293883'),('1','yuvgenlife-jmix-app','com/yuveganjmix/liquibase/changelog/2023/04/20-221533-60a7737d.xml','2023-04-21 05:16:26',59,'EXECUTED','8:081637674bcdca9b498e7707bfa9c976','createTable tableName=PRODUCT_HAS_PRODUCT_FEATURE','',NULL,'4.11.0',NULL,NULL,'2054185953'),('2','yuvgenlife-jmix-app','com/yuveganjmix/liquibase/changelog/2023/04/20-221533-60a7737d.xml','2023-04-21 05:16:26',60,'EXECUTED','8:291f83a2c6105cf347bedc78e3de4dde','createTable tableName=STORE','',NULL,'4.11.0',NULL,NULL,'2054185953'),('3','yuvgenlife-jmix-app','com/yuveganjmix/liquibase/changelog/2023/04/20-221533-60a7737d.xml','2023-04-21 05:16:26',61,'EXECUTED','8:eb4e81c117eeaf101b26b11fb6e1308b','createTable tableName=STORE_CARRY_BRAND','',NULL,'4.11.0',NULL,NULL,'2054185953'),('4','yuvgenlife-jmix-app','com/yuveganjmix/liquibase/changelog/2023/04/20-221533-60a7737d.xml','2023-04-21 05:16:26',62,'EXECUTED','8:cf21761b93ca18c37689702f0c5ea947','createIndex indexName=IDX_PRODUCT_HAS_PRODUCT_FEATURE_PRODUCT, tableName=PRODUCT_HAS_PRODUCT_FEATURE; addForeignKeyConstraint baseTableName=PRODUCT_HAS_PRODUCT_FEATURE, constraintName=FK_PRODUCT_HAS_PRODUCT_FEATURE_ON_PRODUCT, referencedTableName=...','',NULL,'4.11.0',NULL,NULL,'2054185953'),('5','yuvgenlife-jmix-app','com/yuveganjmix/liquibase/changelog/2023/04/20-221533-60a7737d.xml','2023-04-21 05:16:26',63,'EXECUTED','8:4d460c44837adcc2bab57d745e3c319e','createIndex indexName=IDX_PRODUCT_HAS_PRODUCT_FEATURE_PRODUCT_FEATURE, tableName=PRODUCT_HAS_PRODUCT_FEATURE; addForeignKeyConstraint baseTableName=PRODUCT_HAS_PRODUCT_FEATURE, constraintName=FK_PRODUCT_HAS_PRODUCT_FEATURE_ON_PRODUCT_FEATURE, refe...','',NULL,'4.11.0',NULL,NULL,'2054185953'),('6','yuvgenlife-jmix-app','com/yuveganjmix/liquibase/changelog/2023/04/20-221533-60a7737d.xml','2023-04-21 05:16:26',64,'EXECUTED','8:043a59e48972f61e246c5038843b0493','createIndex indexName=IDX_STORE_CARRY_BRAND_BRAND, tableName=STORE_CARRY_BRAND; addForeignKeyConstraint baseTableName=STORE_CARRY_BRAND, constraintName=FK_STORE_CARRY_BRAND_ON_BRAND, referencedTableName=BRAND','',NULL,'4.11.0',NULL,NULL,'2054185953'),('7','yuvgenlife-jmix-app','com/yuveganjmix/liquibase/changelog/2023/04/20-221533-60a7737d.xml','2023-04-21 05:16:26',65,'EXECUTED','8:1dac13e13a2d33cc847790d8468c9bd8','createIndex indexName=IDX_STORE_CARRY_BRAND_STORE, tableName=STORE_CARRY_BRAND; addForeignKeyConstraint baseTableName=STORE_CARRY_BRAND, constraintName=FK_STORE_CARRY_BRAND_ON_STORE, referencedTableName=STORE','',NULL,'4.11.0',NULL,NULL,'2054185953'),('8','yuvgenlife-jmix-app','com/yuveganjmix/liquibase/changelog/2023/04/20-221533-60a7737d.xml','2023-04-21 05:16:26',66,'EXECUTED','8:bc2b673101a2608a28453f08264f70e5','createIndex indexName=IDX_STORE_LOCATION_CITY, tableName=STORE; addForeignKeyConstraint baseTableName=STORE, constraintName=FK_STORE_ON_LOCATION_CITY, referencedTableName=cities','',NULL,'4.11.0',NULL,NULL,'2054185953'),('9','yuvgenlife-jmix-app','com/yuveganjmix/liquibase/changelog/2023/04/20-221533-60a7737d.xml','2023-04-21 05:16:27',67,'EXECUTED','8:658ae648774b25b4ab1003bd1d56ab01','createIndex indexName=IDX_STORE_LOCATION_COUNTRY, tableName=STORE; addForeignKeyConstraint baseTableName=STORE, constraintName=FK_STORE_ON_LOCATION_COUNTRY, referencedTableName=countries','',NULL,'4.11.0',NULL,NULL,'2054185953'),('10','yuvgenlife-jmix-app','com/yuveganjmix/liquibase/changelog/2023/04/20-221533-60a7737d.xml','2023-04-21 05:16:27',68,'EXECUTED','8:0736e6df2736a7dc4ba1b2ac55751fad','createIndex indexName=IDX_STORE_LOCATION_STATE, tableName=STORE; addForeignKeyConstraint baseTableName=STORE, constraintName=FK_STORE_ON_LOCATION_STATE, referencedTableName=states','',NULL,'4.11.0',NULL,NULL,'2054185953'),('1','yuvgenlife-jmix-app','com/yuveganjmix/liquibase/changelog/2023/04/20-222957-60a7737d.xml','2023-04-21 05:30:17',69,'EXECUTED','8:b4cda380549fd55e437095feeb13037d','addColumn tableName=STORE; addNotNullConstraint columnName=STORE_STATUS, tableName=STORE','',NULL,'4.11.0',NULL,NULL,'2055016707'),('1','yuvgenlife-jmix-app','com/yuveganjmix/liquibase/changelog/2023/04/21-095742-60a7737d.xml','2023-04-21 16:57:54',70,'EXECUTED','8:3f1b838c355e114e2fbb0004efa25b40','addColumn tableName=COMPANY','',NULL,'4.11.0',NULL,NULL,'2096274538'),('1','yuvgenlife-jmix-app','com/yuveganjmix/liquibase/changelog/2023/04/21-103723-60a7737d.xml','2023-04-21 17:37:31',71,'EXECUTED','8:394a64e97ea93097f2559d05315dbfaa','addColumn tableName=COMPANY','',NULL,'4.11.0',NULL,NULL,'2098650840'),('1','yuvgenlife-jmix-app','com/yuveganjmix/liquibase/changelog/2023/04/21-111545-60a7737d.xml','2023-04-21 18:16:03',72,'EXECUTED','8:a4b237a28738539add937f648f99cfdf','addColumn tableName=BRAND','',NULL,'4.11.0',NULL,NULL,'2100962721'),('2','yuvgenlife-jmix-app','com/yuveganjmix/liquibase/changelog/2023/04/21-111545-60a7737d.xml','2023-04-21 18:16:03',73,'EXECUTED','8:c487155e0154f2efbea0895c19fb8440','addColumn tableName=PRODUCT','',NULL,'4.11.0',NULL,NULL,'2100962721'),('7','yuvgenlife-jmix-app','com/yuveganjmix/liquibase/changelog/2023/04/21-111545-60a7737d.xml','2023-04-21 18:16:03',74,'EXECUTED','8:1c89269b3acd07b0d2419e86c54cc9a4','modifyDataType columnName=CONTACT_HISTORY, tableName=COMPANY','',NULL,'4.11.0',NULL,NULL,'2100962721'),('1','yuvgenlife-jmix-app','com/yuveganjmix/liquibase/changelog/2023/04/21-124457-60a7737d.xml','2023-04-21 19:45:09',75,'EXECUTED','8:c5cea86e6e3a591a79c18c6f44a418ae','addColumn tableName=PRODUCT','',NULL,'4.11.0',NULL,NULL,'2106309068'),('1','yuvgenlife-jmix-app','com/yuveganjmix/liquibase/changelog/2023/04/21-143400-60a7737d.xml','2023-04-21 21:34:46',76,'EXECUTED','8:bbd27f3d6f23fc54f1cffa7aa70dd5dd','addColumn tableName=STORE','',NULL,'4.11.0',NULL,NULL,'2112886392'),('2','yuvgenlife-jmix-app','com/yuveganjmix/liquibase/changelog/2023/04/21-143400-60a7737d.xml','2023-04-21 21:34:46',77,'EXECUTED','8:3e708143a89bcc08c359db85496cd1d7','addColumn tableName=STORE; addNotNullConstraint columnName=STORE_FORMAT, tableName=STORE','',NULL,'4.11.0',NULL,NULL,'2112886392'),('1','yuvgenlife-jmix-app','com/yuveganjmix/liquibase/changelog/2023/04/21-172929-60a7737d.xml','2023-04-22 00:29:53',78,'EXECUTED','8:584bab0e07eb8ea8285a69357f20b910','addColumn tableName=STORE','',NULL,'4.11.0',NULL,NULL,'2123393437'),('2','yuvgenlife-jmix-app','com/yuveganjmix/liquibase/changelog/2023/04/21-172929-60a7737d.xml','2023-04-22 00:29:53',79,'EXECUTED','8:7af79064a1510beea02b50107c5a5363','createIndex indexName=IDX_STORE_BOUGHT_BY_COMPANY, tableName=STORE; addForeignKeyConstraint baseTableName=STORE, constraintName=FK_STORE_ON_BOUGHT_BY_COMPANY, referencedTableName=STORE','',NULL,'4.11.0',NULL,NULL,'2123393437'),('1','yuvgenlife-jmix-app','com/yuveganjmix/liquibase/changelog/2023/04/21-173111-60a7737d.xml','2023-04-22 00:31:26',80,'EXECUTED','8:451aaca5d9ffc394b0b9c61fb9ac2fb5','addColumn tableName=STORE','',NULL,'4.11.0',NULL,NULL,'2123486328'),('1','yuvgenlife-jmix-app','com/yuveganjmix/liquibase/changelog/2023/04/21-202016-60a7737d.xml','2023-04-22 03:20:25',81,'EXECUTED','8:4642a2bee5f02d39bff4ed565f5eab29','addColumn tableName=STORE','',NULL,'4.11.0',NULL,NULL,'2133625108'),('5','yuvgenlife-jmix-app','com/yuveganjmix/liquibase/changelog/2023/04/21-202816-60a7737d.xml','2023-04-22 03:28:26',82,'EXECUTED','8:eb8fd7a1988cf9f463690082a8cb2c9b','addNotNullConstraint columnName=STORE_TYPE, tableName=STORE','',NULL,'4.11.0',NULL,NULL,'2134105969'),('1','yuvgenlife-jmix-app','com/yuveganjmix/liquibase/changelog/2023/04/22-111905-60a7737d.xml','2023-04-22 18:19:21',83,'EXECUTED','8:33d0e0e35cb63791ac8ed89aa72ed13e','addColumn tableName=COMPANY; addNotNullConstraint columnName=SALE_TO_REGIONS, tableName=COMPANY','',NULL,'4.11.0',NULL,NULL,'2187561330'),('2','yuvgenlife-jmix-app','com/yuveganjmix/liquibase/changelog/2023/04/22-111905-60a7737d.xml','2023-04-22 18:19:22',84,'EXECUTED','8:31c749db4fba20fd1f8415a34cfc83db','addColumn tableName=STORE; addNotNullConstraint columnName=SALE_TO_REGIONS, tableName=STORE','',NULL,'4.11.0',NULL,NULL,'2187561330'),('1','yuvgenlife-jmix-app','com/yuveganjmix/liquibase/changelog/2023/04/22-120934-60a7737d.xml','2023-04-22 19:10:26',85,'EXECUTED','8:bf808fa359fd812e1b394077e997e602','addColumn tableName=COMPANY','',NULL,'4.11.0',NULL,NULL,'2190626536'),('2','yuvgenlife-jmix-app','com/yuveganjmix/liquibase/changelog/2023/04/22-120934-60a7737d.xml','2023-04-22 19:10:27',86,'EXECUTED','8:f0a26fa4f70843c4abdaec060c63b8c8','addColumn tableName=STORE','',NULL,'4.11.0',NULL,NULL,'2190626536'),('5','yuvgenlife-jmix-app','com/yuveganjmix/liquibase/changelog/2023/04/22-153624-60a7737d.xml','2023-04-22 22:36:36',87,'EXECUTED','8:b4c15f18bd006d9bc7285a44ebd728b8','addNotNullConstraint columnName=COMPANY_URL, tableName=COMPANY','',NULL,'4.11.0',NULL,NULL,'2202995732'),('1','yuvgenlife-jmix-app','com/yuveganjmix/liquibase/changelog/2023/04/22-201254-60a7737d.xml','2023-04-23 03:13:04',88,'EXECUTED','8:024ca41e1ec22065bdee3539136957d0','addColumn tableName=BRAND','',NULL,'4.11.0',NULL,NULL,'2219584455'),('1','yuvgenlife-jmix-app','com/yuveganjmix/liquibase/changelog/2023/04/23-153620-60a7737d.xml','2023-04-23 22:36:40',89,'EXECUTED','8:c4918804f21ef3145330d64c49e8ff79','createTable tableName=ORG','',NULL,'4.11.0',NULL,NULL,'2289399604'),('2','yuvgenlife-jmix-app','com/yuveganjmix/liquibase/changelog/2023/04/23-153620-60a7737d.xml','2023-04-23 22:36:40',90,'EXECUTED','8:a41a5202777acb73c0ab0c36f6c6671d','createIndex indexName=IDX_ORG_LOCATION_CITY, tableName=ORG; addForeignKeyConstraint baseTableName=ORG, constraintName=FK_ORG_ON_LOCATION_CITY, referencedTableName=cities','',NULL,'4.11.0',NULL,NULL,'2289399604'),('3','yuvgenlife-jmix-app','com/yuveganjmix/liquibase/changelog/2023/04/23-153620-60a7737d.xml','2023-04-23 22:36:40',91,'EXECUTED','8:36abcb81a1137e63c4e685a27b51adee','createIndex indexName=IDX_ORG_LOCATION_COUNTRY, tableName=ORG; addForeignKeyConstraint baseTableName=ORG, constraintName=FK_ORG_ON_LOCATION_COUNTRY, referencedTableName=countries','',NULL,'4.11.0',NULL,NULL,'2289399604'),('4','yuvgenlife-jmix-app','com/yuveganjmix/liquibase/changelog/2023/04/23-153620-60a7737d.xml','2023-04-23 22:36:40',92,'EXECUTED','8:f2c4de60df4ea1d534cf7b3526d8b5fc','createIndex indexName=IDX_ORG_LOCATION_STATE, tableName=ORG; addForeignKeyConstraint baseTableName=ORG, constraintName=FK_ORG_ON_LOCATION_STATE, referencedTableName=states','',NULL,'4.11.0',NULL,NULL,'2289399604'),('1','yuvgenlife-jmix-app','com/yuveganjmix/liquibase/changelog/2023/04/24-074353-60a7737d.xml','2023-04-24 14:44:44',93,'EXECUTED','8:c865cf428410461454decb13bf3f60ea','addColumn tableName=PRODUCT_FEATURE; addNotNullConstraint columnName=FEATURE_TYPE, tableName=PRODUCT_FEATURE','',NULL,'4.11.0',NULL,NULL,'2347484210'),('1','yuvgenlife-jmix-app','com/yuveganjmix/liquibase/changelog/2023/04/24-081509-60a7737d.xml','2023-04-24 15:15:20',94,'EXECUTED','8:27e62e1678b9b777e865c5f452de802b','createIndex indexName=IDX_BRAND_PRODUCT_FEATURE_UNQ, tableName=BRAND_PRODUCT_FEATURE','',NULL,'4.11.0',NULL,NULL,'2349320329'),('1','yuvgenlife-jmix-app','com/yuveganjmix/liquibase/changelog/2023/04/24-092407-60a7737d.xml','2023-04-24 16:24:57',95,'EXECUTED','8:3f204e54d05378a4c3e7fe0397d3e379','addColumn tableName=PRODUCT_HAS_PRODUCT_FEATURE; addNotNullConstraint columnName=SORT_ORDER, tableName=PRODUCT_HAS_PRODUCT_FEATURE','',NULL,'4.11.0',NULL,NULL,'2353497305');
/*!40000 ALTER TABLE `DATABASECHANGELOG` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `DATABASECHANGELOGLOCK`
--

DROP TABLE IF EXISTS `DATABASECHANGELOGLOCK`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `DATABASECHANGELOGLOCK` (
  `ID` int(11) NOT NULL,
  `LOCKED` bit(1) NOT NULL,
  `LOCKGRANTED` datetime DEFAULT NULL,
  `LOCKEDBY` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  PRIMARY KEY (`ID`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `DATABASECHANGELOGLOCK`
--

LOCK TABLES `DATABASECHANGELOGLOCK` WRITE;
/*!40000 ALTER TABLE `DATABASECHANGELOGLOCK` DISABLE KEYS */;
INSERT INTO `DATABASECHANGELOGLOCK` VALUES (1,_binary '\0',NULL,NULL);
/*!40000 ALTER TABLE `DATABASECHANGELOGLOCK` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `ORG`
--

DROP TABLE IF EXISTS `ORG`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `ORG` (
  `ID` int(11) NOT NULL AUTO_INCREMENT,
  `NAME` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `ORG_URL` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `SORT_ORDER` smallint(6) DEFAULT NULL,
  `DESC` varchar(355) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `NOTES` varchar(455) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `LOCATION_COUNTRY_ID` int(11) NOT NULL,
  `LOCATION_STATE_ID` int(11) DEFAULT NULL,
  `LOCATION_CITY_ID` int(11) DEFAULT NULL,
  `IF_VEGAN_ORG` bit(1) NOT NULL,
  `ORG_TYPE` int(11) NOT NULL,
  `START_YEAR` varchar(4) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `GENERAL_CONTACT_EMAIL` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `CONTACT_PERSON_NAME` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `CONTACT_PERSON_POSITION` int(11) DEFAULT NULL,
  `CONTACT_PERSON_LINKED_IN` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `ORG_STATUS` int(11) DEFAULT NULL,
  `VERSION` int(11) NOT NULL,
  `CREATED_BY` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `CREATED_DATE` datetime DEFAULT NULL,
  `LAST_MODIFIED_BY` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `LAST_MODIFIED_DATE` datetime DEFAULT NULL,
  PRIMARY KEY (`ID`),
  KEY `IDX_ORG_LOCATION_CITY` (`LOCATION_CITY_ID`),
  KEY `IDX_ORG_LOCATION_COUNTRY` (`LOCATION_COUNTRY_ID`),
  KEY `IDX_ORG_LOCATION_STATE` (`LOCATION_STATE_ID`),
  CONSTRAINT `FK_ORG_ON_LOCATION_CITY` FOREIGN KEY (`LOCATION_CITY_ID`) REFERENCES `cities` (`id`),
  CONSTRAINT `FK_ORG_ON_LOCATION_COUNTRY` FOREIGN KEY (`LOCATION_COUNTRY_ID`) REFERENCES `countries` (`id`),
  CONSTRAINT `FK_ORG_ON_LOCATION_STATE` FOREIGN KEY (`LOCATION_STATE_ID`) REFERENCES `states` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `ORG`
--

LOCK TABLES `ORG` WRITE;
/*!40000 ALTER TABLE `ORG` DISABLE KEYS */;
/*!40000 ALTER TABLE `ORG` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `PRODUCT`
--

DROP TABLE IF EXISTS `PRODUCT`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `PRODUCT` (
  `ID` bigint(20) NOT NULL AUTO_INCREMENT,
  `PRODUCT_NAME` varchar(355) COLLATE utf8mb4_unicode_ci NOT NULL,
  `BELONGED_BRAND_ID` bigint(20) DEFAULT NULL,
  `BELONGED_PRODUCT_TYPE_ID` int(11) DEFAULT NULL,
  `VERSION` int(11) NOT NULL,
  `CREATED_BY` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `CREATED_DATE` datetime DEFAULT NULL,
  `LAST_MODIFIED_BY` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `LAST_MODIFIED_DATE` datetime DEFAULT NULL,
  `DELETED_BY` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `DELETED_DATE` datetime DEFAULT NULL,
  `SORT_ORDER` smallint(6) DEFAULT NULL,
  `AMAZON_URL` varchar(455) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `DIRECT_SELL_URL` varchar(655) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `OPEN_FOOD_FACTS_URL` varchar(355) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `AMAZON_AUS_URL` varchar(355) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `AMAZON_CA_URL` varchar(355) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `AMAZON_UK_URL` varchar(355) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  PRIMARY KEY (`ID`),
  KEY `IDX_PRODUCT_BELONGED_BRAND` (`BELONGED_BRAND_ID`),
  KEY `IDX_PRODUCT_BELONGED_PRODUCT_TYPE` (`BELONGED_PRODUCT_TYPE_ID`),
  CONSTRAINT `FK_PRODUCT_ON_BELONGED_BRAND` FOREIGN KEY (`BELONGED_BRAND_ID`) REFERENCES `BRAND` (`ID`),
  CONSTRAINT `FK_PRODUCT_ON_BELONGED_PRODUCT_TYPE` FOREIGN KEY (`BELONGED_PRODUCT_TYPE_ID`) REFERENCES `PRODUCT_TYPE` (`ID`)
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `PRODUCT`
--

LOCK TABLES `PRODUCT` WRITE;
/*!40000 ALTER TABLE `PRODUCT` DISABLE KEYS */;
INSERT INTO `PRODUCT` VALUES (1,'Beyond Burger Plant-Based Patties',1,102,3,'admin','2023-04-24 23:10:15','admin','2023-04-25 00:21:10',NULL,NULL,100,'https://www.amazon.com/Beyond-Meat-Burger-PARENT-Frozen/dp/B074K5MDLW',NULL,'https://us.openfoodfacts.org/product/0852629004583/beyond-burger-plant-based-patties-beyond-meat',NULL,NULL,NULL),(2,'Beyond Beef Plant-Based Ground',1,104,2,'admin','2023-04-25 00:18:36','admin','2023-04-25 00:19:36',NULL,NULL,100,'https://www.amazon.com/Beyond-Meat-Beef-16-Ounce/dp/B07R6TRHQ2',NULL,'https://us.openfoodfacts.org/product/0850004207093/beyond-beef-beyond-meat',NULL,NULL,NULL),(3,'Beyond Sausage Plant-Based Links, Brat Original',1,103,2,'admin','2023-04-25 00:32:37','admin','2023-04-25 02:16:16',NULL,NULL,100,'https://www.amazon.com/Beyond-Meat-Sausage-Original-PARENT/dp/B07B6HV451',NULL,'https://world.openfoodfacts.org/product/1240000005264/beyond-sausage-beyond-meat',NULL,NULL,NULL);
/*!40000 ALTER TABLE `PRODUCT` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `PRODUCT_CATEGORY`
--

DROP TABLE IF EXISTS `PRODUCT_CATEGORY`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `PRODUCT_CATEGORY` (
  `ID` int(11) NOT NULL,
  `SORT_ORDER` smallint(6) DEFAULT NULL,
  `PRODUCT_CATEGORY_NAME` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `BELONGED_SUBJECT_ID` int(11) DEFAULT NULL,
  `VERSION` int(11) NOT NULL,
  `CREATED_BY` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `CREATED_DATE` datetime DEFAULT NULL,
  `LAST_MODIFIED_BY` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `LAST_MODIFIED_DATE` datetime DEFAULT NULL,
  `DELETED_BY` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `DELETED_DATE` datetime DEFAULT NULL,
  PRIMARY KEY (`ID`),
  UNIQUE KEY `IDX_PRODUCT_CATEGORY_UNQ` (`PRODUCT_CATEGORY_NAME`),
  KEY `IDX_PRODUCT_CATEGORY_BELONGED_SUBJECT` (`BELONGED_SUBJECT_ID`),
  CONSTRAINT `FK_PRODUCT_CATEGORY_ON_BELONGED_SUBJECT` FOREIGN KEY (`BELONGED_SUBJECT_ID`) REFERENCES `TOP_LEVEL_SUBJECT` (`ID`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `PRODUCT_CATEGORY`
--

LOCK TABLES `PRODUCT_CATEGORY` WRITE;
/*!40000 ALTER TABLE `PRODUCT_CATEGORY` DISABLE KEYS */;
INSERT INTO `PRODUCT_CATEGORY` VALUES (1,10,'Meat alternatives',1,1,'admin','2023-04-14 17:41:23',NULL,'2023-04-14 17:41:23',NULL,NULL),(101,20,'Dairy alternatives',1,1,'admin','2023-04-14 17:57:43',NULL,'2023-04-14 17:57:43',NULL,NULL),(102,30,'Egg alternatives',1,1,'admin','2023-04-14 17:58:30',NULL,'2023-04-14 17:58:30',NULL,NULL),(104,40,'Beans and legumes',1,1,'admin','2023-04-14 22:16:06',NULL,'2023-04-14 22:16:06',NULL,NULL),(105,50,'Nuts and seeds',1,1,'admin','2023-04-14 22:16:33',NULL,'2023-04-14 22:16:33',NULL,NULL),(106,60,'Soy and wheat protein products',1,2,'admin','2023-04-14 22:17:54','admin','2023-04-16 04:58:32',NULL,NULL),(107,70,'Supplements and vitamins',1,1,'admin','2023-04-14 22:18:25',NULL,'2023-04-14 22:18:25',NULL,NULL),(108,100,'Grains and cereals',1,3,'admin','2023-04-14 22:19:48','admin','2023-04-15 16:18:57',NULL,NULL),(109,110,'Pasta and noodles',1,2,'admin','2023-04-14 22:21:37','admin','2023-04-15 16:18:49',NULL,NULL),(110,120,'Wraps and breads',1,2,'admin','2023-04-14 22:22:20','admin','2023-04-15 16:18:40',NULL,NULL),(111,150,'Spreads, dips, and dressings',1,2,'admin','2023-04-14 22:23:09','admin','2023-04-15 16:01:54',NULL,NULL),(112,180,'Seasonings and spices',1,2,'admin','2023-04-14 22:23:59','admin','2023-04-15 16:01:45',NULL,NULL),(113,400,'Herbs and teas',1,2,'admin','2023-04-14 22:25:00','admin','2023-04-15 16:00:58',NULL,NULL),(114,500,'Fresh Fruits and Veggies',1,2,'admin','2023-04-14 22:26:12','admin','2023-04-15 15:59:48',NULL,NULL),(115,550,'Frozen Fruits and veggies',1,2,'admin','2023-04-14 22:26:50','admin','2023-04-15 16:00:01',NULL,NULL),(118,560,'Dried fruits and veggies',1,2,'admin','2023-04-14 22:32:07','admin','2023-04-15 16:00:13',NULL,NULL),(119,570,'Canned fruits and veggies',1,2,'admin','2023-04-14 22:32:37','admin','2023-04-15 16:00:23',NULL,NULL),(120,200,'Snacks',1,3,'admin','2023-04-14 22:37:10','admin','2023-04-15 16:01:34',NULL,NULL),(121,130,'Pizza and fries',1,3,'admin','2023-04-14 22:38:18','admin','2023-04-15 16:02:21',NULL,NULL),(122,140,'Soups and stews',1,2,'admin','2023-04-14 22:39:53','admin','2023-04-15 16:02:05',NULL,NULL),(202,250,'Desserts',1,2,'admin','2023-04-15 04:08:36','admin','2023-04-15 16:01:25',NULL,NULL),(203,300,'Sweets and chocolates',1,3,'admin','2023-04-15 04:09:58','admin','2023-04-15 16:01:13',NULL,NULL),(301,75,'Sport nutrition',1,1,'admin','2023-04-15 16:03:37',NULL,'2023-04-15 16:03:37',NULL,NULL),(302,350,'Drinks',1,1,'admin','2023-04-15 16:06:30',NULL,'2023-04-15 16:06:30',NULL,NULL),(303,80,'Baking Materials',1,1,'admin','2023-04-15 16:18:21',NULL,'2023-04-15 16:18:21',NULL,NULL),(304,90,'Sweetener and Sugar',1,1,'admin','2023-04-15 16:20:58',NULL,'2023-04-15 16:20:58',NULL,NULL),(305,105,'Ready meals',1,1,'admin','2023-04-15 16:22:50',NULL,'2023-04-15 16:22:50',NULL,NULL),(306,600,'Kitchen products',2,2,'admin','2023-04-15 20:17:21','admin','2023-04-15 20:18:13',NULL,NULL),(307,620,'Home decor',2,1,'admin','2023-04-15 20:18:51',NULL,'2023-04-15 20:18:51',NULL,NULL),(308,640,'Cleaning products',2,1,'admin','2023-04-15 20:19:51',NULL,'2023-04-15 20:19:51',NULL,NULL),(309,660,'Skincare',2,1,'admin','2023-04-15 20:20:57',NULL,'2023-04-15 20:20:57',NULL,NULL),(310,680,'Haircare',2,1,'admin','2023-04-15 20:21:28',NULL,'2023-04-15 20:21:28',NULL,NULL),(311,700,'Oral care',2,1,'admin','2023-04-15 20:21:51',NULL,'2023-04-15 20:21:51',NULL,NULL),(312,720,'Body care',2,1,'admin','2023-04-15 20:22:13',NULL,'2023-04-15 20:22:13',NULL,NULL),(313,740,'Makeup',2,1,'admin','2023-04-15 20:22:45',NULL,'2023-04-15 20:22:45',NULL,NULL),(314,760,'Fragrances',2,1,'admin','2023-04-15 20:23:11',NULL,'2023-04-15 20:23:11',NULL,NULL),(315,780,'Pet care',2,1,'admin','2023-04-15 20:23:37',NULL,'2023-04-15 20:23:37',NULL,NULL),(316,800,'Clothing',2,1,'admin','2023-04-15 20:24:05',NULL,'2023-04-15 20:24:05',NULL,NULL),(317,820,'Accessories',2,1,'admin','2023-04-15 20:30:04',NULL,'2023-04-15 20:30:04',NULL,NULL),(318,840,'Shoes',2,1,'admin','2023-04-15 20:30:33',NULL,'2023-04-15 20:30:33',NULL,NULL),(601,74,'Vegan nutrition',1,1,'admin','2023-04-16 23:08:13',NULL,'2023-04-16 23:08:13',NULL,NULL);
/*!40000 ALTER TABLE `PRODUCT_CATEGORY` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `PRODUCT_FEATURE`
--

DROP TABLE IF EXISTS `PRODUCT_FEATURE`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `PRODUCT_FEATURE` (
  `ID` int(11) NOT NULL AUTO_INCREMENT,
  `FEATURE_NAME` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `SORT_ORDER` smallint(6) DEFAULT NULL,
  `FEATURE_TYPE` int(11) NOT NULL,
  PRIMARY KEY (`ID`)
) ENGINE=InnoDB AUTO_INCREMENT=19 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `PRODUCT_FEATURE`
--

LOCK TABLES `PRODUCT_FEATURE` WRITE;
/*!40000 ALTER TABLE `PRODUCT_FEATURE` DISABLE KEYS */;
INSERT INTO `PRODUCT_FEATURE` VALUES (1,'Certified Vegan',10,10),(2,'Organic',44,10),(3,'Certified Organic',45,10),(4,'Gluten-Free',49,100),(5,'Certified Gluten-Free',50,100),(6,'Non-GMO',51,100),(7,'Non-GMO Verified',52,100),(8,'Kosher',180,10),(9,'Certified Kosher',190,100),(10,'Vegan',5,10),(11,'HALAL',200,100),(12,'BPA-Free',300,10),(13,'Pungent-Free',15,100),(14,'Certified Pungent-Free',16,100),(15,'Plant Based',17,100),(16,'Certified Plant Based',18,100),(17,'No Added Sugar',60,100),(18,'No Soy',70,100);
/*!40000 ALTER TABLE `PRODUCT_FEATURE` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `PRODUCT_HAS_PRODUCT_FEATURE`
--

DROP TABLE IF EXISTS `PRODUCT_HAS_PRODUCT_FEATURE`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `PRODUCT_HAS_PRODUCT_FEATURE` (
  `ID` int(11) NOT NULL AUTO_INCREMENT,
  `PRODUCT_ID` bigint(20) NOT NULL,
  `PRODUCT_FEATURE_ID` int(11) NOT NULL,
  `VERSION` int(11) NOT NULL,
  `CREATED_BY` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `CREATED_DATE` datetime DEFAULT NULL,
  `LAST_MODIFIED_BY` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `LAST_MODIFIED_DATE` datetime DEFAULT NULL,
  `SORT_ORDER` int(11) NOT NULL,
  PRIMARY KEY (`ID`),
  KEY `IDX_PRODUCT_HAS_PRODUCT_FEATURE_PRODUCT` (`PRODUCT_ID`),
  KEY `IDX_PRODUCT_HAS_PRODUCT_FEATURE_PRODUCT_FEATURE` (`PRODUCT_FEATURE_ID`),
  CONSTRAINT `FK_PRODUCT_HAS_PRODUCT_FEATURE_ON_PRODUCT` FOREIGN KEY (`PRODUCT_ID`) REFERENCES `PRODUCT` (`ID`),
  CONSTRAINT `FK_PRODUCT_HAS_PRODUCT_FEATURE_ON_PRODUCT_FEATURE` FOREIGN KEY (`PRODUCT_FEATURE_ID`) REFERENCES `PRODUCT_FEATURE` (`ID`)
) ENGINE=InnoDB AUTO_INCREMENT=15 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `PRODUCT_HAS_PRODUCT_FEATURE`
--

LOCK TABLES `PRODUCT_HAS_PRODUCT_FEATURE` WRITE;
/*!40000 ALTER TABLE `PRODUCT_HAS_PRODUCT_FEATURE` DISABLE KEYS */;
INSERT INTO `PRODUCT_HAS_PRODUCT_FEATURE` VALUES (1,1,7,1,'admin','2023-04-24 23:10:15',NULL,'2023-04-24 23:10:15',100),(2,1,10,1,'admin','2023-04-24 23:10:15',NULL,'2023-04-24 23:10:15',100),(3,1,8,1,'admin','2023-04-24 23:10:15',NULL,'2023-04-24 23:10:15',100),(4,2,18,1,'admin','2023-04-25 00:18:36',NULL,'2023-04-25 00:18:36',100),(5,2,4,1,'admin','2023-04-25 00:18:36',NULL,'2023-04-25 00:18:36',100),(6,2,8,1,'admin','2023-04-25 00:18:36',NULL,'2023-04-25 00:18:36',200),(7,2,10,1,'admin','2023-04-25 00:18:36',NULL,'2023-04-25 00:18:36',100),(8,2,7,1,'admin','2023-04-25 00:19:36',NULL,'2023-04-25 00:19:36',100),(9,1,18,1,'admin','2023-04-25 00:21:10',NULL,'2023-04-25 00:21:10',100),(10,1,4,1,'admin','2023-04-25 00:21:10',NULL,'2023-04-25 00:21:10',100),(11,3,8,1,'admin','2023-04-25 00:32:37',NULL,'2023-04-25 00:32:37',100),(12,3,10,1,'admin','2023-04-25 00:32:37',NULL,'2023-04-25 00:32:37',100),(13,3,18,1,'admin','2023-04-25 00:32:37',NULL,'2023-04-25 00:32:37',100),(14,3,4,1,'admin','2023-04-25 00:32:37',NULL,'2023-04-25 00:32:37',100);
/*!40000 ALTER TABLE `PRODUCT_HAS_PRODUCT_FEATURE` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `PRODUCT_TYPE`
--

DROP TABLE IF EXISTS `PRODUCT_TYPE`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `PRODUCT_TYPE` (
  `ID` int(11) NOT NULL,
  `PRODUCT_TYPE_NAME` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `BELONGED_PRODUCT_CATEGORY` int(11) DEFAULT NULL,
  `VERSION` int(11) NOT NULL,
  `CREATED_BY` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `CREATED_DATE` datetime DEFAULT NULL,
  `LAST_MODIFIED_BY` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `LAST_MODIFIED_DATE` datetime DEFAULT NULL,
  `SORT_ORDER` smallint(6) DEFAULT NULL,
  PRIMARY KEY (`ID`),
  KEY `IDX_PRODUCT_TYPE_BELONGED_PRODUCT_CATEGORY` (`BELONGED_PRODUCT_CATEGORY`),
  CONSTRAINT `FK_PRODUCT_TYPE_ON_BELONGED_PRODUCT_CATEGORY` FOREIGN KEY (`BELONGED_PRODUCT_CATEGORY`) REFERENCES `PRODUCT_CATEGORY` (`ID`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `PRODUCT_TYPE`
--

LOCK TABLES `PRODUCT_TYPE` WRITE;
/*!40000 ALTER TABLE `PRODUCT_TYPE` DISABLE KEYS */;
INSERT INTO `PRODUCT_TYPE` VALUES (102,'Vegan burger patties',1,5,'admin','2023-04-16 03:31:34','admin','2023-04-16 03:45:08',10),(103,'Vegan sausages',1,4,'admin','2023-04-16 03:33:35','admin','2023-04-16 03:45:14',20),(104,'Vegan ground meat',1,5,'admin','2023-04-16 03:34:20','admin','2023-04-16 03:45:20',30),(107,'Vegan chicken',1,2,'admin','2023-04-16 03:39:36','admin','2023-04-16 03:45:26',40),(108,'Vegan fish',1,2,'admin','2023-04-16 03:39:57','admin','2023-04-16 03:45:32',50),(109,'Vegan bacon',1,2,'admin','2023-04-16 03:40:21','admin','2023-04-16 03:45:38',60),(110,'Vegan pork',1,2,'admin','2023-04-16 03:40:57','admin','2023-04-16 03:45:44',70),(113,'Soy milk',101,1,'admin','2023-04-16 03:46:06',NULL,'2023-04-16 03:46:06',100),(114,'Almond milk',101,1,'admin','2023-04-16 03:46:39',NULL,'2023-04-16 03:46:39',120),(115,'Oat milk',101,1,'admin','2023-04-16 03:47:16',NULL,'2023-04-16 03:47:16',130),(116,'Shredded vegan cheese',101,2,'admin','2023-04-16 03:48:17','admin','2023-04-16 03:49:11',200),(117,'Sliced vegan cheese',101,2,'admin','2023-04-16 03:48:40','admin','2023-04-16 03:49:19',210),(118,'Block vegan cheese',101,2,'admin','2023-04-16 03:49:57','admin','2023-04-16 03:50:09',220),(119,'Vegan butter',101,1,'admin','2023-04-16 03:53:40',NULL,'2023-04-16 03:53:40',250),(120,'Vegan cream',101,1,'admin','2023-04-16 03:55:05',NULL,'2023-04-16 03:55:05',280),(121,'Vegan yogurt',101,1,'admin','2023-04-16 03:55:42',NULL,'2023-04-16 03:55:42',300),(122,'Liquid vegan egg',102,1,'admin','2023-04-16 04:49:14',NULL,'2023-04-16 04:49:14',350),(123,'Power scramble',102,3,'admin','2023-04-16 04:55:14','admin','2023-04-16 04:55:59',360),(124,'Vegan egg patties',102,1,'admin','2023-04-16 04:56:37',NULL,'2023-04-16 04:56:37',380),(201,'Soy beans',104,1,'admin','2023-04-16 16:10:26',NULL,'2023-04-16 16:10:26',400),(202,'Black beans',104,2,'admin','2023-04-16 16:10:49','admin','2023-04-16 16:11:49',420),(203,'Pinto beans',104,3,'admin','2023-04-16 16:13:09','admin','2023-04-16 16:17:34',500),(204,'Chickpeas',104,1,'admin','2023-04-16 16:13:49',NULL,'2023-04-16 16:13:49',460),(205,'Kidney Beans',104,1,'admin','2023-04-16 16:15:02',NULL,'2023-04-16 16:15:02',460),(206,'Navy beans',104,2,'admin','2023-04-16 16:16:12','admin','2023-04-16 16:17:07',480),(207,'Green beans',104,1,'admin','2023-04-16 16:18:27',NULL,'2023-04-16 16:18:27',520),(208,'Peas',104,2,'admin','2023-04-16 16:20:35','admin','2023-04-16 16:21:09',540),(209,'Lentils',104,1,'admin','2023-04-16 16:20:50',NULL,'2023-04-16 16:20:50',560),(210,'Peanuts',104,1,'admin','2023-04-16 16:22:00',NULL,'2023-04-16 16:22:00',580),(211,'Almonds',105,1,'admin','2023-04-16 16:23:45',NULL,'2023-04-16 16:23:45',600),(212,'Pistachios',105,1,'admin','2023-04-16 16:24:32',NULL,'2023-04-16 16:24:32',620),(213,'Cashews',105,1,'admin','2023-04-16 16:25:09',NULL,'2023-04-16 16:25:09',630),(214,'Walnuts',105,1,'admin','2023-04-16 16:25:32',NULL,'2023-04-16 16:25:32',640),(215,'Pecans',104,1,'admin','2023-04-16 16:26:14',NULL,'2023-04-16 16:26:14',650),(216,'Hazelnuts',105,1,'admin','2023-04-16 16:26:41',NULL,'2023-04-16 16:26:41',660),(217,'Pine nuts',105,1,'admin','2023-04-16 16:27:16',NULL,'2023-04-16 16:27:16',670),(218,'Macadamia nuts',105,2,'admin','2023-04-16 16:31:19','admin','2023-04-16 16:31:39',680),(219,'Brazil nuts',105,1,'admin','2023-04-16 20:36:49',NULL,'2023-04-16 20:36:49',690),(220,'Chestnuts',105,1,'admin','2023-04-16 20:37:16',NULL,'2023-04-16 20:37:16',700),(221,'Coconut',105,1,'admin','2023-04-16 21:04:29',NULL,'2023-04-16 21:04:29',710),(222,'Hazelnuts',105,1,'admin','2023-04-16 21:05:27',NULL,'2023-04-16 21:05:27',720),(223,'Sunflower seeds',105,1,'admin','2023-04-16 21:07:30',NULL,'2023-04-16 21:07:30',800),(224,'Pumpkin seeds',105,1,'admin','2023-04-16 21:07:56',NULL,'2023-04-16 21:07:56',810),(225,'Sesame seeds',105,1,'admin','2023-04-16 21:08:21',NULL,'2023-04-16 21:08:21',820),(226,'Flax seeds',105,1,'admin','2023-04-16 21:09:18',NULL,'2023-04-16 21:09:18',830),(227,'Chia seeds',105,1,'admin','2023-04-16 21:09:46',NULL,'2023-04-16 21:09:46',840),(228,'Lotus seeds',105,1,'admin','2023-04-16 21:11:03',NULL,'2023-04-16 21:11:03',850),(229,'Tofu',106,1,'admin','2023-04-16 21:14:35',NULL,'2023-04-16 21:14:35',900),(230,'Tempeh',106,1,'admin','2023-04-16 21:15:01',NULL,'2023-04-16 21:15:01',910),(231,'Wheat gluten',106,1,'admin','2023-04-16 21:17:54',NULL,'2023-04-16 21:17:54',920),(232,'Seitan',106,1,'admin','2023-04-16 21:22:28',NULL,'2023-04-16 21:22:28',930),(233,'Vegan protein powder',601,2,'admin','2023-04-16 21:25:10','admin','2023-04-16 23:10:23',3000),(234,'Vegan multivitamins',107,2,'admin','2023-04-16 21:25:48','admin','2023-04-16 21:27:19',1050),(235,'Vegan Omega-3',107,1,'admin','2023-04-16 21:26:13',NULL,'2023-04-16 21:26:13',1020),(236,'Vegan DHA',107,1,'admin','2023-04-16 21:26:43',NULL,'2023-04-16 21:26:43',1030),(237,'Vegan EPA',107,1,'admin','2023-04-16 21:26:58',NULL,'2023-04-16 21:26:58',1040),(238,'Vegan B12',107,1,'admin','2023-04-16 21:28:15',NULL,'2023-04-16 21:28:15',1060),(239,'Vegan iron supplements',107,2,'admin','2023-04-16 21:28:56','admin','2023-04-16 23:09:25',2000),(240,'Vegan calcium supplements',107,2,'admin','2023-04-16 21:29:22','admin','2023-04-16 23:09:34',2010),(241,'Vegan D3',107,2,'admin','2023-04-16 22:55:19','admin','2023-04-16 22:55:57',1045),(242,'Vegan vitamin C',107,1,'admin','2023-04-16 22:57:10',NULL,'2023-04-16 22:57:10',1065),(243,'Vegan K2',107,1,'admin','2023-04-16 23:09:56',NULL,'2023-04-16 23:09:56',1070),(244,'Vegan protein bar',601,1,'admin','2023-04-16 23:11:16',NULL,'2023-04-16 23:11:16',3010);
/*!40000 ALTER TABLE `PRODUCT_TYPE` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `SEC_ROW_LEVEL_ROLE`
--

DROP TABLE IF EXISTS `SEC_ROW_LEVEL_ROLE`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `SEC_ROW_LEVEL_ROLE` (
  `ID` char(36) COLLATE utf8mb4_unicode_ci NOT NULL,
  `VERSION` int(11) NOT NULL DEFAULT '1',
  `CREATE_TS` datetime DEFAULT NULL,
  `CREATED_BY` varchar(50) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `UPDATE_TS` datetime DEFAULT NULL,
  `UPDATED_BY` varchar(50) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `DELETE_TS` datetime DEFAULT NULL,
  `DELETED_BY` varchar(50) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `NAME` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `CODE` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `CHILD_ROLES` longtext COLLATE utf8mb4_unicode_ci,
  `SYS_TENANT_ID` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `DELETE_TS_NN` datetime NOT NULL DEFAULT '1000-01-01 00:00:00',
  `DESCRIPTION` text COLLATE utf8mb4_unicode_ci,
  PRIMARY KEY (`ID`),
  KEY `IDX_ROW_LEVEL_ROLE_UN_C` (`CODE`,`DELETE_TS_NN`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `SEC_ROW_LEVEL_ROLE`
--

LOCK TABLES `SEC_ROW_LEVEL_ROLE` WRITE;
/*!40000 ALTER TABLE `SEC_ROW_LEVEL_ROLE` DISABLE KEYS */;
/*!40000 ALTER TABLE `SEC_ROW_LEVEL_ROLE` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `STORE`
--

DROP TABLE IF EXISTS `STORE`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `STORE` (
  `ID` int(11) NOT NULL AUTO_INCREMENT,
  `STORE_NAME` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `STORE_DESC` varchar(455) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `IF_VEGAN_STORE` bit(1) NOT NULL,
  `STORE_URL` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `LOCATION_COUNTRY_ID` int(11) NOT NULL,
  `LOCATION_STATE_ID` int(11) NOT NULL,
  `LOCATION_CITY` int(11) NOT NULL,
  `VERSION` int(11) NOT NULL,
  `CREATED_BY` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `CREATED_DATE` datetime DEFAULT NULL,
  `LAST_MODIFIED_BY` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `LAST_MODIFIED_DATE` datetime DEFAULT NULL,
  `STORE_STATUS` int(11) NOT NULL,
  `CONTACT_PERSON_EMAIL` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `CONTACT_PERSON_LINKED_IN` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `CONTACT_PERSON_NAME` varchar(60) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `CONTACT_PERSON_POSITION` int(11) DEFAULT NULL,
  `CONTACT_PERSON_TWITTER` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `FOUND_YEAR` varchar(4) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `GENERAL_CONTACT_EMAIL` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `STORE_TYPE` int(11) NOT NULL,
  `STORE_FORMAT` int(11) NOT NULL,
  `BOUGHT_BY_COMPANY_ID` int(11) DEFAULT NULL,
  `BOUGHT_YEAR` varchar(4) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `PUBLIC_STOCK_INFO` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `AFFILIATE_PROGRAM_INFO` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `SALE_TO_REGIONS` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `NOTES` varchar(455) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  PRIMARY KEY (`ID`),
  KEY `IDX_STORE_LOCATION_CITY` (`LOCATION_CITY`),
  KEY `IDX_STORE_LOCATION_COUNTRY` (`LOCATION_COUNTRY_ID`),
  KEY `IDX_STORE_LOCATION_STATE` (`LOCATION_STATE_ID`),
  KEY `IDX_STORE_BOUGHT_BY_COMPANY` (`BOUGHT_BY_COMPANY_ID`),
  CONSTRAINT `FK_STORE_ON_BOUGHT_BY_COMPANY` FOREIGN KEY (`BOUGHT_BY_COMPANY_ID`) REFERENCES `STORE` (`ID`),
  CONSTRAINT `FK_STORE_ON_LOCATION_CITY` FOREIGN KEY (`LOCATION_CITY`) REFERENCES `cities` (`id`),
  CONSTRAINT `FK_STORE_ON_LOCATION_COUNTRY` FOREIGN KEY (`LOCATION_COUNTRY_ID`) REFERENCES `countries` (`id`),
  CONSTRAINT `FK_STORE_ON_LOCATION_STATE` FOREIGN KEY (`LOCATION_STATE_ID`) REFERENCES `states` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=21 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `STORE`
--

LOCK TABLES `STORE` WRITE;
/*!40000 ALTER TABLE `STORE` DISABLE KEYS */;
INSERT INTO `STORE` VALUES (1,'Alternative Stores Ltd','Voted  as Best Vegan Store in the Vegan Awards UK 2017 & 2019',_binary '','https://alternativestores.com/',232,2336,50763,3,'admin','2023-04-21 22:03:28','admin','2023-04-22 19:28:20',10,NULL,NULL,'Dan John',15,NULL,'2016','cservices@alternativestores.com',20,30,NULL,NULL,NULL,NULL,'International',NULL),(2,'The Vegan Grocery Store',NULL,_binary '','https://www.vegangrocerystore.com.au/',14,3909,5353,3,'admin','2023-04-21 22:18:14','admin','2023-04-22 19:26:45',10,NULL,'https://au.linkedin.com/in/jessica-bailey-b35726186','Jessica Bailey',10,NULL,'2001','online@vegangrocerystore.com.au',20,30,NULL,NULL,NULL,NULL,'Austrilia',NULL),(3,'Compass Foods',NULL,_binary '','https://www.compassfoods.ca/',39,866,17111,3,'admin','2023-04-21 23:33:45','admin','2023-04-22 19:24:12',10,NULL,NULL,'Sydney Schell and Sheldon Burt',15,NULL,'2018','info@compassfoods.ca',15,10,NULL,NULL,NULL,NULL,'International',NULL),(4,'GTFO, It\'s Vegan',NULL,_binary '','https://gtfoitsvegan.com/',233,1416,124857,3,'admin','2023-04-21 23:51:38','admin','2023-04-22 19:22:53',10,NULL,'https://www.linkedin.com/in/marc-pierce-a88106','Marc Pierce',15,NULL,'2020','support@gtfoitsvegan.com',15,10,NULL,NULL,NULL,'https://www.shareasale.com/shareasale.cfm?merchantID=129006','US and Canada',NULL),(5,'Vegan Essentials','Awarded best online vegan store by VegNews from 2005-2018',_binary '','https://veganessentials.com/',233,1441,128649,4,'admin','2023-04-22 00:11:07','admin','2023-04-22 19:19:20',10,NULL,NULL,'Ryan Wilson and Mary Ernster',15,NULL,'1997','info@veganessentials.com',15,10,6,'2022',NULL,NULL,'International','Orders being sent outside of the USA are shipped at the customer\'s risk due to varying factors regarding each country’s unique regulations and restrictions.'),(6,'PlantX Life Inc.',NULL,_binary '','https://plantx.com/',39,875,17193,5,'admin','2023-04-22 00:16:03','admin','2023-04-22 19:13:02',10,NULL,'https://ca.linkedin.com/in/sean-dollinger','Sean Dollinger',10,NULL,'2019',NULL,20,10,NULL,NULL,'CSE:VEGA.CN, OTCQB:PLTXF, Frankfurt:WNT1','https://plantx.com/pages/affiliate-influencers','US and Canada','use plantx.com and plantx.ca for different sales'),(7,'Veji Holdings Ltd',NULL,_binary '','http://shopvejii.com/',39,875,16536,3,'admin','2023-04-22 01:42:15','admin','2023-04-22 01:47:29',30,NULL,'https://www.linkedin.com/in/kory-zelickson/','Kory Zelickson',15,NULL,'2019',NULL,10,10,NULL,NULL,'CSE:VEJI',NULL,'\'\'',NULL),(8,'The Vegan Warehouse',NULL,_binary '','https://www.theveganwarehouse.com/',233,1417,122987,3,'admin','2023-04-22 02:24:48','admin','2023-04-22 18:58:50',10,NULL,NULL,'Carl & Ewelina Augustin',15,NULL,'2017','info@theveganwarehouse.com',30,10,NULL,NULL,NULL,NULL,'US and Canada',NULL),(9,'Vegan Black Market',NULL,_binary '','https://veganblackmarket.com/',233,1434,111367,2,'admin','2023-04-22 02:35:34','admin','2023-04-22 18:57:36',10,NULL,NULL,NULL,NULL,NULL,NULL,NULL,20,10,NULL,NULL,NULL,NULL,'International',NULL),(10,'Mighty Plants',NULL,_binary '','https://mightyplants.com/',232,2336,49278,4,'admin','2023-04-22 02:41:08','admin','2023-04-22 18:59:08',10,NULL,NULL,'Becky & Gabe Osborne',15,NULL,NULL,NULL,15,10,NULL,NULL,NULL,NULL,'UK',NULL),(11,'Rabbit Food Grocery',NULL,_binary '','https://www.rabbitfoodgrocery.com/',233,1407,111668,3,'admin','2023-04-22 03:02:20','admin','2023-04-22 18:59:19',10,NULL,NULL,'Jessica Morris and Gabriel Figueroa',15,NULL,'2008',NULL,15,30,NULL,NULL,NULL,NULL,'US',NULL),(12,'The Vegan Kind Market',NULL,_binary '','https://vegankind.com/',232,2335,49650,4,'admin','2023-04-22 03:10:00','admin','2023-04-22 18:59:32',10,NULL,NULL,'Karris and Scott McCulloch',15,NULL,'2013','hello@vegankind.com',20,10,NULL,NULL,NULL,'https://vegankind.com/friends','UK',NULL),(13,'VeganMall',NULL,_binary '','https://veganmall.in/',101,4026,57933,2,'admin','2023-04-22 03:18:13','admin','2023-04-22 18:51:16',10,NULL,NULL,'Muralidharan Kuppuswamy',10,NULL,'2020',NULL,20,10,NULL,NULL,NULL,NULL,'India',NULL),(14,'Vegan Perfection',NULL,_binary '','https://www.veganperfection.com.au/',14,3903,4556,2,'admin','2023-04-22 03:27:54','admin','2023-04-22 18:49:35',10,NULL,NULL,'Jeremy and Rebecca',15,NULL,'2005',NULL,15,10,NULL,NULL,NULL,NULL,'Australia',NULL),(15,'Vegan Supply',NULL,_binary '','https://vegansupply.ca/',39,875,17145,2,'admin','2023-04-22 03:41:17','admin','2023-04-22 18:45:49',10,NULL,'https://www.linkedin.com/in/jason-antony-1917b21/','Jason Antony',10,NULL,'2015',NULL,20,30,NULL,NULL,NULL,NULL,'International',NULL),(16,'Veganz',NULL,_binary '','https://veganz.com/',82,3010,24053,2,'admin','2023-04-22 03:55:27','admin','2023-04-22 18:45:37',10,NULL,'https://de.linkedin.com/in/jan-bredack-b2517116b','Jan Bredack',10,NULL,'2011',NULL,20,30,NULL,NULL,NULL,NULL,'Part of Europe',NULL),(17,'iHerb',NULL,_binary '\0','https://www.iherb.com/',233,1416,119004,2,'admin','2023-04-22 18:35:54','admin','2023-04-22 18:39:25',10,NULL,NULL,'Ray Faraee',10,NULL,'1996',NULL,80,10,NULL,NULL,NULL,NULL,'International',NULL),(18,'Healthy Planet Canada',NULL,_binary '\0','https://www.healthyplanetcanada.com/',39,866,17121,1,'admin','2023-04-22 19:36:42',NULL,'2023-04-22 19:36:42',10,NULL,NULL,'Asif Dadabhoy',10,NULL,'1995','support@healthyplanetcanada.com',80,30,NULL,NULL,NULL,NULL,'International',NULL),(19,'Well.ca',NULL,_binary '\0','https://well.ca/',39,866,16478,1,'admin','2023-04-22 19:46:18',NULL,'2023-04-22 19:46:18',10,NULL,NULL,'Ali Asaria',10,NULL,'2008','contactus@well.ca',80,30,NULL,NULL,NULL,'https://well.ca/affiliates','US and Canada',NULL),(20,'Ethical Superstore',NULL,_binary '\0','https://www.ethicalsuperstore.com/',232,2336,49633,2,'admin','2023-04-22 22:35:44','admin','2023-04-22 23:39:43',10,NULL,NULL,'Vic Morgan and Andy Redfern',15,NULL,'2004',NULL,40,10,NULL,NULL,NULL,'https://www.ethicalsuperstore.com/affiliate-programme/','UK',NULL);
/*!40000 ALTER TABLE `STORE` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `STORE_CARRY_BRAND`
--

DROP TABLE IF EXISTS `STORE_CARRY_BRAND`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `STORE_CARRY_BRAND` (
  `ID` bigint(20) NOT NULL AUTO_INCREMENT,
  `STORE_ID` int(11) NOT NULL,
  `BRAND_ID` bigint(20) NOT NULL,
  `VERSION` int(11) NOT NULL,
  `CREATED_BY` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `CREATED_DATE` datetime DEFAULT NULL,
  `LAST_MODIFIED_BY` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `LAST_MODIFIED_DATE` datetime DEFAULT NULL,
  PRIMARY KEY (`ID`),
  KEY `IDX_STORE_CARRY_BRAND_BRAND` (`BRAND_ID`),
  KEY `IDX_STORE_CARRY_BRAND_STORE` (`STORE_ID`),
  CONSTRAINT `FK_STORE_CARRY_BRAND_ON_BRAND` FOREIGN KEY (`BRAND_ID`) REFERENCES `BRAND` (`ID`),
  CONSTRAINT `FK_STORE_CARRY_BRAND_ON_STORE` FOREIGN KEY (`STORE_ID`) REFERENCES `STORE` (`ID`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `STORE_CARRY_BRAND`
--

LOCK TABLES `STORE_CARRY_BRAND` WRITE;
/*!40000 ALTER TABLE `STORE_CARRY_BRAND` DISABLE KEYS */;
/*!40000 ALTER TABLE `STORE_CARRY_BRAND` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `SYS_SEQUENCE`
--

DROP TABLE IF EXISTS `SYS_SEQUENCE`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `SYS_SEQUENCE` (
  `NAME` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `INCREMENT` int(11) DEFAULT '1',
  `CURR_VALUE` bigint(20) DEFAULT '0',
  PRIMARY KEY (`NAME`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `SYS_SEQUENCE`
--

LOCK TABLES `SYS_SEQUENCE` WRITE;
/*!40000 ALTER TABLE `SYS_SEQUENCE` DISABLE KEYS */;
INSERT INTO `SYS_SEQUENCE` VALUES ('seq_id_BrandProductFeature',100,400),('seq_id_ProductType',100,100);
/*!40000 ALTER TABLE `SYS_SEQUENCE` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `TOP_LEVEL_SUBJECT`
--

DROP TABLE IF EXISTS `TOP_LEVEL_SUBJECT`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `TOP_LEVEL_SUBJECT` (
  `ID` int(11) NOT NULL,
  `SUBJECT_NAME` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `VERSION` int(11) NOT NULL,
  PRIMARY KEY (`ID`),
  UNIQUE KEY `IDX_TOP_LEVEL_SUBJECT_UNQ` (`SUBJECT_NAME`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `TOP_LEVEL_SUBJECT`
--

LOCK TABLES `TOP_LEVEL_SUBJECT` WRITE;
/*!40000 ALTER TABLE `TOP_LEVEL_SUBJECT` DISABLE KEYS */;
INSERT INTO `TOP_LEVEL_SUBJECT` VALUES (1,'Vegan Diet Products',3),(2,'Vegan Lifestyle Products',2);
/*!40000 ALTER TABLE `TOP_LEVEL_SUBJECT` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2023-04-24 19:58:29
