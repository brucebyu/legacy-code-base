package com.yuveganjmix.app.utils;

import static org.junit.jupiter.api.Assertions.*;

import java.util.regex.Matcher;
import java.util.regex.Pattern;

import org.junit.jupiter.api.Test;
import org.slf4j.Logger;

class AppUtilsTest {
	private static final Logger log = org.slf4j.LoggerFactory.getLogger(AppUtilsTest.class);

	@Test
	void convertNameToPath() {
	}

	@Test
	void getUrlDisplayName() {
	}

	@Test
	void getCurrentDateTime() {
		String testStr = "dfdfd dfd dfdfd fdfdfd modified_time\" content=\"2023-08-22T00:00:00+00:00\""
				+ "\n<meta itemprop=\"thumbnailUrl\" content=\"https://yuveganlife.com/images/logo-with-name-green.png\" />\n";
		int posModTime = testStr.indexOf("modified_time\" content=\"");
		log.debug("the character at position of posModeTime is: "+ testStr.charAt(posModTime));

		String regexPattern = "\\d{4}-\\d{2}-\\d{2}";
		Pattern pattern = Pattern.compile(regexPattern);
		Matcher matcher = pattern.matcher(testStr);
		String dateHolder="0000-00-00";

		String modTimeString="article:modified_time\" content=\"";

		String dateInString  = "";
		if (matcher.find()) {
			dateInString = matcher.group();

			if(!testStr.contains(modTimeString + dateInString)){
				throw new RuntimeException("no modified time date in html meta data tag!"+ modTimeString+dateInString);
			}

		}
		log.debug("date in string is: "+ dateInString);

		String modifiedString = matcher.replaceFirst(dateHolder);
		log.debug("modified string is: "+ modifiedString);
	}
}