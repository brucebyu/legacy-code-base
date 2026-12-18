INSERT INTO cities (`id`,`name`, `state_id`, `state_code`, `country_id`, `country_code`, `latitude`, `longitude`, `wikiDataId` ) values (153458, 'Lennox and Addington County', 866, 'ON', 39, 'CA', 44.27708100, -76.71841400, '');

INSERT INTO cities (`id`,`name`, `state_id`, `state_code`, `country_id`, `country_code`, `latitude`, `longitude`, `wikiDataId` ) values (153459, 'Lumbaquí', 2906, 'U', 64, 'EC', 0.00, 0.00, '');

--after add a new field of city table: sort order

INSERT INTO cities (`id`,`name`, `state_id`, `state_code`, `country_id`, `country_code`, `latitude`, `longitude`, `wikiDataId`, `sort_order` ) values (153460, 'Squamish', 875, 'BC', 39, 'CA', 0.00, 0.00, '', '1000');

INSERT INTO cities (`id`,`name`, `state_id`, `state_code`, `country_id`, `country_code`, `latitude`, `longitude`, `wikiDataId`, `sort_order` ) values (153461, 'Hong Kong SAR', 2267, 'HK', 45, 'CN', 0.00, 0.00, '', '1000');

INSERT INTO cities (`id`,`name`, `state_id`, `state_code`, `country_id`, `country_code`, `latitude`, `longitude`, `wikiDataId`, `sort_order` ) values (153462, 'Sidney', 875, 'BC', 39, 'CA', 0.00, 0.00, '', '1000');

INSERT INTO cities (`id`,`name`, `state_id`, `state_code`, `country_id`, `country_code`, `latitude`, `longitude`, `wikiDataId`, `sort_order` ) values (153463, 'Burton', 875, 'BC', 39, 'CA', 0.00, 0.00, '', '1000');


INSERT INTO cities (`id`,`name`, `state_id`, `state_code`, `country_id`, `country_code`, `latitude`, `longitude`, `wikiDataId`, `sort_order` ) values (153464, 'Alexandria', 866, 'ON', 39, 'CA', 0.00, 0.00, '', '1000');


INSERT INTO cities (`id`,`name`, `state_id`, `state_code`, `country_id`, `country_code`, `latitude`, `longitude`, `wikiDataId`, `sort_order` ) values (153465, 'Slocan', 875, 'BC', 39, 'CA', 0.00, 0.00, '', '1000');

INSERT INTO cities (`id`,`name`, `state_id`, `state_code`, `country_id`, `country_code`, `latitude`, `longitude`, `wikiDataId`, `sort_order` ) values (153466, 'Campbellford', 866, 'ON', 39, 'CA', 0.00, 0.00, '', '1000');



-- change state name
UPDATE `states` SET `name` = 'Singapore' WHERE (`id` = '4651');


--after initiate run of city state country script
UPDATE countries SET sort_order = 100 where iso2='AU'; 
UPDATE countries SET sort_order = 110 where iso2='NZ'; 

UPDATE countries SET sort_order = 100 where iso2='GB'; 

UPDATE countries SET sort_order = 100 where iso2='CA'; 
UPDATE countries SET sort_order = 110 where iso2='US'; 
