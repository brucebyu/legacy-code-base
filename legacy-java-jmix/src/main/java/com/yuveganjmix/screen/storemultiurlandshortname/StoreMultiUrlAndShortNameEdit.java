package com.yuveganjmix.screen.storemultiurlandshortname;

import io.jmix.ui.screen.*;
import com.yuveganjmix.entity.StoreMultiUrlAndShortName;

@UiController("StoreMultiUrlAndShortName.edit")
@UiDescriptor("store-multi-url-and-short-name-edit.xml")
@EditedEntityContainer("storeMultiUrlAndShortNameDc")
public class StoreMultiUrlAndShortNameEdit extends StandardEditor<StoreMultiUrlAndShortName> {
	@Subscribe
	public void onInitEntity(InitEntityEvent<StoreMultiUrlAndShortName> event) {
		event.getEntity().setDefaultSortOrder(1000);
	}
}