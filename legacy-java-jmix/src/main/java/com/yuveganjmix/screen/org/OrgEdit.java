package com.yuveganjmix.screen.org;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;

import io.jmix.core.DataManager;
import io.jmix.ui.component.EntityComboBox;
import io.jmix.ui.component.HasValue;
import io.jmix.ui.screen.*;

import com.yuveganjmix.entity.City;
import com.yuveganjmix.entity.CompanyStatus;
import com.yuveganjmix.entity.Country;
import com.yuveganjmix.entity.Org;
import com.yuveganjmix.entity.State;

@UiController("Org.edit")
@UiDescriptor("org-edit.xml")
@EditedEntityContainer("orgDc")
public class OrgEdit extends StandardEditor<Org> {
	@Autowired
	private DataManager dataManager;
	@Autowired
	protected EntityComboBox<State> locationStateField;

	@Autowired
	protected EntityComboBox<City> locationCityField;

	@Subscribe("locationCountryField")
	public void onLocationCountryFieldValueChange(HasValue.ValueChangeEvent<Country> event) {
		Country selectedCountry = event.getValue();
		if(selectedCountry != null){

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
	public void onInitEntity(InitEntityEvent<Org> event) {
		event.getEntity().setOrgStatus(CompanyStatus.ACTIVE);
		event.getEntity().setSortOrder((short) 100);
	}
}