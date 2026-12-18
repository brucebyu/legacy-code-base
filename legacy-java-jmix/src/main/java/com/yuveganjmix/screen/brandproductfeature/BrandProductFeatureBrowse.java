package com.yuveganjmix.screen.brandproductfeature;

import io.jmix.ui.screen.*;
import com.yuveganjmix.entity.BrandProductFeature;

@UiController("BrandProductFeature.browse")
@UiDescriptor("brand-product-feature-browse.xml")
@LookupComponent("brandProductFeaturesTable")
public class BrandProductFeatureBrowse extends StandardLookup<BrandProductFeature> {
}