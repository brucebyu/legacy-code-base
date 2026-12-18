package com.yuveganjmix.screen.storeproductfeature;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.util.StringUtils;

import io.jmix.ui.component.EntityComboBox;
import io.jmix.ui.component.HasValue;
import io.jmix.ui.component.TextField;
import io.jmix.ui.screen.*;

import com.yuveganjmix.entity.ProductFeature;
import com.yuveganjmix.entity.StoreProductFeature;

@UiController("StoreProductFeature.edit")
@UiDescriptor("store-product-feature-edit.xml")
@EditedEntityContainer("storeProductFeatureDc")
public class StoreProductFeatureEdit extends StandardEditor<StoreProductFeature> {
	@Autowired
	EntityComboBox<ProductFeature> productFeatureField;

	@Autowired
	protected TextField<String> notesField;

	@Subscribe("notesUrlField")
	public void onNotesUrlFieldValueChange(HasValue.ValueChangeEvent<String> event) {
		if(StringUtils.hasText( event.getValue()) && !StringUtils.hasText(notesField.getValue())){
			notesField.setValue("Details");
		}

	}
	@Subscribe
	public void onInitEntity(InitEntityEvent<StoreProductFeature> event) {

		event.getEntity().setSortOrder(100);
		productFeatureField.focus();
	}
}