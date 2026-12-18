package com.yuveganjmix.screen.productfeature;

import io.jmix.ui.screen.*;
import com.yuveganjmix.entity.ProductFeature;

@UiController("ProductFeature.browse")
@UiDescriptor("product-feature-browse.xml")
@LookupComponent("productFeaturesTable")
public class ProductFeatureBrowse extends StandardLookup<ProductFeature> {
}