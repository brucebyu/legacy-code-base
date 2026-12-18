package com.yuveganjmix.screen.prodcatgroupname;

import io.jmix.ui.screen.*;
import com.yuveganjmix.entity.ProdCatGroupName;

@UiController("ProdCatGroupName.browse")
@UiDescriptor("prod-cat-group-name-browse.xml")
@LookupComponent("prodCatGroupNamesTable")
public class ProdCatGroupNameBrowse extends StandardLookup<ProdCatGroupName> {
}