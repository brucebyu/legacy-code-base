package com.yuveganjmix.screen.orgcat;

import io.jmix.ui.screen.*;
import com.yuveganjmix.entity.OrgCat;

@UiController("OrgCat.edit")
@UiDescriptor("org-cat-edit.xml")
@EditedEntityContainer("orgCatDc")
public class OrgCatEdit extends StandardEditor<OrgCat> {
}