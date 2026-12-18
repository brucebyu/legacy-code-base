package com.yuveganjmix.screen.city;

import io.jmix.ui.screen.*;
import com.yuveganjmix.entity.City;

@UiController("City.browse")
@UiDescriptor("city-browse.xml")
@LookupComponent("citiesTable")
public class CityBrowse extends StandardLookup<City> {
}