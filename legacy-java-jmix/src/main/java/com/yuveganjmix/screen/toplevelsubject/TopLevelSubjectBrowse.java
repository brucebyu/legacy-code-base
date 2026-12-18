package com.yuveganjmix.screen.toplevelsubject;

import io.jmix.ui.screen.*;
import com.yuveganjmix.entity.TopLevelSubject;

@UiController("TopLevelSubject.browse")
@UiDescriptor("top-level-subject-browse.xml")
@LookupComponent("topLevelSubjectsTable")
public class TopLevelSubjectBrowse extends StandardLookup<TopLevelSubject> {
}