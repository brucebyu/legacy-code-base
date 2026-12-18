package com.yuveganjmix.screen.storeproducttype;

import io.jmix.ui.screen.*;
import com.yuveganjmix.entity.StoreProductType;

@UiController("StoreProductType.browse")
@UiDescriptor("store-product-type-browse.xml")
@LookupComponent("storeProductTypesTable")
public class StoreProductTypeBrowse extends StandardLookup<StoreProductType> {
}