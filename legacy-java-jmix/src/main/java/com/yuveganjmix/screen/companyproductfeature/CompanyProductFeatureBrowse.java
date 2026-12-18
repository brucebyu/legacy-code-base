package com.yuveganjmix.screen.companyproductfeature;

import io.jmix.ui.screen.*;
import com.yuveganjmix.entity.CompanyProductFeature;

@UiController("CompanyProductFeature.browse")
@UiDescriptor("company-product-feature-browse.xml")
@LookupComponent("companyProductFeaturesTable")
public class CompanyProductFeatureBrowse extends StandardLookup<CompanyProductFeature> {
}