package com.yuveganjmix.screen.org;

import io.jmix.ui.screen.*;
import com.yuveganjmix.entity.Org;

@UiController("Org.browse")
@UiDescriptor("org-browse.xml")
@LookupComponent("orgsTable")
public class OrgBrowse extends StandardLookup<Org> {
}