package com.yuveganjmix.screen.city;

import io.jmix.ui.screen.*;
import com.yuveganjmix.entity.City;

@UiController("City.edit")
@UiDescriptor("city-edit.xml")
@EditedEntityContainer("cityDc")
public class CityEdit extends StandardEditor<City> {
}