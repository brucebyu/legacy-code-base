package com.yuveganjmix.screen.productcategory;

import io.jmix.ui.screen.*;
import com.yuveganjmix.entity.ProductCategory;

@UiController("ProductCategory.browse")
@UiDescriptor("product-category-browse.xml")
@LookupComponent("productCategoriesTable")
public class ProductCategoryBrowse extends StandardLookup<ProductCategory> {
}