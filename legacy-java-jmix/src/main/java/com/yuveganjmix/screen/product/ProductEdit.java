package com.yuveganjmix.screen.product;

import java.util.ArrayList;
import java.util.List;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;

import io.jmix.ui.Notifications;
import io.jmix.ui.action.Action;
import io.jmix.ui.component.EntityComboBox;
import io.jmix.ui.component.Form;
import io.jmix.ui.component.HasValue;
import io.jmix.ui.component.TextField;
import io.jmix.ui.screen.*;

import com.yuveganjmix.app.utils.AppUtils;
import com.yuveganjmix.entity.ProdCatGroupName;
import com.yuveganjmix.entity.ProdCatGroupType;
import com.yuveganjmix.entity.Product;
import com.yuveganjmix.entity.ProductCategory;
import com.yuveganjmix.entity.ProductType;

@UiController("Product.edit")
@UiDescriptor("product-edit.xml")
@EditedEntityContainer("productDc")
public class ProductEdit extends StandardEditor<Product> {
	private static final Logger log = LoggerFactory.getLogger(ProductEdit.class);

	@Autowired
	private Notifications notifications;

	@Autowired
	private EntityComboBox<ProductType> belongedProductTypeField;

	@Autowired
	private EntityComboBox<ProdCatGroupType> prodCatGroupTypeField;
	@Autowired
	private TextField<String> productNameField;

	@Autowired
	private TextField<String> pageUrlField;

	@Subscribe("belongedProductTypeField")
	public void onBelongedProductTypeFieldValueChange(HasValue.ValueChangeEvent<ProductType> event) {
		ProductType selectedProductType = event.getValue();

		if(selectedProductType != null) {
			ProductCategory belongedProdCat = selectedProductType.getBelongedProductCategory();

			if(belongedProdCat != null){
				log.debug("belongedProdCat Name: "+ belongedProdCat.getProductCategoryName());
				ProdCatGroupName  prodCatGroupName= belongedProdCat.getProdCatGroupName();

				if(prodCatGroupName!=null){
					List<ProdCatGroupType> groupTypes =prodCatGroupName.getGroupTypes();
					prodCatGroupTypeField.setOptionsList(groupTypes);
					prodCatGroupTypeField.setRequired(true);
				}
			}
		}

	}

//	@Install(to = "prodCatGroupTypeField", subject = "validator")
//	private void prodCatGroupTypeFieldValidator(ProdCatGroupType value) {
//		log.debug("calling ProdCatGroupType Field Validator, value is: "+ value);
//		log.debug("belongedProductTypeField value is: "+ belongedProductTypeField.getValue());
//
//
//		if(belongedProductTypeField.getValue()!=null && value ==null ){
//			log.debug("display notification window for validation error...");
//			notifications.create(Notifications.NotificationType.WARNING).withCaption("Product Category Group Type is empty.")
//					.show();
//		}
//		//throw ValidationException
//
//	}

	@Subscribe
	public void onInitEntity(InitEntityEvent<Product> event) {
		Product product = event.getEntity();
		product.setSortOrder(100);

		prodCatGroupTypeField.setOptionsList(new ArrayList<ProdCatGroupType>());
	}

//	@Subscribe("windowCommitAndClose")
//	public void onWindowCommitAndClose(Action.ActionPerformedEvent event) {
//
//		log.debug("Submit Button clicked..");
//
//		if(!belongedProductTypeField.isEmpty() && prodCatGroupTypeField.isEmpty() ){
//			notifications.create(Notifications.NotificationType.WARNING).withCaption("Product Category Group Type is empty.")
//					.show();
//
//		}
//
//	}

	@Subscribe
	public void onBeforeCommitChanges(BeforeCommitChangesEvent event) {
		if(!belongedProductTypeField.isEmpty() && prodCatGroupTypeField.isEmpty() ){

			ProductType productType = belongedProductTypeField.getValue();

			if((productType != null ? productType.getBelongedProductCategory().getProdCatGroupName() : null) !=null){
				notifications.create(Notifications.NotificationType.WARNING).withCaption("Product Category Group Type is empty.")
						.show();

				event.preventCommit();
			}
		}
	}

	@Subscribe("productNameField")
	public void onProductNameFieldValueChange(HasValue.ValueChangeEvent<String> event) {
		pageUrlField.setValue(AppUtils.convertNameToPath(event.getValue()));
	}
	
}