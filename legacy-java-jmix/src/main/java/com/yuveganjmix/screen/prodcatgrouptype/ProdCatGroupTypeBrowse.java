package com.yuveganjmix.screen.prodcatgrouptype;

import io.jmix.ui.screen.*;
import com.yuveganjmix.entity.ProdCatGroupType;

@UiController("ProdCatGroupType.browse")
@UiDescriptor("prod-cat-group-type-browse.xml")
@LookupComponent("prodCatGroupTypesTable")
public class ProdCatGroupTypeBrowse extends StandardLookup<ProdCatGroupType> {
}