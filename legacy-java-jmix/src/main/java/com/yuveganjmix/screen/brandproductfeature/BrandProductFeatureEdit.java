package com.yuveganjmix.screen.brandproductfeature;

import org.springframework.beans.factory.annotation.Autowired;

import io.jmix.ui.component.EntityComboBox;
import io.jmix.ui.screen.*;
import com.yuveganjmix.entity.BrandProductFeature;
import com.yuveganjmix.entity.ProductFeature;

@UiController("BrandProductFeature.edit")
@UiDescriptor("brand-product-feature-edit.xml")
@EditedEntityContainer("brandProductFeatureDc")
public class BrandProductFeatureEdit extends StandardEditor<BrandProductFeature> {
	@Autowired
	EntityComboBox<ProductFeature> productFeatureField;
	@Subscribe
	public void onInitEntity(InitEntityEvent<BrandProductFeature> event) {

		event.getEntity().setSortOrder(100);
		productFeatureField.focus();
	}
}