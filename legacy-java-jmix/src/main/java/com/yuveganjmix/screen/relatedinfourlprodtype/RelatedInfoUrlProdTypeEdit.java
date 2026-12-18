package com.yuveganjmix.screen.relatedinfourlprodtype;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;

import io.jmix.core.Messages;
import io.jmix.ui.Notifications;
import io.jmix.ui.component.EntityComboBox;
import io.jmix.ui.component.EntityPicker;
import io.jmix.ui.model.CollectionContainer;
import io.jmix.ui.model.CollectionLoader;
import io.jmix.ui.screen.*;

import com.yuveganjmix.entity.PageSubTitle;
import com.yuveganjmix.entity.ProdTypeUse;
import com.yuveganjmix.entity.ProductType;
import com.yuveganjmix.entity.RelatedInfoUrlProdType;
import com.yuveganjmix.entity.RelatedInfoUrlType;
import com.yuveganjmix.entity.TopLevelSubject;

@UiController("RelatedInfoUrlProdType.edit")
@UiDescriptor("related-info-url-prod-type-edit.xml")
@EditedEntityContainer("relatedInfoUrlProdTypeDc")
public class RelatedInfoUrlProdTypeEdit extends StandardEditor<RelatedInfoUrlProdType> {

	private static final Logger log = LoggerFactory.getLogger(RelatedInfoUrlProdTypeEdit.class);

	@Autowired
	private EntityComboBox<PageSubTitle> pageSubTitleField;
	@Autowired
	private EntityComboBox<RelatedInfoUrlType>relatedInfoUrlTypeField;

	@Autowired
	private EntityPicker<ProductType> belongedProductTypeField;
	@Autowired
	private Messages messages;

	@Autowired
	private Notifications notifications;

	@Subscribe
	public void onInitEntity(InitEntityEvent<RelatedInfoUrlProdType> event) {
		event.getEntity().setSorOrder(100);
	}

	@Subscribe(id = "pageSubTitlesDl", target = Target.DATA_LOADER)
	public void onPageSubTitlesDlPostLoad(CollectionLoader.PostLoadEvent<PageSubTitle> event) {
		ProductType productType=belongedProductTypeField.getValue();
		if(productType != null && productType.getProdTypeUse() == ProdTypeUse.PRODUCT_TYPE){
			pageSubTitleField.setValue(event.getLoadedEntities().get(0));
		}

	}

	@Subscribe(id = "relatedInfoUrlTypesDl", target = Target.DATA_LOADER)
	public void onRelatedInfoUrlTypesDlPostLoad(CollectionLoader.PostLoadEvent<RelatedInfoUrlType> event) {
		relatedInfoUrlTypeField.setValue(event.getLoadedEntities().get(0));
	}


	@Subscribe
	public void onBeforeCommitChanges(BeforeCommitChangesEvent event) {
		if(belongedProductTypeField.getValue() == null){
			String fieldName = messages.getMessage("com.yuveganjmix.entity/RelatedInfoUrlProdType.belongedProductType");
			String errorMessage = messages.getMessage("com.yuveganjmix.screen.validation/emptyFieldInvalid");

			errorMessage = errorMessage.replace("{0}", fieldName);

			notifications.create(Notifications.NotificationType.WARNING).withCaption(errorMessage).show();

			event.preventCommit();
		}
	}
}