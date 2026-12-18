package com.yuveganjmix.screen.continent;

import io.jmix.ui.screen.*;
import com.yuveganjmix.entity.Continent;

@UiController("Continent.browse")
@UiDescriptor("continent-browse.xml")
@LookupComponent("continentsTable")
public class ContinentBrowse extends StandardLookup<Continent> {
}