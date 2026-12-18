package com.yuveganjmix.screen.producthasproductfeature;

import org.springframework.beans.factory.annotation.Autowired;

import io.jmix.ui.component.EntityComboBox;
import io.jmix.ui.component.Form;
import io.jmix.ui.component.TextField;
import io.jmix.ui.screen.*;

import com.yuveganjmix.entity.ProductFeature;
import com.yuveganjmix.entity.ProductHasProductFeature;

@UiController("ProductHasProductFeature.edit")
@UiDescriptor("product-has-product-feature-edit.xml")
@EditedEntityContainer("productHasProductFeatureDc")
public class ProductHasProductFeatureEdit extends StandardEditor<ProductHasProductFeature> {
	@Autowired
	protected EntityComboBox<ProductFeature> productFeatureField;
	//protected TextField<Integer> sortOrderField;

	@Subscribe
	public void onInitEntity(InitEntityEvent<ProductHasProductFeature> event) {
		productFeatureField.focus();
	}

}