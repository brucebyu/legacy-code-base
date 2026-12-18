package com.yuveganjmix.screen.companyproductfeature;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.util.StringUtils;

import io.jmix.ui.component.EntityComboBox;
import io.jmix.ui.component.HasEnterPressHandler;
import io.jmix.ui.component.HasValue;
import io.jmix.ui.component.TextField;
import io.jmix.ui.screen.*;

import com.yuveganjmix.entity.CompanyProductFeature;
import com.yuveganjmix.entity.ProductFeature;

@UiController("CompanyProductFeature.edit")
@UiDescriptor("company-product-feature-edit.xml")
@EditedEntityContainer("companyProductFeatureDc")
public class CompanyProductFeatureEdit extends StandardEditor<CompanyProductFeature> {
	@Autowired
	protected TextField<String> notesField;

	@Subscribe("notesUrlField")
	public void onNotesUrlFieldValueChange(HasValue.ValueChangeEvent<String> event) {
		if(StringUtils.hasText( event.getValue()) && !StringUtils.hasText(notesField.getValue())){
			notesField.setValue("Details");
		}
		
	}
	@Autowired
	EntityComboBox<ProductFeature> productFeatureField;

	@Autowired
	TextField<Integer> sortOrderField;

	@Subscribe
	public void onInitEntity(InitEntityEvent<CompanyProductFeature> event) {
		//event.getEntity().setSortOrder(100);
		productFeatureField.focus();
	}

	@Subscribe("productFeatureField")
	public void onProductFeatureFieldValueChange(HasValue.ValueChangeEvent<ProductFeature> event) {
		Integer order = event.getValue().getSortOrder();
		if(order !=null){
			//does not work, will over write original value, why??
			if(sortOrderField.getValue()== null ){
				sortOrderField.setValue(order);
			}
		}
	}
}