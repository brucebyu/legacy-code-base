-- MySQL Workbench Forward Engineering

SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0;
SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0;
SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='ONLY_FULL_GROUP_BY,STRICT_TRANS_TABLES,NO_ZERO_IN_DATE,NO_ZERO_DATE,ERROR_FOR_DIVISION_BY_ZERO,NO_ENGINE_SUBSTITUTION';

-- -----------------------------------------------------
-- Schema yuvegandb
-- -----------------------------------------------------

-- -----------------------------------------------------
-- Schema yuvegandb
-- -----------------------------------------------------
CREATE SCHEMA IF NOT EXISTS `yuvegandb` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci ;
USE `yuvegandb` ;

-- -----------------------------------------------------
-- Table `yuvegandb`.`continent_type`
-- -----------------------------------------------------
DROP TABLE IF EXISTS `yuvegandb`.`continent_type` ;

CREATE TABLE IF NOT EXISTS `yuvegandb`.`continent_type` (
  `id` INT(11) NOT NULL,
  `name` VARCHAR(45) NOT NULL,
  `order` VARCHAR(5) NULL DEFAULT NULL,
  PRIMARY KEY (`id`))
ENGINE = InnoDB
DEFAULT CHARACTER SET = utf8mb4
COLLATE = utf8mb4_unicode_ci;


-- -----------------------------------------------------
-- Table `yuvegandb`.`country_type`
-- -----------------------------------------------------
DROP TABLE IF EXISTS `yuvegandb`.`country_type` ;

CREATE TABLE IF NOT EXISTS `yuvegandb`.`country_type` (
  `id` INT(11) NOT NULL,
  `name` VARCHAR(145) NOT NULL,
  `continent_id` INT(11) NOT NULL,
  `country_code` VARCHAR(2) NULL DEFAULT NULL,
  `order` VARCHAR(5) NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  INDEX `fk_country_continent1_idx` (`continent_id` ASC),
  CONSTRAINT `fk_country_continent1`
    FOREIGN KEY (`continent_id`)
    REFERENCES `yuvegandb`.`continent_type` (`id`)
    ON DELETE NO ACTION
    ON UPDATE NO ACTION)
ENGINE = InnoDB
DEFAULT CHARACTER SET = utf8mb4
COLLATE = utf8mb4_unicode_ci;


-- -----------------------------------------------------
-- Table `yuvegandb`.`state_type`
-- -----------------------------------------------------
DROP TABLE IF EXISTS `yuvegandb`.`state_type` ;

CREATE TABLE IF NOT EXISTS `yuvegandb`.`state_type` (
  `id` INT(11) NOT NULL,
  `name` VARCHAR(45) NOT NULL,
  `country_id` INT(11) NOT NULL,
  `state_code` VARCHAR(45) NULL DEFAULT NULL,
  `order` VARCHAR(5) NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  INDEX `fk_state_country1_idx` (`country_id` ASC),
  CONSTRAINT `fk_state_country1`
    FOREIGN KEY (`country_id`)
    REFERENCES `yuvegandb`.`country_type` (`id`)
    ON DELETE NO ACTION
    ON UPDATE NO ACTION)
ENGINE = InnoDB
DEFAULT CHARACTER SET = utf8mb4
COLLATE = utf8mb4_unicode_ci;


-- -----------------------------------------------------
-- Table `yuvegandb`.`city_village_type`
-- -----------------------------------------------------
DROP TABLE IF EXISTS `yuvegandb`.`city_village_type` ;

CREATE TABLE IF NOT EXISTS `yuvegandb`.`city_village_type` (
  `id` INT(11) NOT NULL,
  `name` VARCHAR(45) NOT NULL,
  `comments` VARCHAR(45) NULL DEFAULT NULL,
  `state_id` INT(11) NOT NULL,
  PRIMARY KEY (`id`),
  INDEX `fk_city_state1_idx` (`state_id` ASC),
  CONSTRAINT `fk_city_state1`
    FOREIGN KEY (`state_id`)
    REFERENCES `yuvegandb`.`state_type` (`id`)
    ON DELETE NO ACTION
    ON UPDATE NO ACTION)
ENGINE = InnoDB
DEFAULT CHARACTER SET = utf8mb4
COLLATE = utf8mb4_unicode_ci
COMMENT = 'city or area';


-- -----------------------------------------------------
-- Table `yuvegandb`.`vegan_type`
-- -----------------------------------------------------
DROP TABLE IF EXISTS `yuvegandb`.`vegan_type` ;

CREATE TABLE IF NOT EXISTS `yuvegandb`.`vegan_type` (
  `id` INT(11) NOT NULL,
  `name` VARCHAR(145) NULL DEFAULT NULL COMMENT 'certified vegan, vegan, mostly vegan, plant based',
  PRIMARY KEY (`id`))
ENGINE = InnoDB
DEFAULT CHARACTER SET = utf8mb4
COLLATE = utf8mb4_unicode_ci
COMMENT = 'mostly vegan, vegan, non-vegan, plant-based?';


-- -----------------------------------------------------
-- Table `yuvegandb`.`people`
-- -----------------------------------------------------
DROP TABLE IF EXISTS `yuvegandb`.`people` ;

CREATE TABLE IF NOT EXISTS `yuvegandb`.`people` (
  `id` INT NOT NULL,
  `first_name` VARCHAR(45) NULL,
  `last_name` VARCHAR(45) NULL,
  `live_in_city_village_type_id` INT(11) NOT NULL,
  `intro` VARCHAR(945) NULL,
  `small_image_url` VARCHAR(645) NULL,
  `email` VARCHAR(245) NULL,
  PRIMARY KEY (`id`),
  INDEX `fk_people_city_village_type1_idx` (`live_in_city_village_type_id` ASC),
  CONSTRAINT `fk_people_city_village_type1`
    FOREIGN KEY (`live_in_city_village_type_id`)
    REFERENCES `yuvegandb`.`city_village_type` (`id`)
    ON DELETE NO ACTION
    ON UPDATE NO ACTION)
ENGINE = InnoDB;


-- -----------------------------------------------------
-- Table `yuvegandb`.`company_status_type`
-- -----------------------------------------------------
DROP TABLE IF EXISTS `yuvegandb`.`company_status_type` ;

CREATE TABLE IF NOT EXISTS `yuvegandb`.`company_status_type` (
  `id` INT NOT NULL,
  `name` VARCHAR(45) NULL,
  PRIMARY KEY (`id`))
ENGINE = InnoDB;


-- -----------------------------------------------------
-- Table `yuvegandb`.`company`
-- -----------------------------------------------------
DROP TABLE IF EXISTS `yuvegandb`.`company` ;

CREATE TABLE IF NOT EXISTS `yuvegandb`.`company` (
  `id` INT(11) NOT NULL,
  `country_id` INT(11) NOT NULL,
  `name` VARCHAR(45) NULL DEFAULT NULL,
  `url` VARCHAR(45) NULL DEFAULT NULL,
  `head_office_city_id` INT(11) NOT NULL,
  `vegan_type_id` INT(11) NOT NULL,
  `founded_date` DATETIME NULL DEFAULT NULL,
  `founded_by_people_id` INT(11) NOT NULL,
  `bought_by_company_id` INT(11) NOT NULL,
  `bought_date` DATETIME NULL DEFAULT NULL,
  `has_public_traded_stock` TINYINT NULL DEFAULT '0',
  `has_affiliate_program` TINYINT NULL DEFAULT NULL,
  `has_coupon_program` TINYINT NULL DEFAULT NULL,
  `has_ambassador_program` TINYINT NULL DEFAULT NULL,
  `is_woman_owned` TINYINT NULL DEFAULT NULL,
  `parent_company_id` INT(11) NOT NULL,
  `company_status_type_id` INT NOT NULL,
  `desc` VARCHAR(945) NULL,
  `email` VARCHAR(245) NULL,
  `contact_person` VARCHAR(245) NULL,
  INDEX `fk_company_country1_idx` (`country_id` ASC),
  INDEX `fk_company_city_village1_idx` (`head_office_city_id` ASC),
  INDEX `fk_company_vegan_type1_idx` (`vegan_type_id` ASC),
  INDEX `fk_company_founded_by1_idx` (`founded_by_people_id` ASC),
  PRIMARY KEY (`id`),
  INDEX `fk_company_company1_idx` (`parent_company_id` ASC),
  INDEX `fk_company_company_status_type1_idx` (`company_status_type_id` ASC),
  INDEX `fk_company_company2_idx` (`bought_by_company_id` ASC),
  CONSTRAINT `fk_company_city_village1`
    FOREIGN KEY (`head_office_city_id`)
    REFERENCES `yuvegandb`.`city_village_type` (`id`)
    ON DELETE NO ACTION
    ON UPDATE NO ACTION,
  CONSTRAINT `fk_company_country1`
    FOREIGN KEY (`country_id`)
    REFERENCES `yuvegandb`.`country_type` (`id`)
    ON DELETE NO ACTION
    ON UPDATE NO ACTION,
  CONSTRAINT `fk_company_vegan_type1`
    FOREIGN KEY (`vegan_type_id`)
    REFERENCES `yuvegandb`.`vegan_type` (`id`)
    ON DELETE NO ACTION
    ON UPDATE NO ACTION,
  CONSTRAINT `fk_company_founded_by1`
    FOREIGN KEY (`founded_by_people_id`)
    REFERENCES `yuvegandb`.`people` (`id`)
    ON DELETE NO ACTION
    ON UPDATE NO ACTION,
  CONSTRAINT `fk_company_company1`
    FOREIGN KEY (`parent_company_id`)
    REFERENCES `yuvegandb`.`company` (`id`)
    ON DELETE NO ACTION
    ON UPDATE NO ACTION,
  CONSTRAINT `fk_company_company_status_type1`
    FOREIGN KEY (`company_status_type_id`)
    REFERENCES `yuvegandb`.`company_status_type` (`id`)
    ON DELETE NO ACTION
    ON UPDATE NO ACTION,
  CONSTRAINT `fk_company_company2`
    FOREIGN KEY (`bought_by_company_id`)
    REFERENCES `yuvegandb`.`company` (`id`)
    ON DELETE NO ACTION
    ON UPDATE NO ACTION)
ENGINE = InnoDB
DEFAULT CHARACTER SET = utf8mb4
COLLATE = utf8mb4_unicode_ci
COMMENT = 'producer or creater as manufactor, others as whole saler, shop, super store.';


-- -----------------------------------------------------
-- Table `yuvegandb`.`brand_type`
-- -----------------------------------------------------
DROP TABLE IF EXISTS `yuvegandb`.`brand_type` ;

CREATE TABLE IF NOT EXISTS `yuvegandb`.`brand_type` (
  `id` INT NOT NULL,
  `name` VARCHAR(145) NULL,
  PRIMARY KEY (`id`))
ENGINE = InnoDB
COMMENT = 'diet: food(vegan meat, vegan seafood, energy bar...) and drink(fruit juice, fruit smoothie, energy drink), life_style(vegan blog, vegan fashion...';


-- -----------------------------------------------------
-- Table `yuvegandb`.`brand`
-- -----------------------------------------------------
DROP TABLE IF EXISTS `yuvegandb`.`brand` ;

CREATE TABLE IF NOT EXISTS `yuvegandb`.`brand` (
  `id` INT(11) NOT NULL,
  `name` VARCHAR(45) NOT NULL,
  `company_id` INT(11) NOT NULL,
  `url` VARCHAR(345) NOT NULL,
  `desc` VARCHAR(545) NULL DEFAULT NULL,
  `start_date` DATE NULL DEFAULT NULL,
  `brand_type_id` INT NOT NULL,
  `web_direct_sell_url` VARCHAR(445) NULL,
  `amazon_direct_sell_url` VARCHAR(745) NULL,
  `feature_desc` VARCHAR(845) NULL,
  PRIMARY KEY (`id`),
  INDEX `fk_brand_company_idx` (`company_id` ASC),
  INDEX `fk_brand_brand_type1_idx` (`brand_type_id` ASC),
  CONSTRAINT `fk_brand_company`
    FOREIGN KEY (`company_id`)
    REFERENCES `yuvegandb`.`company` (`id`)
    ON DELETE NO ACTION
    ON UPDATE NO ACTION,
  CONSTRAINT `fk_brand_brand_type1`
    FOREIGN KEY (`brand_type_id`)
    REFERENCES `yuvegandb`.`brand_type` (`id`)
    ON DELETE NO ACTION
    ON UPDATE NO ACTION)
ENGINE = InnoDB
DEFAULT CHARACTER SET = utf8mb4
COLLATE = utf8mb4_unicode_ci;


-- -----------------------------------------------------
-- Table `yuvegandb`.`brand_made_in_country`
-- -----------------------------------------------------
DROP TABLE IF EXISTS `yuvegandb`.`brand_made_in_country` ;

CREATE TABLE IF NOT EXISTS `yuvegandb`.`brand_made_in_country` (
  `brand_id` INT(11) NOT NULL,
  `made_in_country_id` INT(11) NOT NULL,
  `source_in_country` INT(11) NULL DEFAULT NULL,
  `packaged_in_country` INT(11) NULL DEFAULT NULL,
  `assembled_in_country` INT(11) NULL DEFAULT NULL,
  PRIMARY KEY (`brand_id`, `made_in_country_id`),
  INDEX `fk_brand_has_country_country1_idx` (`made_in_country_id` ASC),
  INDEX `fk_brand_has_country_brand1_idx` (`brand_id` ASC),
  CONSTRAINT `fk_brand_has_country_brand1`
    FOREIGN KEY (`brand_id`)
    REFERENCES `yuvegandb`.`brand` (`id`)
    ON DELETE NO ACTION
    ON UPDATE NO ACTION,
  CONSTRAINT `fk_brand_has_country_country1`
    FOREIGN KEY (`made_in_country_id`)
    REFERENCES `yuvegandb`.`country_type` (`id`)
    ON DELETE NO ACTION
    ON UPDATE NO ACTION)
ENGINE = InnoDB
DEFAULT CHARACTER SET = utf8mb4
COLLATE = utf8mb4_unicode_ci;


-- -----------------------------------------------------
-- Table `yuvegandb`.`review_type`
-- -----------------------------------------------------
DROP TABLE IF EXISTS `yuvegandb`.`review_type` ;

CREATE TABLE IF NOT EXISTS `yuvegandb`.`review_type` (
  `id` INT(11) NOT NULL,
  `name` VARCHAR(45) NULL DEFAULT NULL,
  `url` VARCHAR(45) NULL DEFAULT NULL COMMENT 'amazon, abillion, happy cow',
  PRIMARY KEY (`id`))
ENGINE = InnoDB
DEFAULT CHARACTER SET = utf8mb4
COLLATE = utf8mb4_unicode_ci
COMMENT = 'abillion, happy cow, amazon, etc';


-- -----------------------------------------------------
-- Table `yuvegandb`.`brand_review`
-- -----------------------------------------------------
DROP TABLE IF EXISTS `yuvegandb`.`brand_review` ;

CREATE TABLE IF NOT EXISTS `yuvegandb`.`brand_review` (
  `brand_id` INT(11) NOT NULL,
  `review_type_id` INT(11) NOT NULL,
  `url` VARCHAR(445) NOT NULL,
  `id` INT(11) NOT NULL,
  PRIMARY KEY (`id`),
  INDEX `fk_brand_has_review_type_review_type1_idx` (`review_type_id` ASC),
  INDEX `fk_brand_has_review_type_brand1_idx` (`brand_id` ASC),
  CONSTRAINT `fk_brand_has_review_type_brand1`
    FOREIGN KEY (`brand_id`)
    REFERENCES `yuvegandb`.`brand` (`id`)
    ON DELETE NO ACTION
    ON UPDATE NO ACTION,
  CONSTRAINT `fk_brand_has_review_type_review_type1`
    FOREIGN KEY (`review_type_id`)
    REFERENCES `yuvegandb`.`review_type` (`id`)
    ON DELETE NO ACTION
    ON UPDATE NO ACTION)
ENGINE = InnoDB
DEFAULT CHARACTER SET = utf8mb4
COLLATE = utf8mb4_unicode_ci;


-- -----------------------------------------------------
-- Table `yuvegandb`.`company_address_type`
-- -----------------------------------------------------
DROP TABLE IF EXISTS `yuvegandb`.`company_address_type` ;

CREATE TABLE IF NOT EXISTS `yuvegandb`.`company_address_type` (
  `id` INT(11) NOT NULL,
  `name` VARCHAR(145) NULL DEFAULT NULL,
  `order` VARCHAR(2) NULL DEFAULT NULL,
  PRIMARY KEY (`id`))
ENGINE = InnoDB
DEFAULT CHARACTER SET = utf8mb4
COLLATE = utf8mb4_unicode_ci
COMMENT = 'headquarter, regional office, branch, flagship shop, ';


-- -----------------------------------------------------
-- Table `yuvegandb`.`district_type`
-- -----------------------------------------------------
DROP TABLE IF EXISTS `yuvegandb`.`district_type` ;

CREATE TABLE IF NOT EXISTS `yuvegandb`.`district_type` (
  `id` INT(11) NOT NULL,
  `city_village_id` INT(11) NOT NULL,
  `name` VARCHAR(145) NOT NULL,
  PRIMARY KEY (`id`),
  INDEX `fk_district_city_village1_idx` (`city_village_id` ASC),
  CONSTRAINT `fk_district_city_village1`
    FOREIGN KEY (`city_village_id`)
    REFERENCES `yuvegandb`.`city_village_type` (`id`)
    ON DELETE NO ACTION
    ON UPDATE NO ACTION)
ENGINE = InnoDB
DEFAULT CHARACTER SET = utf8mb4
COLLATE = utf8mb4_unicode_ci;


-- -----------------------------------------------------
-- Table `yuvegandb`.`company_address`
-- -----------------------------------------------------
DROP TABLE IF EXISTS `yuvegandb`.`company_address` ;

CREATE TABLE IF NOT EXISTS `yuvegandb`.`company_address` (
  `id` INT(11) NOT NULL,
  `company_address_type_id` INT(11) NOT NULL,
  `company_id` INT(11) NOT NULL,
  `city_id` INT(11) NOT NULL,
  `gps_location` VARCHAR(245) NULL DEFAULT NULL,
  `address` VARCHAR(345) NULL DEFAULT NULL,
  `postal_code` VARCHAR(45) NULL DEFAULT NULL,
  `district_type_id` INT(11) NOT NULL,
  PRIMARY KEY (`id`),
  INDEX `fk_company_has_city_city1_idx` (`city_id` ASC),
  INDEX `fk_company_has_city_company1_idx` (`company_id` ASC),
  INDEX `fk_company_address_company_address_type1_idx` (`company_address_type_id` ASC),
  INDEX `fk_company_address_district_type1_idx` (`district_type_id` ASC),
  CONSTRAINT `fk_company_address_city1`
    FOREIGN KEY (`city_id`)
    REFERENCES `yuvegandb`.`city_village_type` (`id`)
    ON DELETE NO ACTION
    ON UPDATE NO ACTION,
  CONSTRAINT `fk_company_address_company1`
    FOREIGN KEY (`company_id`)
    REFERENCES `yuvegandb`.`company` (`id`)
    ON DELETE NO ACTION
    ON UPDATE NO ACTION,
  CONSTRAINT `fk_company_address_company_address_type1`
    FOREIGN KEY (`company_address_type_id`)
    REFERENCES `yuvegandb`.`company_address_type` (`id`)
    ON DELETE NO ACTION
    ON UPDATE NO ACTION,
  CONSTRAINT `fk_company_address_district_type1`
    FOREIGN KEY (`district_type_id`)
    REFERENCES `yuvegandb`.`district_type` (`id`)
    ON DELETE NO ACTION
    ON UPDATE NO ACTION)
ENGINE = InnoDB
DEFAULT CHARACTER SET = utf8mb4
COLLATE = utf8mb4_unicode_ci;


-- -----------------------------------------------------
-- Table `yuvegandb`.`social_media_type`
-- -----------------------------------------------------
DROP TABLE IF EXISTS `yuvegandb`.`social_media_type` ;

CREATE TABLE IF NOT EXISTS `yuvegandb`.`social_media_type` (
  `id` INT(11) NOT NULL,
  `name` VARCHAR(45) NULL DEFAULT NULL,
  `url` VARCHAR(145) NULL DEFAULT NULL,
  PRIMARY KEY (`id`))
ENGINE = InnoDB
DEFAULT CHARACTER SET = utf8mb4
COLLATE = utf8mb4_unicode_ci
COMMENT = 'facebook, twitter, weibo, wechat';


-- -----------------------------------------------------
-- Table `yuvegandb`.`company_social_media`
-- -----------------------------------------------------
DROP TABLE IF EXISTS `yuvegandb`.`company_social_media` ;

CREATE TABLE IF NOT EXISTS `yuvegandb`.`company_social_media` (
  `company_id` INT(11) NOT NULL,
  `social_media_type_id` INT(11) NOT NULL,
  `url` VARCHAR(445) NULL DEFAULT NULL,
  PRIMARY KEY (`company_id`, `social_media_type_id`),
  INDEX `fk_company_has_social_media_type_social_media_type1_idx` (`social_media_type_id` ASC),
  INDEX `fk_company_has_social_media_type_company1_idx` (`company_id` ASC),
  CONSTRAINT `fk_company_has_social_media_type_company1`
    FOREIGN KEY (`company_id`)
    REFERENCES `yuvegandb`.`company` (`id`)
    ON DELETE NO ACTION
    ON UPDATE NO ACTION,
  CONSTRAINT `fk_company_has_social_media_type_social_media_type1`
    FOREIGN KEY (`social_media_type_id`)
    REFERENCES `yuvegandb`.`social_media_type` (`id`)
    ON DELETE NO ACTION
    ON UPDATE NO ACTION)
ENGINE = InnoDB
DEFAULT CHARACTER SET = utf8mb4
COLLATE = utf8mb4_unicode_ci;


-- -----------------------------------------------------
-- Table `yuvegandb`.`stock_market_type`
-- -----------------------------------------------------
DROP TABLE IF EXISTS `yuvegandb`.`stock_market_type` ;

CREATE TABLE IF NOT EXISTS `yuvegandb`.`stock_market_type` (
  `id` INT(11) NOT NULL,
  `name` VARCHAR(45) NOT NULL,
  `country_id` INT(11) NOT NULL,
  `abbrev` VARCHAR(15) NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  INDEX `fk_stock_market_country1_idx` (`country_id` ASC),
  CONSTRAINT `fk_stock_market_country1`
    FOREIGN KEY (`country_id`)
    REFERENCES `yuvegandb`.`country_type` (`id`)
    ON DELETE NO ACTION
    ON UPDATE NO ACTION)
ENGINE = InnoDB
DEFAULT CHARACTER SET = utf8mb4
COLLATE = utf8mb4_unicode_ci;


-- -----------------------------------------------------
-- Table `yuvegandb`.`company_stock_market`
-- -----------------------------------------------------
DROP TABLE IF EXISTS `yuvegandb`.`company_stock_market` ;

CREATE TABLE IF NOT EXISTS `yuvegandb`.`company_stock_market` (
  `company_id` INT(11) NOT NULL,
  `stock_market_id` INT(11) NOT NULL,
  `stock_symbol` VARCHAR(45) NOT NULL,
  PRIMARY KEY (`company_id`, `stock_market_id`),
  INDEX `fk_company_has_stock_market_stock_market1_idx` (`stock_market_id` ASC),
  INDEX `fk_company_has_stock_market_company1_idx` (`company_id` ASC),
  CONSTRAINT `fk_company_has_stock_market_company1`
    FOREIGN KEY (`company_id`)
    REFERENCES `yuvegandb`.`company` (`id`)
    ON DELETE NO ACTION
    ON UPDATE NO ACTION,
  CONSTRAINT `fk_company_has_stock_market_stock_market1`
    FOREIGN KEY (`stock_market_id`)
    REFERENCES `yuvegandb`.`stock_market_type` (`id`)
    ON DELETE NO ACTION
    ON UPDATE NO ACTION)
ENGINE = InnoDB
DEFAULT CHARACTER SET = utf8mb4
COLLATE = utf8mb4_unicode_ci;


-- -----------------------------------------------------
-- Table `yuvegandb`.`product_type`
-- -----------------------------------------------------
DROP TABLE IF EXISTS `yuvegandb`.`product_type` ;

CREATE TABLE IF NOT EXISTS `yuvegandb`.`product_type` (
  `id` INT NOT NULL,
  `name` VARCHAR(45) NULL,
  PRIMARY KEY (`id`))
ENGINE = InnoDB
COMMENT = 'i.e. beyond meat contains different product line types: sausage, burger, drink, fresh fruit, fresh veggie, frozen fruit, frozen veggie\n';


-- -----------------------------------------------------
-- Table `yuvegandb`.`brand_has_product_type`
-- -----------------------------------------------------
DROP TABLE IF EXISTS `yuvegandb`.`brand_has_product_type` ;

CREATE TABLE IF NOT EXISTS `yuvegandb`.`brand_has_product_type` (
  `brand_id` INT(11) NOT NULL,
  `product_type_id` INT NOT NULL,
  PRIMARY KEY (`brand_id`, `product_type_id`),
  INDEX `fk_brand_has_product_type_product_type1_idx` (`product_type_id` ASC),
  INDEX `fk_brand_has_product_type_brand1_idx` (`brand_id` ASC),
  CONSTRAINT `fk_brand_has_product_type_brand1`
    FOREIGN KEY (`brand_id`)
    REFERENCES `yuvegandb`.`brand` (`id`)
    ON DELETE NO ACTION
    ON UPDATE NO ACTION,
  CONSTRAINT `fk_brand_has_product_type_product_type1`
    FOREIGN KEY (`product_type_id`)
    REFERENCES `yuvegandb`.`product_type` (`id`)
    ON DELETE NO ACTION
    ON UPDATE NO ACTION)
ENGINE = InnoDB
DEFAULT CHARACTER SET = utf8mb4
COLLATE = utf8mb4_unicode_ci;


-- -----------------------------------------------------
-- Table `yuvegandb`.`product`
-- -----------------------------------------------------
DROP TABLE IF EXISTS `yuvegandb`.`product` ;

CREATE TABLE IF NOT EXISTS `yuvegandb`.`product` (
  `id` INT NOT NULL,
  `brand_has_product_type_brand_id` INT(11) NOT NULL,
  `brand_has_product_type_product_type_id` INT NOT NULL,
  `name` VARCHAR(345) NULL,
  `feature_desc` VARCHAR(845) NULL,
  PRIMARY KEY (`id`),
  INDEX `fk_product_brand_has_product_type1_idx` (`brand_has_product_type_brand_id` ASC, `brand_has_product_type_product_type_id` ASC),
  CONSTRAINT `fk_product_brand_has_product_type1`
    FOREIGN KEY (`brand_has_product_type_brand_id` , `brand_has_product_type_product_type_id`)
    REFERENCES `yuvegandb`.`brand_has_product_type` (`brand_id` , `product_type_id`)
    ON DELETE NO ACTION
    ON UPDATE NO ACTION)
ENGINE = InnoDB;


-- -----------------------------------------------------
-- Table `yuvegandb`.`member_status_type`
-- -----------------------------------------------------
DROP TABLE IF EXISTS `yuvegandb`.`member_status_type` ;

CREATE TABLE IF NOT EXISTS `yuvegandb`.`member_status_type` (
  `id` INT NOT NULL,
  PRIMARY KEY (`id`))
ENGINE = InnoDB;


-- -----------------------------------------------------
-- Table `yuvegandb`.`member`
-- -----------------------------------------------------
DROP TABLE IF EXISTS `yuvegandb`.`member` ;

CREATE TABLE IF NOT EXISTS `yuvegandb`.`member` (
  `id` INT NOT NULL,
  `name` VARCHAR(145) NULL,
  `joined_time` DATETIME NULL,
  `last_login_time` DATETIME NULL,
  `people_id` INT NOT NULL,
  `member_status_type_id` INT NOT NULL,
  PRIMARY KEY (`id`),
  INDEX `fk_member_people1_idx` (`people_id` ASC),
  INDEX `fk_member_member_status_type1_idx` (`member_status_type_id` ASC),
  CONSTRAINT `fk_member_people1`
    FOREIGN KEY (`people_id`)
    REFERENCES `yuvegandb`.`people` (`id`)
    ON DELETE NO ACTION
    ON UPDATE NO ACTION,
  CONSTRAINT `fk_member_member_status_type1`
    FOREIGN KEY (`member_status_type_id`)
    REFERENCES `yuvegandb`.`member_status_type` (`id`)
    ON DELETE NO ACTION
    ON UPDATE NO ACTION)
ENGINE = InnoDB;


-- -----------------------------------------------------
-- Table `yuvegandb`.`people_social_media_type`
-- -----------------------------------------------------
DROP TABLE IF EXISTS `yuvegandb`.`people_social_media_type` ;

CREATE TABLE IF NOT EXISTS `yuvegandb`.`people_social_media_type` (
  `people_id` INT NOT NULL,
  `social_media_type_id` INT(11) NOT NULL,
  `url` VARCHAR(445) NULL,
  PRIMARY KEY (`people_id`, `social_media_type_id`),
  INDEX `fk_people_has_social_media_type_social_media_type1_idx` (`social_media_type_id` ASC),
  INDEX `fk_people_has_social_media_type_people1_idx` (`people_id` ASC),
  CONSTRAINT `fk_people_has_social_media_type_people1`
    FOREIGN KEY (`people_id`)
    REFERENCES `yuvegandb`.`people` (`id`)
    ON DELETE NO ACTION
    ON UPDATE NO ACTION,
  CONSTRAINT `fk_people_has_social_media_type_social_media_type1`
    FOREIGN KEY (`social_media_type_id`)
    REFERENCES `yuvegandb`.`social_media_type` (`id`)
    ON DELETE NO ACTION
    ON UPDATE NO ACTION)
ENGINE = InnoDB;


-- -----------------------------------------------------
-- Table `yuvegandb`.`member_likes_product`
-- -----------------------------------------------------
DROP TABLE IF EXISTS `yuvegandb`.`member_likes_product` ;

CREATE TABLE IF NOT EXISTS `yuvegandb`.`member_likes_product` (
  `member_id` INT NOT NULL,
  `product_id` INT NOT NULL,
  PRIMARY KEY (`member_id`, `product_id`),
  INDEX `fk_member_has_product_product1_idx` (`product_id` ASC),
  INDEX `fk_member_has_product_member1_idx` (`member_id` ASC),
  CONSTRAINT `fk_member_has_product_member1`
    FOREIGN KEY (`member_id`)
    REFERENCES `yuvegandb`.`member` (`id`)
    ON DELETE NO ACTION
    ON UPDATE NO ACTION,
  CONSTRAINT `fk_member_has_product_product1`
    FOREIGN KEY (`product_id`)
    REFERENCES `yuvegandb`.`product` (`id`)
    ON DELETE NO ACTION
    ON UPDATE NO ACTION)
ENGINE = InnoDB;


-- -----------------------------------------------------
-- Table `yuvegandb`.`store`
-- -----------------------------------------------------
DROP TABLE IF EXISTS `yuvegandb`.`store` ;

CREATE TABLE IF NOT EXISTS `yuvegandb`.`store` (
  `id` INT NOT NULL,
  `name` VARCHAR(45) NULL,
  `desc` VARCHAR(945) NULL,
  PRIMARY KEY (`id`))
ENGINE = InnoDB;


-- -----------------------------------------------------
-- Table `yuvegandb`.`store_has_product`
-- -----------------------------------------------------
DROP TABLE IF EXISTS `yuvegandb`.`store_has_product` ;

CREATE TABLE IF NOT EXISTS `yuvegandb`.`store_has_product` (
  `store_id` INT NOT NULL,
  `product_id` INT NOT NULL,
  PRIMARY KEY (`store_id`, `product_id`),
  INDEX `fk_store_has_product_product1_idx` (`product_id` ASC),
  INDEX `fk_store_has_product_store1_idx` (`store_id` ASC),
  CONSTRAINT `fk_store_has_product_store1`
    FOREIGN KEY (`store_id`)
    REFERENCES `yuvegandb`.`store` (`id`)
    ON DELETE NO ACTION
    ON UPDATE NO ACTION,
  CONSTRAINT `fk_store_has_product_product1`
    FOREIGN KEY (`product_id`)
    REFERENCES `yuvegandb`.`product` (`id`)
    ON DELETE NO ACTION
    ON UPDATE NO ACTION)
ENGINE = InnoDB;


-- -----------------------------------------------------
-- Table `yuvegandb`.`member_likes_store`
-- -----------------------------------------------------
DROP TABLE IF EXISTS `yuvegandb`.`member_likes_store` ;

CREATE TABLE IF NOT EXISTS `yuvegandb`.`member_likes_store` (
  `member_id` INT NOT NULL,
  `store_id` INT NOT NULL,
  PRIMARY KEY (`member_id`, `store_id`),
  INDEX `fk_member_has_store_store1_idx` (`store_id` ASC),
  INDEX `fk_member_has_store_member1_idx` (`member_id` ASC),
  CONSTRAINT `fk_member_has_store_member1`
    FOREIGN KEY (`member_id`)
    REFERENCES `yuvegandb`.`member` (`id`)
    ON DELETE NO ACTION
    ON UPDATE NO ACTION,
  CONSTRAINT `fk_member_has_store_store1`
    FOREIGN KEY (`store_id`)
    REFERENCES `yuvegandb`.`store` (`id`)
    ON DELETE NO ACTION
    ON UPDATE NO ACTION)
ENGINE = InnoDB;


-- -----------------------------------------------------
-- Table `yuvegandb`.`store_social_media_type`
-- -----------------------------------------------------
DROP TABLE IF EXISTS `yuvegandb`.`store_social_media_type` ;

CREATE TABLE IF NOT EXISTS `yuvegandb`.`store_social_media_type` (
  `store_id` INT NOT NULL,
  `social_media_type_id` INT(11) NOT NULL,
  `url` VARCHAR(445) NULL,
  PRIMARY KEY (`store_id`, `social_media_type_id`),
  INDEX `fk_store_has_social_media_type_social_media_type1_idx` (`social_media_type_id` ASC),
  INDEX `fk_store_has_social_media_type_store1_idx` (`store_id` ASC),
  CONSTRAINT `fk_store_has_social_media_type_store1`
    FOREIGN KEY (`store_id`)
    REFERENCES `yuvegandb`.`store` (`id`)
    ON DELETE NO ACTION
    ON UPDATE NO ACTION,
  CONSTRAINT `fk_store_has_social_media_type_social_media_type1`
    FOREIGN KEY (`social_media_type_id`)
    REFERENCES `yuvegandb`.`social_media_type` (`id`)
    ON DELETE NO ACTION
    ON UPDATE NO ACTION)
ENGINE = InnoDB;


-- -----------------------------------------------------
-- Table `yuvegandb`.`member_likes_people`
-- -----------------------------------------------------
DROP TABLE IF EXISTS `yuvegandb`.`member_likes_people` ;

CREATE TABLE IF NOT EXISTS `yuvegandb`.`member_likes_people` (
  `member_id` INT NOT NULL,
  `people_id` INT NOT NULL,
  PRIMARY KEY (`member_id`, `people_id`),
  INDEX `fk_member_has_people_people1_idx` (`people_id` ASC),
  INDEX `fk_member_has_people_member1_idx` (`member_id` ASC),
  CONSTRAINT `fk_member_has_people_member1`
    FOREIGN KEY (`member_id`)
    REFERENCES `yuvegandb`.`member` (`id`)
    ON DELETE NO ACTION
    ON UPDATE NO ACTION,
  CONSTRAINT `fk_member_has_people_people1`
    FOREIGN KEY (`people_id`)
    REFERENCES `yuvegandb`.`people` (`id`)
    ON DELETE NO ACTION
    ON UPDATE NO ACTION)
ENGINE = InnoDB;


-- -----------------------------------------------------
-- Table `yuvegandb`.`product_feature_type`
-- -----------------------------------------------------
DROP TABLE IF EXISTS `yuvegandb`.`product_feature_type` ;

CREATE TABLE IF NOT EXISTS `yuvegandb`.`product_feature_type` (
  `id` INT NOT NULL,
  `feature` VARCHAR(445) NOT NULL,
  PRIMARY KEY (`id`))
ENGINE = InnoDB
DEFAULT CHARACTER SET = utf8mb4
COLLATE = utf8mb4_unicode_ci
COMMENT = 'vegan, certified vegan, gluteen free, certified gluteen free, non gmo, certified gmo, packaging info';


-- -----------------------------------------------------
-- Table `yuvegandb`.`brand_has_product_feature_type`
-- -----------------------------------------------------
DROP TABLE IF EXISTS `yuvegandb`.`brand_has_product_feature_type` ;

CREATE TABLE IF NOT EXISTS `yuvegandb`.`brand_has_product_feature_type` (
  `brand_id` INT(11) NOT NULL,
  `product_feature_type_id` INT NOT NULL,
  PRIMARY KEY (`brand_id`, `product_feature_type_id`),
  INDEX `fk_brand_has_product_feature_type_product_feature_type1_idx` (`product_feature_type_id` ASC),
  INDEX `fk_brand_has_product_feature_type_brand1_idx` (`brand_id` ASC),
  CONSTRAINT `fk_brand_has_product_feature_type_brand1`
    FOREIGN KEY (`brand_id`)
    REFERENCES `yuvegandb`.`brand` (`id`)
    ON DELETE NO ACTION
    ON UPDATE NO ACTION,
  CONSTRAINT `fk_brand_has_product_feature_type_product_feature_type1`
    FOREIGN KEY (`product_feature_type_id`)
    REFERENCES `yuvegandb`.`product_feature_type` (`id`)
    ON DELETE NO ACTION
    ON UPDATE NO ACTION)
ENGINE = InnoDB
DEFAULT CHARACTER SET = utf8mb4
COLLATE = utf8mb4_unicode_ci;


-- -----------------------------------------------------
-- Table `yuvegandb`.`product_has_product_feature_type`
-- -----------------------------------------------------
DROP TABLE IF EXISTS `yuvegandb`.`product_has_product_feature_type` ;

CREATE TABLE IF NOT EXISTS `yuvegandb`.`product_has_product_feature_type` (
  `product_id` INT NOT NULL,
  `product_feature_type_id` INT NOT NULL,
  PRIMARY KEY (`product_id`, `product_feature_type_id`),
  INDEX `fk_product_has_product_feature_type_product_feature_type1_idx` (`product_feature_type_id` ASC),
  INDEX `fk_product_has_product_feature_type_product1_idx` (`product_id` ASC),
  CONSTRAINT `fk_product_has_product_feature_type_product1`
    FOREIGN KEY (`product_id`)
    REFERENCES `yuvegandb`.`product` (`id`)
    ON DELETE NO ACTION
    ON UPDATE NO ACTION,
  CONSTRAINT `fk_product_has_product_feature_type_product_feature_type1`
    FOREIGN KEY (`product_feature_type_id`)
    REFERENCES `yuvegandb`.`product_feature_type` (`id`)
    ON DELETE NO ACTION
    ON UPDATE NO ACTION)
ENGINE = InnoDB;


SET SQL_MODE=@OLD_SQL_MODE;
SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS;
SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS;
