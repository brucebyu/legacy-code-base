package com.yuveganjmix.screen.state;

import io.jmix.ui.screen.*;
import com.yuveganjmix.entity.State;

@UiController("State.browse")
@UiDescriptor("state-browse.xml")
@LookupComponent("statesTable")
public class StateBrowse extends StandardLookup<State> {
}