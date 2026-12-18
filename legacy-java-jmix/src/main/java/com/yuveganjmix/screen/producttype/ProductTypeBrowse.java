package com.yuveganjmix.screen.producttype;

import io.jmix.core.Sort;
import io.jmix.ui.screen.*;
import com.yuveganjmix.entity.ProductType;

@UiController("ProductType.browse")
@UiDescriptor("product-type-browse.xml")
@LookupComponent("productTypesTable")
public class ProductTypeBrowse extends StandardLookup<ProductType> {
	@Install(to = "productTypesDc", target = Target.DATA_CONTAINER, subject = "sorter")
	private void productTypesDcSorter(Sort sort) {
		
	}
}