package com.yuveganjmix.screen.store;

import java.util.List;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;

import io.jmix.core.DataManager;
import io.jmix.ui.component.EntityComboBox;
import io.jmix.ui.component.HasValue;
import io.jmix.ui.component.TextField;
import io.jmix.ui.screen.*;

import com.yuveganjmix.app.utils.AppUtils;
import com.yuveganjmix.entity.City;
import com.yuveganjmix.entity.CompanyStatus;
import com.yuveganjmix.entity.Country;
import com.yuveganjmix.entity.State;
import com.yuveganjmix.entity.Store;

@UiController("Store.edit")
@UiDescriptor("store-edit.xml")
@EditedEntityContainer("storeDc")
public class StoreEdit extends StandardEditor<Store> {
	@Autowired
	private DataManager dataManager;
	@Autowired
	protected EntityComboBox<State> locationStateField;

	@Autowired
	protected EntityComboBox<City> locationCityField;

	private static final Logger log = LoggerFactory.getLogger(StoreEdit.class);
	@Autowired
	private TextField<String> pageUrlField;

	@Subscribe
	public void onInitEntity1(InitEntityEvent<Store> event) {
		if(event.getEntity().getNotes() == null || event.getEntity().getNotes().isBlank() ) {
			event.getEntity().setNotes("no");
		}
	}

	@Subscribe("storeNameField")
	public void onStoreNameFieldValueChange(HasValue.ValueChangeEvent<String> event) {
		pageUrlField.setValue(AppUtils.convertNameToPath(event.getValue()));
	}

	@Subscribe("locationCountryField")
	public void onLocationCountryFieldValueChange(HasValue.ValueChangeEvent<Country> event) {
		Country selectedCountry = event.getValue();
		if(selectedCountry != null){
			log.info("selected country is: " + selectedCountry.getName());

			List<State> countryStates = dataManager.load(State.class).query("select e from State e where e.countryId = :selectedCountry")
					.parameter("selectedCountry", selectedCountry).list();

			locationStateField.setOptionsList(countryStates);
		}else {
			locationStateField.setValue(null);
		}

	}

	@Subscribe("locationStateField")
	public void onLocationStateFieldValueChange(HasValue.ValueChangeEvent<State> event) {
		State selectedState = event.getValue();

		if(selectedState == null){
			locationCityField.setValue(null);
		}else {
			List<City> stateCities = dataManager.load(City.class).query("select c from City c where c.stateId = :selectedState")
					.parameter("selectedState", selectedState).list();

			locationCityField.setOptionsList(stateCities);
		}
	}

		@Subscribe
		public void onInitEntity(InitEntityEvent<Store> event) {
			event.getEntity().setSortOrder((short)1000);
			event.getEntity().setStoreStatus(CompanyStatus.ACTIVE);
		}

	}