package com.yuveganjmix.screen.productcategory;

import org.springframework.beans.factory.annotation.Autowired;

import io.jmix.ui.component.HasValue;
import io.jmix.ui.component.TextField;
import io.jmix.ui.screen.*;

import com.yuveganjmix.app.utils.AppUtils;
import com.yuveganjmix.entity.ProductCategory;

@UiController("ProductCategory.edit")
@UiDescriptor("product-category-edit.xml")
@EditedEntityContainer("productCategoryDc")
public class ProductCategoryEdit extends StandardEditor<ProductCategory> {

	@Autowired
	private TextField<String> pageUrlField;

	@Subscribe("productCategoryNameField")
	public void onProductCategoryNameFieldValueChange(HasValue.ValueChangeEvent<String> event) {
		pageUrlField.setValue(AppUtils.convertNameToPath(event.getValue()));
	}

}