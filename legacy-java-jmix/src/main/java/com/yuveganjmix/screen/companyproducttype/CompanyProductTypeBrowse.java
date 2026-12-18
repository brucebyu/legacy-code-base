package com.yuveganjmix.screen.companyproducttype;

import io.jmix.ui.screen.*;
import com.yuveganjmix.entity.CompanyProductType;

@UiController("CompanyProductType.browse")
@UiDescriptor("company-product-type-browse.xml")
@LookupComponent("companyProductTypesTable")
public class CompanyProductTypeBrowse extends StandardLookup<CompanyProductType> {
}