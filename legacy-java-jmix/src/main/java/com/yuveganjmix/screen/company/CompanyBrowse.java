package com.yuveganjmix.screen.company;

import io.jmix.ui.screen.*;
import com.yuveganjmix.entity.Company;

@UiController("Company.browse")
@UiDescriptor("company-browse.xml")
@LookupComponent("companiesTable")
public class CompanyBrowse extends StandardLookup<Company> {
}