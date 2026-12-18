package com.yuveganjmix.screen.store;

import io.jmix.ui.screen.*;
import com.yuveganjmix.entity.Store;

@UiController("Store.browse")
@UiDescriptor("store-browse.xml")
@LookupComponent("storesTable")
public class StoreBrowse extends StandardLookup<Store> {
}