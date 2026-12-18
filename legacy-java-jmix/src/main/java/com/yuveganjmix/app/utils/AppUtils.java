package com.yuveganjmix.app.utils;

import java.io.BufferedInputStream;
import java.io.InputStream;
import java.net.MalformedURLException;
import java.net.URI;
import java.net.URL;
import java.net.HttpURLConnection;
import java.text.Normalizer;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Calendar;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.TimeZone;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;

import org.jsoup.Jsoup;
import org.jsoup.nodes.Document;
import org.jsoup.nodes.Element;
import org.jsoup.select.Elements;
import org.slf4j.Logger;
import org.springframework.util.StringUtils;

public class AppUtils {
	private static final Logger log = org.slf4j.LoggerFactory.getLogger(AppUtils.class);

	private static final String DatePattern = "\\d{4}-\\d{2}-\\d{2}";
	public static final String ModTimeString="article:modified_time\" content=\"";

	public static String convertNameToPath(String name){

		name = name.replaceAll("&", "and");

		name = Normalizer.normalize(name, Normalizer.Form.NFD).replaceAll("[^\\p{ASCII}]", "");
		name = name.replaceAll("[^a-zA-Z0-9-\\s]+", "");

		//in case name contains chinese characters, do -, trim start and end
		name = name.trim();

		name = name.replace(" ", "-").toLowerCase();

		return name;
	}

	public static String getUrlDisplayName(String url){
		String result = "\uD83C\uDF10";

		if(StringUtils.hasText(url)){
			try{
				URI uri = new URI(url);
				String domain = uri.getHost();

				if (domain != null) {
					// Remove any leading "www." prefix
					result = domain.startsWith("www.") ? domain.substring(4) : domain;

                    if(domain.contains("maps.app.goo.gl")){
                         result ="google.com";
                    }

					//remove sub domain info such as nl-nl.facebook.com ?? not done

				}
			}catch (Exception e){
				log.error("in AppUtil.getUrlDisplayName() method, when convert url to domain name, exception is:  "+ e.getMessage());
				result = "";
			}

		}

		return result;
	}

	//Usage: param is AppConstEnum.Date.getId() or AppConstEnum.DateTime.getId()
	public static String getCurrentDateTime(String dateTimePattern){
		SimpleDateFormat sdf = new SimpleDateFormat(dateTimePattern);
		Calendar calendar = Calendar.getInstance(TimeZone.getTimeZone("UTC"));

		return sdf.format(calendar.getTime());
	}

	public static String getUpdatedDateString(String htmlContent) {
		Pattern pattern = Pattern.compile(ModTimeString + DatePattern);
		Matcher matcher = pattern.matcher(htmlContent);

		String dateInString  = "";
		if (matcher.find()) {
			dateInString = matcher.group().replaceAll(ModTimeString, "");
		}

		return dateInString;
	}

	public static String readFileAsString(String filePath) throws IOException {
		try {
			byte[] encodedBytes = Files.readAllBytes(Path.of(filePath));
			return new String(encodedBytes, StandardCharsets.UTF_8);
		}catch (IOException e){
			log.info("no such file in production dir: "+filePath);
			return " ";
		}
	}

	public static List<String> extractSocialMediaUrls(String inputUrl) {
		log.debug("in extractSocialMediaUrls() method, input url is: " + inputUrl);
		List<String> result  = new ArrayList<>();

//		InputStream httpIn = null;
//
//		final int timeoutInMillis = 20000; //20 seconds

		if(!isSocialMediaUrl(getDomainName(inputUrl))){
			result = processSocialUrls(getWebPageContent(inputUrl));
//			try {
//				URL url = new URL(inputUrl);
//
//				HttpURLConnection connection = (HttpURLConnection) url.openConnection();
//				connection.setConnectTimeout(timeoutInMillis);
//				connection.setReadTimeout(timeoutInMillis);
//
//				connection.setRequestMethod("GET");
//				connection.setRequestProperty("User-Agent", "Mozilla/5.0 (Windows; U; Windows NT 6.0; en-US; rv:1.9.1.2) Gecko/20090729 Firefox/3.5.2 (.NET CLR 3.5.30729)");
//
//
//				Map<String, List<String>> headers = connection.getHeaderFields();
////				log.debug("Java Connection Request headers:");
////				headers.forEach((key, value) -> {
////					log.debug(key + ": " + value);
////				});
//
//				httpIn = new BufferedInputStream(connection.getInputStream());
//
//				String content = new String(httpIn.readAllBytes());
//
//				//log.debug("read the web page content: "+ content);
//
//				result = processSocialUrls(content);
//
//			}catch (MalformedURLException mue) {
//				log.error("Malformed exception: "+ mue.getMessage() );
//			}
//			catch (  IOException e) {
//			    log.error("Web request url exception: "+ e.getMessage());
//			}
		}

		return result;
	}

	public static String getWebPageContent(String inputUrl){
		InputStream httpIn = null;
		final int timeoutInMillis = 20000; //20 seconds
		String result = "";

		try {
			URL url = new URL(inputUrl);

			HttpURLConnection connection = (HttpURLConnection) url.openConnection();
			connection.setConnectTimeout(timeoutInMillis);
			connection.setReadTimeout(timeoutInMillis);

			connection.setRequestMethod("GET");
			connection.setRequestProperty("User-Agent", "Mozilla/5.0 (Windows; U; Windows NT 6.0; en-US; rv:1.9.1.2) Gecko/20090729 Firefox/3.5.2 (.NET CLR 3.5.30729)");

			Map<String, List<String>> headers = connection.getHeaderFields();
			//				log.debug("Java Connection Request headers:");
			//				headers.forEach((key, value) -> {
			//					log.debug(key + ": " + value);
			//				});

			httpIn = new BufferedInputStream(connection.getInputStream());

			result = new String(httpIn.readAllBytes());

			//log.debug("read the web page content: "+ content);


		}catch (MalformedURLException mue) {
			log.error("Malformed exception: "+ mue.getMessage() );
		}
		catch (  IOException e) {
			log.error("Web request url exception: "+ e.getMessage(), e);
		}

		return result;
	}

	public static String getPageTitle(String htmlContent){
		String title="";

		if(!StringUtils.hasText(htmlContent)){
			return title;
		}

		Document doc = Jsoup.parse(htmlContent);
		//log.debug("input html content is: "+ htmlContent);

		title = doc.title();

		return title;
	}

	public static List<String>  processSocialUrls(String htmlContent){
		List<String> result  = new ArrayList<>();

		if(!StringUtils.hasText(htmlContent)){
			return result;
		}

		Document doc = Jsoup.parse(htmlContent);
		//log.debug("input html content is: "+ htmlContent);

		Elements links = doc.select("a[href]");
		log.debug("links in html number is: "+ links.size());
//		for(Element link: links){
//			log.debug("link on page: "+ link.attr("abs:href"));
//		}

		for(int i = 0; i<AppConstEnum.getSocialDomainList().size(); i++){
			//in case read something like: https://scontent-ord5-1.cdninstagram.com/v/t51.29350-15/379574023_222099164200203_4727885163269354647_n.jpg
			//another case: share on social media: https://twitter.com/intent/tweet?text=Ethical+Vegan+Directory+and+Community&url=https%3A%2F%2Fwww.ethicalglobe.com
			String socialDomain = AppConstEnum.getSocialDomainList().get(i).getId();
			Element socialUrlLink = doc.select("a[href*="+"'"+socialDomain+"'"+
							"]:not(a[href$='.jpg'], a[href$='.png'], a[href*='=http'], a[href*='+http'])" )
					.first();

			log.debug("in for loop, social domain: "+ socialDomain);
			log.debug("social url link: "+ socialUrlLink);


			if(socialUrlLink != null){
				String socialUrl = socialUrlLink.attr("abs:href");

				if (!socialUrl.isEmpty()) {

//					int questionMarkIndex = socialUrl.indexOf('?');
//					if(questionMarkIndex != -1) {
//						socialUrl = socialUrl.substring(0, questionMarkIndex);
//					}

					//because some facebook profile use: https://www.facebook.com/profile.php?id=100089357313657

					result.add(socialUrl);
					log.debug("social url: "+ socialUrl + " added.");

					//bug here; i should be used; use result size
					if(result.size()==3){
						break;
					}
				}
			}
		}

		return result;
	}

	private static Map<String, String>  setupBraveUnbuntuHeaders() {
		Map<String, String> headers = new HashMap<>();

		// User-Agent for Brave on Ubuntu 22.04
		headers.put("User-Agent", "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/103.0.0.0 Safari/537.36");

		// Accept-Language for en-US
		headers.put("Accept-Language", "en-US,en;q=0.9");

		// Other common headers
		headers.put("Accept", "text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8");
		headers.put("Accept-Encoding", "gzip, deflate, br");

		//don't track
		headers.put("DNT", "1");

		headers.put("Upgrade-Insecure-Requests", "1");

		headers.put("Sec-Fetch-Dest", "document");
		headers.put("Sec-Fetch-Mode", "navigate");
		headers.put("Sec-Fetch-Site", "none");
		headers.put("Sec-Fetch-User", "?1");

		//"1", it explicitly informs Google servers that the request originated from a regular web page load context,
		// as opposed to somewhere else like a service worker. This helps Google determine appropriate handling of the response contents.
		headers.put("SEC-GPC", "1");

		//It identifies the version of the platform (OS + browser bundle) for Chrome browsers.
		//The value "6.2.0" indicates the platform version is 6.2.0.
		//This could refer to a specific version of Chrome running on Windows, macOS, Linux, Android etc.
		headers.put("SEC-CH-UA-PLATFORM-VERSION ", "6.2.0");
		headers.put("SEC-CH-UA-PLATFORM", "Linux");
		headers.put("SEC-CH-UA-MODEL", "");
		headers.put("SEC-CH-UA-MOBILE", "?0");
		headers.put("SEC-CH-UA", "\"Chromium\";v=\"116\", \"Not)A;Brand\";v=\"24\", \"Brave\";v=\"116\"");
		headers.put(" Referer", "");


		return headers;
	}

	public static boolean isSocialMediaUrl(String domainHost){

		return domainHost != null && AppConstEnum.fromId(domainHost) != null;
	}

	public static String getDomainName(String inputUrl){
		String urlHost = "";
		try {
			URL url = new URL(inputUrl);
			urlHost = url.getHost();

			if(urlHost == null || urlHost.isBlank()){
				throw new RuntimeException("url host is null or blank for input url: "+ inputUrl);
			}

			if(urlHost.contains("www.")){
				urlHost = urlHost.replace("www.", "");
			}

		}catch (MalformedURLException e) {
			log.error("Url convert error, input url is: "+ inputUrl);
		}

		return urlHost;
	}
}
