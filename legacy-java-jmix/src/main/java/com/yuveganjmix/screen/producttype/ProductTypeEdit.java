package com.yuveganjmix.screen.producttype;

import org.springframework.beans.factory.annotation.Autowired;

import io.jmix.ui.component.HasValue;
import io.jmix.ui.component.TextField;
import io.jmix.ui.screen.*;

import com.yuveganjmix.app.utils.AppUtils;
import com.yuveganjmix.entity.ProductType;

@UiController("ProductType.edit")
@UiDescriptor("product-type-edit.xml")
@EditedEntityContainer("productTypeDc")
public class ProductTypeEdit extends StandardEditor<ProductType> {
	@Autowired
	private TextField<String> pageUrlField;

	@Subscribe
	public void onInitEntity(InitEntityEvent<ProductType> event) {

		event.getEntity().setSortOrder((short) 1000);
	}

	@Subscribe("productTypeNameField")
	public void onProductTypeNameFieldValueChange(HasValue.ValueChangeEvent<String> event) {
		pageUrlField.setValue(AppUtils.convertNameToPath(event.getValue()));
	}
	
	
}