package com.yuveganjmix.screen.company;

import java.util.ArrayList;
import java.util.List;

import org.apache.commons.logging.Log;
import org.slf4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.util.Assert;
import org.springframework.util.StringUtils;

import io.jmix.core.DataManager;
import io.jmix.core.Messages;
import io.jmix.ui.Notifications;
import io.jmix.ui.component.ComboBox;
import io.jmix.ui.component.EntityComboBox;
import io.jmix.ui.component.HasValue;
import io.jmix.ui.component.TextField;
import io.jmix.ui.component.ValidationException;
import io.jmix.ui.screen.*;

import com.yuveganjmix.app.utils.AppUtils;
import com.yuveganjmix.entity.City;
import com.yuveganjmix.entity.Company;
import com.yuveganjmix.entity.CompanyStatus;
import com.yuveganjmix.entity.Country;
import com.yuveganjmix.entity.State;

@UiController("Company.edit")
@UiDescriptor("company-edit.xml")
@EditedEntityContainer("companyDc")
public class CompanyEdit extends StandardEditor<Company> {
	@Autowired
	private Notifications notifications;

	@Autowired
	private Messages messages;

	@Autowired
	private DataManager dataManager;
	@Autowired
	protected EntityComboBox<State> locationStateField;

	@Autowired
	protected EntityComboBox<City> locationCityField;

	@Autowired
	protected ComboBox<CompanyStatus> companyStatusField;

	@Autowired
	protected TextField<String> companyNameField;

	@Autowired
	protected TextField<String> startYearField;


	private static final Logger log = org.slf4j.LoggerFactory.getLogger(CompanyEdit.class);

	@Autowired
	private TextField<String> pageUrlField;

	@Autowired
	private TextField<String> companySocial1Field;

	@Autowired
	private TextField<String> companySocial2Field;

	@Autowired
	private TextField<String> companySocial3Field;

	@Autowired
	private TextField<String> notesField;


	@Autowired
	private TextField<String> companyUrlField;

	@Subscribe("companyNameField")
	public void onCompanyNameFieldValueChange(HasValue.ValueChangeEvent<String> event) {
		pageUrlField.setValue(AppUtils.convertNameToPath(event.getValue()));
	}

	@Subscribe("veganYearField")
	public void onVeganYearFieldValueChange(HasValue.ValueChangeEvent<String> event) {
		String veganYearStr = event.getValue();
		int veganYear = 0;
		if(StringUtils.hasText(veganYearStr)){
			try {
				veganYear = Integer.parseInt(veganYearStr);
			}catch (NumberFormatException e) {
			    //event.getComponent().setValue("");
				event.getComponent().setValue(event.getPrevValue());
				String errorMessage = messages.getMessage("com.yuveganjmix.entity/year.validation.Pattern");
				notifications.create(Notifications.NotificationType.WARNING).withPosition(Notifications.Position.MIDDLE_CENTER).withCaption(errorMessage).show();
			}
		}

		String startYearStr = startYearField.getValue();
		int startYear = 0;
		if(StringUtils.hasText(startYearStr)){
			startYear = Integer.parseInt(startYearStr);
		}

		//Todo: consider closed year should be greater than vegan year


		if(veganYear>0 && (veganYear < startYear) ){
			//event.getComponent().setValue("");
			event.getComponent().setValue(event.getPrevValue());
			throw new ValidationException("Vegan year should be greater than start year!");
		}

	}


    @Subscribe("veganEndYearField")
    public void onVeganEndYearFieldValueChange(HasValue.ValueChangeEvent<String> event) {
        String veganEndYearStr = event.getValue();
        int veganEndYear = 0;
        if(StringUtils.hasText(veganEndYearStr)){
            try {
                veganEndYear = Integer.parseInt(veganEndYearStr);
            }catch (NumberFormatException e) {
                //event.getComponent().setValue("");
                event.getComponent().setValue(event.getPrevValue());
                String errorMessage = messages.getMessage("com.yuveganjmix.entity/year.validation.Pattern");
                notifications.create(Notifications.NotificationType.WARNING).withPosition(Notifications.Position.MIDDLE_CENTER).withCaption(errorMessage).show();
            }
        }

        String startYearStr = startYearField.getValue();
        int startYear = 0;
        if(StringUtils.hasText(startYearStr)){
            startYear = Integer.parseInt(startYearStr);
        }

        //Todo: consider closed year should be greater than vegan year


        if(veganEndYear>0 && (veganEndYear < startYear) ){
            //event.getComponent().setValue("");
            event.getComponent().setValue(event.getPrevValue());
            throw new ValidationException("Vegan end year should be greater than start year!");
        }

    }


	@Subscribe("closedYearField")
	public void onClosedYearFieldValueChange(HasValue.ValueChangeEvent<String> event) {
		String closedYearStr = event.getValue();
		int closedYear =0;
		if(StringUtils.hasText(closedYearStr)){
			try {
				closedYear =  Integer.parseInt(closedYearStr);
			}catch (NumberFormatException e) {
				event.getComponent().setValue(event.getPrevValue());
				String errorMessage = messages.getMessage("com.yuveganjmix.entity/year.validation.Pattern");
				notifications.create(Notifications.NotificationType.WARNING).withPosition(Notifications.Position.MIDDLE_CENTER).withCaption(errorMessage).show();

			}

		}

		String startYearStr = startYearField.getValue();
		int startYear = 0;
		if(StringUtils.hasText(startYearStr)){
			startYear = Integer.parseInt(startYearStr);
		}

		if(closedYear == 0){
			companyStatusField.setValue(CompanyStatus.ACTIVE);
		}else if(closedYear > 0 && closedYear> startYear){
			companyStatusField.setValue(CompanyStatus.CLOSED);
		}else if(closedYear>0 && closedYear < startYear){
			//event.getComponent().setValue("");
			event.getComponent().setValue(event.getPrevValue());
			throw new ValidationException("Closed year should be greater than start year!");
		}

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

	@Subscribe
	public void onInitEntity1(InitEntityEvent<Company> event) {
		if(event.getEntity().getNotes() == null || event.getEntity().getNotes().isBlank() ) {
			event.getEntity().setNotes("no");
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
	public void onInitEntity(InitEntityEvent<Company> event) {
		event.getEntity().setCompanyStatus(CompanyStatus.ACTIVE);
		event.getEntity().setSortOrder((short) 100);//this order is used for service per city, i.e. vegan eats shops' order, don't change
		event.getEntity().setCompanyUrl("https://");

		companyUrlField.setCursorPosition(0);

	}

	@Subscribe("companyUrlField")
	public void onCompanyUrlFieldValueChange(HasValue.ValueChangeEvent<String> event) {
		String newValue = event.getValue();

		//url should be "https://" and more
		if(StringUtils.hasText(newValue) && newValue.length() > 8  && !AppUtils.isSocialMediaUrl(AppUtils.getDomainName(newValue))
				&& !StringUtils.hasText(companyNameField.getValue())){
			String pageContent = AppUtils.getWebPageContent(newValue);
			//log.debug("new org page content is: "+ pageContent);

			if(!StringUtils.hasText(pageContent)){
				return;
			}

			//add page title to company name
			companyNameField.setValue(AppUtils.getPageTitle(pageContent));

			List<String> socialUrls = AppUtils.processSocialUrls(pageContent);

			int socialUrlsSize = socialUrls.size();
			log.debug("social url list size is: "+ socialUrlsSize);
			if (socialUrlsSize > 0) {
				companySocial1Field.setValue(socialUrls.get(0));

				if (socialUrlsSize == 2) {
					companySocial2Field.setValue(socialUrls.get(1));
				} else if (socialUrlsSize == 3) {
					companySocial2Field.setValue(socialUrls.get(1));
					companySocial3Field.setValue(socialUrls.get(2));
				}

			}else {
				String notes = notesField.getValue();
				if(!StringUtils.hasText(notes) || ( StringUtils.hasText(notes) && notes.equals("no"))){
					notesField.setValue("no crawl;");
				}else {
					notesField.setValue("no crawl; "+ notes);
				}
			}
		}


	}
	
	
}