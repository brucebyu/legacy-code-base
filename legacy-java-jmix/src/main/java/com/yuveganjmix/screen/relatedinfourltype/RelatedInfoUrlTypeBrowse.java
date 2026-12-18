package com.yuveganjmix.screen.relatedinfourltype;

import io.jmix.ui.screen.*;
import com.yuveganjmix.entity.RelatedInfoUrlType;

@UiController("RelatedInfoUrlType.browse")
@UiDescriptor("related-info-url-type-browse.xml")
@LookupComponent("relatedInfoUrlTypesTable")
public class RelatedInfoUrlTypeBrowse extends StandardLookup<RelatedInfoUrlType> {
}