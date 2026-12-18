package com.yuveganjmix.screen.producthasproductfeature;

import io.jmix.ui.screen.*;
import com.yuveganjmix.entity.ProductHasProductFeature;

@UiController("ProductHasProductFeature.browse")
@UiDescriptor("product-has-product-feature-browse.xml")
@LookupComponent("productHasProductFeaturesTable")
public class ProductHasProductFeatureBrowse extends StandardLookup<ProductHasProductFeature> {
}