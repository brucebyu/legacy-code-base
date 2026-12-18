package com.yuveganjmix.screen.sitegenlog;

import io.jmix.ui.screen.*;
import com.yuveganjmix.entity.SiteGenLog;

@UiController("SiteGenLog.browse")
@UiDescriptor("site-gen-log-browse.xml")
@LookupComponent("siteGenLogsTable")
public class SiteGenLogBrowse extends StandardLookup<SiteGenLog> {
}