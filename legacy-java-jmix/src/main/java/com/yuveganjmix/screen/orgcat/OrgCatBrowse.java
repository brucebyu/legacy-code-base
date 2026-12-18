package com.yuveganjmix.screen.orgcat;

import io.jmix.ui.screen.*;
import com.yuveganjmix.entity.OrgCat;

@UiController("OrgCat.browse")
@UiDescriptor("org-cat-browse.xml")
@LookupComponent("orgCatsTable")
public class OrgCatBrowse extends StandardLookup<OrgCat> {
}