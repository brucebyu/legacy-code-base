package com.yuveganjmix.screen.relatedinfourlprodcat;

import org.springframework.beans.factory.annotation.Autowired;

import io.jmix.core.Messages;
import io.jmix.ui.Notifications;
import io.jmix.ui.component.EntityPicker;
import io.jmix.ui.screen.*;

import com.yuveganjmix.entity.ProductCategory;
import com.yuveganjmix.entity.ProductType;
import com.yuveganjmix.entity.RelatedInfoUrlProdCat;

@UiController("RelatedInfoUrlProdCat.edit")
@UiDescriptor("related-info-url-prod-cat-edit.xml")
@EditedEntityContainer("relatedInfoUrlProdCatDc")
public class RelatedInfoUrlProdCatEdit extends StandardEditor<RelatedInfoUrlProdCat> {
	@Autowired
	private Messages messages;

	@Autowired
	private Notifications notifications;

	@Autowired
	private EntityPicker<ProductCategory> belongedProdCatField;

	@Subscribe
	public void onBeforeCommitChanges(BeforeCommitChangesEvent event) {
		if(belongedProdCatField.getValue() == null){
			String fieldName = messages.getMessage("com.yuveganjmix.entity/RelatedInfoUrlProdCat.belongedProdCat");
			String errorMessage = messages.getMessage("com.yuveganjmix.screen.validation/emptyFieldInvalid");

			errorMessage = errorMessage.replace("{0}", fieldName);

			notifications.create(Notifications.NotificationType.WARNING).withPosition(Notifications.Position.MIDDLE_CENTER).withCaption(errorMessage).show();

			event.preventCommit();
		}
	}

	@Subscribe
	public void onInitEntity(InitEntityEvent<RelatedInfoUrlProdCat> event) {
		event.getEntity().setSorOrder(1000);
	}

	
}