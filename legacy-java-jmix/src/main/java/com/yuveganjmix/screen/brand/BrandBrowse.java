package com.yuveganjmix.screen.brand;

import io.jmix.ui.screen.*;
import com.yuveganjmix.entity.Brand;

@UiController("Brand.browse")
@UiDescriptor("brand-browse.xml")
@LookupComponent("brandsTable")
public class BrandBrowse extends StandardLookup<Brand> {
}