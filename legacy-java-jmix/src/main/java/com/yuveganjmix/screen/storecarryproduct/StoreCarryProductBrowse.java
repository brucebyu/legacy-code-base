package com.yuveganjmix.screen.storecarryproduct;

import io.jmix.ui.screen.*;
import com.yuveganjmix.entity.StoreCarryProduct;

@UiController("StoreCarryProduct.browse")
@UiDescriptor("store-carry-product-browse.xml")
@LookupComponent("storeCarryProductsTable")
public class StoreCarryProductBrowse extends StandardLookup<StoreCarryProduct> {
}