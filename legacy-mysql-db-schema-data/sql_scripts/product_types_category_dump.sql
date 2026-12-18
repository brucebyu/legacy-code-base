-- MySQL dump 10.13  Distrib 8.0.29, for Linux (x86_64)
--
-- Host: localhost    Database: yuvegandb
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

-- Dump completed on 2023-04-19 10:09:53
