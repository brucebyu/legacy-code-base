package com.yuveganjmix.screen.state;

import io.jmix.ui.screen.*;
import com.yuveganjmix.entity.State;

@UiController("State.edit")
@UiDescriptor("state-edit.xml")
@EditedEntityContainer("stateDc")
public class StateEdit extends StandardEditor<State> {

}