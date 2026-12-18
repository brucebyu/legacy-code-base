package com.yuveganjmix.screen.relatedinfourlprodfeature;

import org.springframework.beans.factory.annotation.Autowired;

import io.jmix.core.Messages;
import io.jmix.ui.Notifications;
import io.jmix.ui.component.EntityComboBox;
import io.jmix.ui.component.EntityPicker;
import io.jmix.ui.model.CollectionLoader;
import io.jmix.ui.screen.*;

import com.yuveganjmix.entity.PageSubTitle;
import com.yuveganjmix.entity.ProductFeature;
import com.yuveganjmix.entity.RelatedInfoUrlProdFeature;
import com.yuveganjmix.entity.RelatedInfoUrlType;

@UiController("RelatedInfoUrlProdFeature.edit")
@UiDescriptor("related-info-url-prod-feature-edit.xml")
@EditedEntityContainer("relatedInfoUrlProdFeatureDc")
public class RelatedInfoUrlProdFeatureEdit extends StandardEditor<RelatedInfoUrlProdFeature> {
	@Autowired
	private Messages messages;

	@Autowired
	private Notifications notifications;

	//this validation method is not called since the field in xml has a required is true attribute which is called first.
	@Autowired
	private EntityPicker<ProductFeature> belongedProductFeatureField;
	@Autowired
	private EntityComboBox<PageSubTitle> pageSubTitleField;
	@Autowired
	private EntityComboBox<RelatedInfoUrlType> relatedInfoUrlTypeField;

	@Subscribe
	public void onBeforeCommitChanges(BeforeCommitChangesEvent event) {
		if(belongedProductFeatureField.getValue() == null){
			String fieldName = messages.getMessage("com.yuveganjmix.entity/RelatedInfoUrlProdFeature.belongedProductFeature");
			String errorMessage = messages.getMessage("com.yuveganjmix.screen.validation/emptyFieldInvalid");

			errorMessage = errorMessage.replace("{0}", fieldName);

			notifications.create(Notifications.NotificationType.WARNING).withPosition(Notifications.Position.MIDDLE_CENTER).withCaption(errorMessage).show();

			event.preventCommit();
		}
	}

	@Subscribe(id = "pageSubTitlesDl", target = Target.DATA_LOADER)
	public void onPageSubTitlesDlPostLoad(CollectionLoader.PostLoadEvent<PageSubTitle> event) {
		pageSubTitleField.setValue(event.getLoadedEntities().get(0));
	}

	@Subscribe(id = "relatedInfoUrlTypesDl", target = Target.DATA_LOADER)
	public void onRelatedInfoUrlTypesDlPostLoad(CollectionLoader.PostLoadEvent<RelatedInfoUrlType> event) {
		relatedInfoUrlTypeField.setValue(event.getLoadedEntities().get(0));
	}

	@Subscribe
	public void onInitEntity(InitEntityEvent<RelatedInfoUrlProdFeature> event) {
		event.getEntity().setSorOrder(1000);
	}

	
}