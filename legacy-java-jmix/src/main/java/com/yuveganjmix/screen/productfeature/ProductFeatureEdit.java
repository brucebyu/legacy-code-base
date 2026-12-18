package com.yuveganjmix.screen.productfeature;

import io.jmix.ui.screen.*;
import com.yuveganjmix.entity.ProductFeature;
import com.yuveganjmix.entity.ProductFeatureType;

@UiController("ProductFeature.edit")
@UiDescriptor("product-feature-edit.xml")
@EditedEntityContainer("productFeatureDc")
public class ProductFeatureEdit extends StandardEditor<ProductFeature> {
	@Subscribe
	public void onInitEntity(InitEntityEvent<ProductFeature> event) {
		event.getEntity().setFeatureType(ProductFeatureType.GENERAL);
	}


}