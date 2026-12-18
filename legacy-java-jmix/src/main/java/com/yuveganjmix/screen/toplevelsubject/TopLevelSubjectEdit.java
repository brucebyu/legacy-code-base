package com.yuveganjmix.screen.toplevelsubject;

import io.jmix.ui.screen.*;
import com.yuveganjmix.entity.TopLevelSubject;

@UiController("TopLevelSubject.edit")
@UiDescriptor("top-level-subject-edit.xml")
@EditedEntityContainer("topLevelSubjectDc")
public class TopLevelSubjectEdit extends StandardEditor<TopLevelSubject> {
}