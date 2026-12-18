package com.yuveganjmix.screen.storeproductfeature;

import io.jmix.ui.screen.*;
import com.yuveganjmix.entity.StoreProductFeature;

@UiController("StoreProductFeature.browse")
@UiDescriptor("store-product-feature-browse.xml")
@LookupComponent("storeProductFeaturesTable")
public class StoreProductFeatureBrowse extends StandardLookup<StoreProductFeature> {
}