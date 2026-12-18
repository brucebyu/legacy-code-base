package com.yuveganjmix.screen.companyproducttype;

import java.util.List;

import org.slf4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.util.StringUtils;

import io.jmix.core.DataManager;
import io.jmix.ui.component.EntityComboBox;
import io.jmix.ui.component.HasValue;
import io.jmix.ui.component.TextField;
import io.jmix.ui.component.TextInputField;
import io.jmix.ui.screen.*;
import com.yuveganjmix.entity.CompanyProductType;
import com.yuveganjmix.entity.ProductType;
import com.yuveganjmix.entity.TopLevelSubject;

@UiController("CompanyProductType.edit")
@UiDescriptor("company-product-type-edit.xml")
@EditedEntityContainer("companyProductTypeDc")
public class CompanyProductTypeEdit extends StandardEditor<CompanyProductType> {

	private static final Logger log = org.slf4j.LoggerFactory.getLogger(CompanyProductTypeEdit.class);
	@Autowired
	private DataManager dataManager;
	@Autowired
	protected EntityComboBox<ProductType> productTypeField;

	@Autowired
	protected TextField<String> notesField;

	@Subscribe("notesUrlField")
	public void onNotesUrlFieldValueChange(HasValue.ValueChangeEvent<String> event) {
		if(StringUtils.hasText( event.getValue()) && !StringUtils.hasText(notesField.getValue())){
			notesField.setValue("Details");
		}

	}

	@Subscribe
	public void onInit(InitEvent event) {
		Integer topSubjectId = 5; // services

		List<ProductType> serviceTypeList = dataManager.load(ProductType.class)
				.query("select pt from ProductType pt where pt.belongedProductCategory.belongedSubject = :subject "
						+ " ")
				.parameter("subject", dataManager.getReference(TopLevelSubject.class, topSubjectId))
				.list();

		productTypeField.setOptionsList(serviceTypeList);

		productTypeField.focus();
	}

//	@Subscribe
//	public void onInitEntity(InitEntityEvent<CompanyProductType> event) {
//
//		Integer topSubjectId = 5; // services
//
//		List<ProductType> serviceTypeList = dataManager.load(ProductType.class)
//				.query("select pt from ProductType pt where pt.belongedProductCategory.belongedSubject = :subject "
//						+ " ")
//				.parameter("subject", dataManager.getReference(TopLevelSubject.class, topSubjectId))
//				.list();
//
//		productTypeField.setOptionsList(serviceTypeList);
//
//		productTypeField.focus();
//	}

}