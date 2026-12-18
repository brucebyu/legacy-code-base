package com.yuveganjmix.screen.relatedinfourltopsubject;

import org.springframework.beans.factory.annotation.Autowired;

import io.jmix.core.Messages;
import io.jmix.ui.Notifications;
import io.jmix.ui.component.EntityComboBox;
import io.jmix.ui.screen.*;
import com.yuveganjmix.entity.RelatedInfoUrlTopSubject;
import com.yuveganjmix.entity.TopLevelSubject;

@UiController("RelatedInfoUrlTopSubject.edit")
@UiDescriptor("related-info-url-top-subject-edit.xml")
@EditedEntityContainer("relatedInfoUrlTopSubjectDc")
public class RelatedInfoUrlTopSubjectEdit extends StandardEditor<RelatedInfoUrlTopSubject> {
	@Autowired
	private EntityComboBox<TopLevelSubject>belongedSubjectField;
	@Autowired
	private Messages messages;

	@Autowired
	private Notifications notifications;
	@Subscribe
	public void onBeforeCommitChanges(BeforeCommitChangesEvent event) {
		if(belongedSubjectField.getValue() == null){
			String errorMessage = messages.getMessage("com.yuveganjmix.screen.validation/emptyFieldInvalid");
			errorMessage = errorMessage.replace("{0}", messages.getMessage("com.yuveganjmix.entity/RelatedInfoUrlTopSubject.belongedTopSubject"));
			notifications.create(Notifications.NotificationType.WARNING).withCaption(errorMessage).show();

			event.preventCommit();
		}
	}

	@Subscribe
	public void onInitEntity(InitEntityEvent<RelatedInfoUrlTopSubject> event) {
		event.getEntity().setSorOrder(100);
	}
	
	
}