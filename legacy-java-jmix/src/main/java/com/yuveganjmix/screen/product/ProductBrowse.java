package com.yuveganjmix.screen.product;

import io.jmix.ui.screen.*;
import com.yuveganjmix.entity.Product;

@UiController("Product.browse")
@UiDescriptor("product-browse.xml")
@LookupComponent("productsTable")
public class ProductBrowse extends StandardLookup<Product> {
}