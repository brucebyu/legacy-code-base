package com.yuveganjmix.screen.storecarryproduct;

import java.net.MalformedURLException;
import java.net.URISyntaxException;
import java.net.URL;

import org.slf4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;

import io.jmix.core.DataManager;
import io.jmix.core.Messages;
import io.jmix.ui.Notifications;
import io.jmix.ui.component.EntityPicker;
import io.jmix.ui.component.HasValue;
import io.jmix.ui.component.TextField;
import io.jmix.ui.component.TextInputField;
import io.jmix.ui.component.ValidationException;
import io.jmix.ui.screen.*;
import com.yuveganjmix.entity.Store;
import com.yuveganjmix.entity.StoreCarryProduct;
import com.yuveganjmix.entity.StoreMultiUrlAndShortName;

@UiController("StoreCarryProduct.edit")
@UiDescriptor("store-carry-product-edit.xml")
@EditedEntityContainer("storeCarryProductDc")
public class StoreCarryProductEdit extends StandardEditor<StoreCarryProduct> {

	@Autowired
	private Messages messages;

	@Autowired
	private DataManager dataManager;

	@Autowired
	protected EntityPicker<StoreMultiUrlAndShortName> storeMultiUrlAndShortNameField;

	@Autowired
	protected TextField<Integer> storeSellUrlOrderField;

	@Autowired
	protected EntityPicker<Store> storeField;

	@Autowired
	private Notifications notifications;

	private static final Logger log = org.slf4j.LoggerFactory.getLogger(StoreCarryProductEdit.class);


	@Subscribe("storeSellUrlField")
	public void onStoreSellUrlFieldTextChange(TextInputField.TextChangeEvent event) {
		String inputChange = event.getText();
		URL url = null;

		if(!inputChange.isBlank()){
			try{
				url = new URL(inputChange);

				String urlHost = url.getHost();

				if(urlHost == null || urlHost.isBlank()){
					notifyError(messages.getMessage("com.yuveganjmix.screen.validation/storeSellUrlHostInputInvalid"), inputChange );
					return;
				}

				if(urlHost.contains("www.")){
					urlHost = urlHost.replace("www.", "");
				}
				//handle etsy different country domain schema
				if(urlHost.contains("etsy.com")){
					String urlParam = inputChange.split("//")[1];

					log.debug("urlParam is: "+ urlParam);
					String countryCode = urlParam.split("/")[1];
					urlHost = urlHost + "/"+countryCode;
				}

				log.debug("new domain is: "+ urlHost);

				StoreMultiUrlAndShortName storeShortName = dataManager.load(StoreMultiUrlAndShortName.class)
						.query("select s from StoreMultiUrlAndShortName s where s.urlDomain = :domain ")
						.parameter("domain", urlHost).one();

				storeMultiUrlAndShortNameField.setValue(storeShortName);
				storeSellUrlOrderField.setValue(storeShortName.getDefaultSortOrder());

				Integer storeId = storeShortName.getStore().getId();

				Store store = dataManager.load(Store.class)
						.query("select s from Store s where s.id = :storeId")
						.parameter("storeId", storeId).one(); //throw IllegalStateException if no one found

				storeField.setValue(store);

			} catch (MalformedURLException  e) {
				notifyError(messages.getMessage("com.yuveganjmix.screen.validation/storeSellUrlFormatInputInvalid"),inputChange);
			} catch(IllegalStateException e){
				notifyError(messages.getMessage("com.yuveganjmix.screen.validation/storeSellUrlNotMatchDatabase"), inputChange);
			}
		}else {
			storeMultiUrlAndShortNameField.setValue(null);
			storeField.setValue(null);
			storeSellUrlOrderField.setValue(null);
		}
	}

	public void notifyError(String errorMessage, String input){
		notifications.create(Notifications.NotificationType.WARNING).withCaption(errorMessage + ": " + input).show();

		input = (input.length()<150) ? input: input.substring(0, 150);
		log.error(errorMessage + ": "+ input);
	}

//	@Install(to = "storeSellUrlField", subject = "validator")
//	private void storeSellUrlFieldValidator(String value) {
//		log.info("calling url validator");
//		if(value != null && !value.isBlank()){
//			try{
//				new URL(value).toURI();
//			} catch (MalformedURLException | URISyntaxException  e) {
//				notifications.create(Notifications.NotificationType.ERROR).withCaption("Store sell url input is not valid").show();
//				//throw new ValidationException("Store sell url input is not valid.");
//			}
//		}
//	}
	
	
}