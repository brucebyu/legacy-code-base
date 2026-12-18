package com.yuveganjmix.screen.pagesubtitle;

import io.jmix.ui.screen.*;
import com.yuveganjmix.entity.PageSubTitle;

@UiController("PageSubTitle.browse")
@UiDescriptor("page-sub-title-browse.xml")
@LookupComponent("pageSubTitlesTable")
public class PageSubTitleBrowse extends StandardLookup<PageSubTitle> {
}