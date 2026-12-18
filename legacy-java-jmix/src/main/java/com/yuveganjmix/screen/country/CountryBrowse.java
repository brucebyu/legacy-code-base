package com.yuveganjmix.screen.country;

import io.jmix.ui.screen.*;
import com.yuveganjmix.entity.Country;

@UiController("Country.browse")
@UiDescriptor("country-browse.xml")
@LookupComponent("countriesTable")
public class CountryBrowse extends StandardLookup<Country> {
}