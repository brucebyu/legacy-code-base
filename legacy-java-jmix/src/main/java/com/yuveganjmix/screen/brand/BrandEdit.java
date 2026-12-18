package com.yuveganjmix.screen.brand;

import org.springframework.beans.factory.annotation.Autowired;

import io.jmix.core.DataManager;
import io.jmix.ui.component.Button;
import io.jmix.ui.component.HasValue;
import io.jmix.ui.component.TextField;
import io.jmix.ui.component.TextInputField;
import io.jmix.ui.model.DataContext;
import io.jmix.ui.screen.*;

import com.yuveganjmix.app.utils.AppUtils;
import com.yuveganjmix.entity.Brand;
import com.yuveganjmix.entity.BrandProductFeature;
import com.yuveganjmix.entity.ProductFeature;

import io.jmix.ui.model.CollectionPropertyContainer;

@UiController("Brand.edit")
@UiDescriptor("brand-edit.xml")
@EditedEntityContainer("brandDc")
public class BrandEdit extends StandardEditor<Brand> {
	@Autowired
	private DataContext dataContext;
	@Autowired
	private DataManager dataManager;

	@Autowired
	private CollectionPropertyContainer<BrandProductFeature> productFeaturesDc;

	@Autowired
	private TextField<String> pageUrlField;

	@Subscribe("brandNameField")
	public void onBrandNameFieldValueChange(HasValue.ValueChangeEvent<String> event) {
		pageUrlField.setValue(AppUtils.convertNameToPath(event.getValue()));
	}

	@Subscribe
	public void onInitEntity(InitEntityEvent<Brand> event) {
		event.getEntity().setSortOrder((short) 100);
	}


//	@Subscribe("generateButton")
//	public void onGenerateButtonClick(Button.ClickEvent event) {
//		Brand brand = getEditedEntity();
//
//		List<ProductFeature> productFeatureList = dataManager.load(ProductFeature.class).query("select p from ProductFeature p order by p.sortOrder").list();
//
//	}

}