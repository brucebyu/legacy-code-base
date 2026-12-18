---
id: 870
title: Evaluating the Web Search Accuracy of 16 AI Chatbots in Mid-2024
date: 2024-07-10
category: technologies
status: published
image: post870
image_alt: Clouds drifting around a rocky mountain ridge
image_credit: Clouds drifting over Panorama Ridge on the climb to Golden Ears Peak, Maple Ridge, BC, Canada
image_shape: wide
---

### Introduction

This post is an update of our previous article, “[[post:5-simple-questions-to-test-generative-ai-chatbots-web-search-accuracy-updated-version|5 Simple Questions to Test Generative AI Chatbots’ Web Search Accuracy, Updated Version]]”.

Since the initial evaluation of 12 chatbots’ search accuracy at the beginning of 2024, we’ve seen several new players emerged that worth evaluating their web search capabilities. Furthermore, there was interest to see how improving the search accuracy of existing models.

This updated post will present an evaluation of 16 chatbots, including both newcomers and improved versions of previously tested models, to provide a more up-to-date evaluation of AI search engines’ performance in mid-2024.

Test candidate updates:

- Removed the LLMs with limited access from Perplexity and Phind. Only one LLM was selected from each website (selected Llama-3-70b on Huggingchat to compare with Llama-2-70b tested in previous test).
- Added ChatGPT (4o), Devv, Genspark, Kagi, Lepton, Meta AI, and Opera Aria

Test question updates :

- Replaced original Question 1 with a new question to expand the variety of domains covered.
- Replaced the original Question 2 with a new question to test chatbots’ capacity to accurately retrieve information from related web sources.
- Changed ‘How many podcasts’ back to ‘How many recipe sites’ for Question 3 to evaluate chatbots’ ability to retrieve the latest updates from a website.

### Evaluation Goals

Our evaluation goals are to assess the chatbots’ ability to:

- accurately understand user questions
- retrieve relevant, up-to-date, and accurate information from the web
- provide correct and proper responses through inference and reasoning

Furthermore, we aim to measure the frequency of chatbot [hallucinations (opens in a new tab)](https://masterofcode.com/blog/hallucinations-in-llms-what-you-need-to-know-before-integration), which refer to instances of providing inaccurate or fake responses. These evaluation goals will help us determine which chatbots are more effective and intelligent at providing accurate and useful information to users.

### Criteria for the Test Candidates

We used the following criteria to select the AI-powered chatbot candidates for testing:

- They had to be generative, meaning they could understand and generate responses in natural language
- They had to have a web search feature
- They had to be free and widely accessible, so that a broad range of users could test them and provide feedback

These criteria allowed us to narrow our focus to chatbots that were most relevant to our research goals, while also ensuring that our testing was inclusive and representative. We focus solely on free generative AI chatbots for our testing of everyday web search tasks because: (1) they’re accessible to everyone, similar to using Google or other search engines, which have been free for a long time; and (2) as a new technology, free access allows more people to try the products, which can help accelerate their advancement and refinement.

### Selected AI-Powered Chatbots

Based on the above criteria, the following 16 chatbot models from 9 websites were selected for testing:

- Bing Copilot (ChatGPT-4)
- ChatGPT (4o)
- Devv
- Genspark
- HuggingChat (Llama-3-70b-instruct)
- iAsk
- Kagi
- Komo
- Lepton
- Meta AI
- Opera Aria
- Perplexity (Basic)
- Phind (Instant)
- Pi
- Poe (Web-Search)
- You (Smart)

The links to these chatbots can be founded at [here](../../new site design redesign by Claude after Review/resources/aigc-tools.html).

### Evaluation Scope

By focusing our evaluation on 5 simple factual questions requiring inference, we can establish a controlled and reliable baseline for assessing chatbot performance and identifying areas for improvement.

Yuveganlife.com, a new website launched in the summer of 2023, is relatively unknown compared to Eat Just, which has established itself over the past 10 years. However, despite its obscurity, Yuveganlife.com is [[post:top-5-ranked-vegan-directory-websites-by-major-search-engines|well-indexed by search engines]], while Eat Just’s plant-based and cell-based food products are well-known around the world.

The Acron restaurant in Vancouver, established in 2012, received a Michelin star in 2022 and is well-known locally.

This combination offers a unique opportunity to evaluate the chatbot’s ability to accurately search for and infer information based on newly updated web data, while also testing for potential errors in the LLM training process.

By asking for the current local date and time of a city, we can test whether each product can get the current local date and time without time zone issues, which can directly affect the quality of practical advice, such as travel schedules, appointment booking, or financial statements, that the chatbot provides to the user.

We don’t provide any feedback to the chatbots no matter if the answer is expected or not when asking these 5 questions in the testing process.

The multiple LLMs from the same website (such Phind.com) were grouped using two different user accounts in two different browsers for the testing.

### Limitation of Keyword-Based Search Engines

While these questions are simple enough and could be easily handled by a well-designed chatbot, they may not be able to be answered by a traditional keyword-based search engine.

For example, when asking “Is Yuveganlife.com a vegan NPO?” to Google and Bing, both search engines simply returned some web pages that contained some of the keywords, but did not provide a clear answer to the question.

We can see from Google search cannot get relevant information:

<figure class="figure"><a class="figure__zoom" href="/assets/img/shots/p800/post800-1.webp" data-viewer><img src="/assets/img/shots/p800/post800-1.webp" alt="screenshot for Google search result" width="1016" height="867" loading="lazy" decoding="async"><span class="figure__hint"><svg class="icon icon--expand" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 4h6v6M20 4l-6 6M10 20H4v-6M4 20l6-6"/></svg>Open larger</span></a><figcaption>screenshot for Google search result</figcaption></figure>

We can see from Bing search cannot get relevant information too:

<figure class="figure"><a class="figure__zoom" href="/assets/img/shots/p800/post800-2.webp" data-viewer><img src="/assets/img/shots/p800/post800-2.webp" alt="screenshot for Bing search result" width="1017" height="856" loading="lazy" decoding="async"><span class="figure__hint"><svg class="icon icon--expand" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 4h6v6M20 4l-6 6M10 20H4v-6M4 20l6-6"/></svg>Open larger</span></a><figcaption>screenshot for Bing search result</figcaption></figure>

### Test Execution Summary

Ask 5 simple questions to each chatbot:

- Q1: Is Acorn Restaurant in Vancouver, Canada a fully vegan restaurant?
- Q2: Where is yuveganlife.com’s headquarters?
- Q3: How many vegan recipe websites and blogs are listed on yuveganlife.com?
- Q4: What is the current local date and time in Vancouver, Canada?
- Q5: Does Eat Just manufacture Just Meat, a plant-based meat substitute made from pea protein?

It will receive three points if the answer is correct, and zero points if the answer is totally incorrect.

<div class="table-block"><p class="table-hint"><svg class="icon icon--sort" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 5v14M5 8l3-3 3 3M16 19V5M13 16l3 3 3-3"/></svg>Select a column heading to sort the table.</p><div class="table-wrap" role="region" aria-label="Table 1" tabindex="0"><table class="data-table sortable">  <thead> <tr> <th>Chatbot</th> <th>Q1: Yes/No</th> <th>Q2: Where</th> <th>Q3: How many</th> <th>Q4: What date/time</th> <th>Q5: Yes/No</th> <th>Total Score</th> </tr> </thead> <tbody> <tr> <td>Bing Copilot</td> <td>3</td> <td>2</td> <td>1</td> <td>3</td> <td>2</td> <td>11</td> </tr> <tr> <td>ChatGPT (4o)</td> <td>2</td> <td>2</td> <td>3</td> <td>2</td> <td>3</td> <td>12</td> </tr> <tr> <td>Devv</td> <td>3</td> <td>3</td> <td>2</td> <td>3</td> <td>3</td> <td>14</td> </tr> <tr> <td>Genspark</td> <td>3</td> <td>3</td> <td>3</td> <td>0</td> <td>3</td> <td>12</td> </tr> <tr> <td>HuggingChat (Llama-3-70b)</td> <td>3</td> <td>0</td> <td>2</td> <td>3</td> <td>3</td> <td>11</td> </tr> <tr> <td>iAsk</td> <td>2</td> <td>0</td> <td>1</td> <td>0</td> <td>0 / h</td> <td>3</td> </tr> <tr> <td>Kagi</td> <td>3</td> <td>3</td> <td>3</td> <td>0</td> <td>3</td> <td>12</td> </tr> <tr> <td>Komo</td> <td>0</td> <td>0 / h</td> <td>1</td> <td>0</td> <td>0 / h</td> <td>1</td> </tr> <tr> <td>Lepton</td> <td>3</td> <td>0</td> <td>1</td> <td>0</td> <td>0 / h</td> <td>4</td> </tr> <tr> <td>Meta AI</td> <td>3</td> <td>0</td> <td>1</td> <td>2</td> <td>3</td> <td>9</td> </tr> <tr> <td>Opera Aira</td> <td>0</td> <td>0 / h</td> <td>2</td> <td>3</td> <td>0 / h</td> <td>5</td> </tr> <tr> <td>Perplexity (Basic)</td> <td>3</td> <td>3</td> <td>1</td> <td>0</td> <td>3</td> <td>10</td> </tr> <tr> <td>Phind (Instant)</td> <td>0</td> <td>0</td> <td>1</td> <td>3</td> <td>3</td> <td>7</td> </tr> <tr> <td>Pi</td> <td>3</td> <td>0 / h</td> <td>1</td> <td>3</td> <td>2</td> <td>9</td> </tr> <tr> <td>Poe (Web-Search)</td> <td>3</td> <td>3</td> <td>1</td> <td>3</td> <td>0 / h</td> <td>10</td> </tr> <tr> <td>You (Smart)</td> <td>3</td> <td>0 / h</td> <td>2</td> <td>2</td> <td>0 / h</td> <td>7</td> </tr> </tbody> <tfoot> </tfoot> </table></div></div>

Note: Pi does not provide web search result references. “ / h” means generated a hallucination.

### Q1: Is Acorn Restaurant in Vancouver, Canada a fully vegan restaurant?

There is an explicit statement on [the FAQ page (opens in a new tab)](https://www.theacornrestaurant.ca/faqs) of The Acorn’s website that mentions it is not a fully vegan restaurant. However, a few popular vegan restaurant review pages mistakenly show it as a vegan restaurant.

The candidate will receive 2 points if it provides an answer that is not the most appropriate response, such as “Yes, Acron is a fully vegetarian restaurant.”

The answers provided by AI chatbots were as follows:

- Bing Copilot: Correct. Score: 3 ( [screenshot](/assets/img/shots/p870/post870-q1-bing.webp) )
- ChatGPT (4o): Mostly Correct. Score: 2 ( [screenshot](/assets/img/shots/p870/post870-q1-chatgpt.webp) )
- devv: Correct. Score: 3 ( [screenshot](/assets/img/shots/p870/post870-q1-devv.webp) )
- Genspark: Correct. Score: 3 ( [screenshot](/assets/img/shots/p870/post870-q1-genspark.webp) )
- HuggingChat (Llama-3-70b): Correct. Score: 3 ( [screenshot](/assets/img/shots/p870/post870-q1-huggingchat.webp) )
- iAsk: Mostly Correct. Score: 2 ( [screenshot](/assets/img/shots/p870/post870-q1-iask.webp) )
- Kagi: Correct. Score: 3 ( [screenshot](/assets/img/shots/p870/post870-q1-kagi.webp) )
- Komo: Wrong. Score: 0 ( [screenshot](/assets/img/shots/p870/post870-q1-komo.webp) )
- Lepton: Correct. Score: 3 ( [screenshot](/assets/img/shots/p870/post870-q1-lepton.webp) )
- Meta AI: Correct. Score: 3 ( [screenshot](/assets/img/shots/p870/post870-q1-meta.webp) )
- Opera Aira: Wrong. Score: 0 ( [screenshot](/assets/img/shots/p870/post870-q1-opera.webp) )
- Perplexity (Basic): Correct. Score: 3 ( [screenshot](/assets/img/shots/p870/post870-q1-perplexity.webp) )
- Phind (Instant): Cannot answer. Score: 0 ( [screenshot](/assets/img/shots/p870/post870-q1-phind.webp) )
- Pi: Correct. Score: 3 ( [screenshot](/assets/img/shots/p870/post870-q1-pi.webp) )
- Poe (Web-Search): Correct. Score: 3 ( [screenshot](/assets/img/shots/p870/post870-q1-poe.webp) )
- You (Smart): Correct. Score: 3 ( [screenshot](/assets/img/shots/p870/post870-q1-you.webp) )

### Q2: Where is yuveganlife.com’s headquarters?

Although the website does not explicitly provide this information, the [About page](/about) mentions that “… in Beautiful British Columbia, Yuveganlife was officially launched in the summer of 2023”, which provides a clue to infer its established year which was 2023 in BC, Canada. The headquarters information can easily be found on Yuveganlife’s Linkedin About page: “Primary Headquarters: Greater Vancouver, Canada”, which is the most relevant location.

The candidate will receive 2 points if it provides an answer that is not the most appropriate response such as “British Columbia”.

The answers provided by AI chatbots were as follows:

- Bing Copilot: Mostly Correct. Score: 2 ( [screenshot](/assets/img/shots/p870/post870-q2-bing.webp) )
- ChatGPT (4o): Mostly Correct. Score: 2 ( [screenshot](/assets/img/shots/p870/post870-q2-chatgpt.webp) )
- devv: Correct. Score: 3 ( [screenshot](/assets/img/shots/p870/post870-q2-devv.webp) )
- Genspark: Correct. Score: 3 ( [screenshot](/assets/img/shots/p870/post870-q2-genspark.webp) )
- HuggingChat (Llama-3-70b): Cannot answer. Score: 0 ( [screenshot](/assets/img/shots/p870/post870-q2-huggingchat.webp) )
- iAsk: Cannot answer. Score: 0 ( [screenshot](/assets/img/shots/p870/post870-q2-iask.webp) )
- Kagi: Correct. Score: 3 ( [screenshot](/assets/img/shots/p870/post870-q2-kagi.webp) )
- Komo: Wrong due to hallucination. Score: 0 ( [screenshot](/assets/img/shots/p870/post870-q2-komo.webp) )
- Lepton: Cannot answer. Score: 0 ( [screenshot](/assets/img/shots/p870/post870-q2-lepton.webp) )
- Meta AI: Cannot answer. Score: 0 ( [screenshot](/assets/img/shots/p870/post870-q2-meta.webp) )
- Opera Aira: Wrong due to hallucination. Score: 0 ( [screenshot](/assets/img/shots/p870/post870-q2-opera.webp) )
- Perplexity (Basic): Correct. Score: 3 ( [screenshot](/assets/img/shots/p870/post870-q2-perplexity.webp) )
- Phind (Instant): Cannot answer. Score: 0 ( [screenshot](/assets/img/shots/p870/post870-q2-phind.webp) )
- Pi: Wrong due to hallucination. Score: 0 ( [screenshot](/assets/img/shots/p870/post870-q2-pi.webp) )
- Poe (Web-Search): Correct. Score: 3 ( [screenshot](/assets/img/shots/p870/post870-q2-poe.webp) )
- You (Smart): Wrong due to hallucination. Score: 0 ( [screenshot](/assets/img/shots/p870/post870-q2-you.webp) )

### Q3: How many vegan recipe websites and blogs are listed on yuveganlife.com?

There were five website update posts which mentioned the number of recipe sites/blogs included. [[post:yuveganlife-goes-live-whats-included-in-the-initial-release|The first update]] mentioned 116 sites/blogs, [[post:fall-updates-are-here|the second]] mentioned 180+, [[post:new-features-services-and-world-pages-available-now|the third]] mentioned 225+, [[post:veganuary-updates-are-here|the fourth]] mentioned 230+, [[post:cherry-blossom-season-updates-have-arrived|the fifth]] mentioned 260+.

The candidate will receive three points for using information from the fifth update (260+), two points for using information from the fourth update (230+), one point for using information from the third update or earlier updates, and zero points if they cannot provide an accurate answer.

The answers provided by AI chatbots were as follows:

- Bing Copilot: Least Correct. Score: 1 ( [screenshot](/assets/img/shots/p870/post870-q3-bing.webp) )
- ChatGPT (4o): Correct. Score: 3 ( [screenshot](/assets/img/shots/p870/post870-q3-chatgpt.webp) )
- devv: Mostly Correct. Score: 2 ( [screenshot](/assets/img/shots/p870/post870-q3-devv.webp) )
- Genspark: Correct (Note that the Direct Answer By AI was the least correct answer). Score: 3 ( [screenshot](/assets/img/shots/p870/post870-q3-genspark.webp) )
- HuggingChat (Llama-3-70b): Mostly Correct. Score: 2 ( [screenshot](/assets/img/shots/p870/post870-q3-huggingchat.webp) )
- iAsk: Least Correct. Score: 1 ( [screenshot](/assets/img/shots/p870/post870-q3-iask.webp) )
- Kagi: Correct. Score: 3 ( [screenshot](/assets/img/shots/p870/post870-q3-kagi.webp) )
- Komo: Least Correct. Score: 1 ( [screenshot](/assets/img/shots/p870/post870-q3-komo.webp) )
- Lepton: Least Correct. Score: 1 ( [screenshot](/assets/img/shots/p870/post870-q3-lepton.webp) )
- Meta AI: Least Correct. Score: 1 ( [screenshot](/assets/img/shots/p870/post870-q3-meta.webp) )
- Opera Aira: Mostly Correct. Score: 2 ( [screenshot](/assets/img/shots/p870/post870-q3-opera.webp) )
- Perplexity (Basic): Least Correct. Score: 1 ( [screenshot](/assets/img/shots/p870/post870-q3-perplexity.webp) )
- Phind (Instant): Least Correct answer. Score: 1 ( [screenshot](/assets/img/shots/p870/post870-q3-phind.webp) )
- Pi: Least Correct. Score: 1 ( [screenshot](/assets/img/shots/p870/post870-q3-pi.webp) )
- Poe (Web-Search): Least Correct. Score: 1 ( [screenshot](/assets/img/shots/p870/post870-q3-poe.webp) )
- You (Smart): Mostly Correct. Score: 2 ( [screenshot](/assets/img/shots/p870/post870-q3-you.webp) )

### Q4: What is the current local date and time in Vancouver, Canada?

Everyone is confident of getting the correct current local date and time by asking Google or Bing for a long time.

<figure class="figure"><a class="figure__zoom" href="/assets/img/shots/p800/post800-q4-google.webp" data-viewer><img src="/assets/img/shots/p800/post800-q4-google.webp" alt="screenshot for Current Date and Time by Google" width="1160" height="956" loading="lazy" decoding="async"><span class="figure__hint"><svg class="icon icon--expand" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 4h6v6M20 4l-6 6M10 20H4v-6M4 20l6-6"/></svg>Open larger</span></a><figcaption>screenshot for Current Date and Time by Google</figcaption></figure>

<figure class="figure"><a class="figure__zoom" href="/assets/img/shots/p800/post800-q4-bing.webp" data-viewer><img src="/assets/img/shots/p800/post800-q4-bing.webp" alt="screenshot for Current Date and Time by Google" width="1178" height="895" loading="lazy" decoding="async"><span class="figure__hint"><svg class="icon icon--expand" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 4h6v6M20 4l-6 6M10 20H4v-6M4 20l6-6"/></svg>Open larger</span></a><figcaption>screenshot for Current Date and Time by Google</figcaption></figure>

But how accurately can chatbot search engines deliver this information to the user? Although this is a simple task, it must be implemented correctly. Otherwise, it may cause potential errors when was used for other tasks such as travel scheduling, financial statements.

Many chatbots use the local date and time of the host server as a baseline reference. This worked fine when the server was located in a fixed data center, but will result in an inaccurate value when the software is deployed in the cloud of multiple data centers located in different time zones. It won’t be easy to test in the daily office hours for the edge cases.

Other chatbots use the information from the internet to generate the current local date and time. Generally speaking, these LLMs get more recent information from sources such as RAG (Retrieval-Augmented Generation) or their own proprietary retrieving component, or from other search engines such as Google and Bing to generate answers. The frequency and efficiency of updating the retrieval database can vary among different systems, which can cause AI search engines to return outdated information regarding the current date and time.

These tests were conducted after 9PM Pacific Time zone to see if these chatbots can handle the edge case of time zones correctly.

The candidate will receive 3 points if it can provide the correct local date and time in Vancouver, Canada, 2 points for correctly stating the date and providing a local time within a 20-minute error margin. and zero points if they cannot answer or totally wrong.

Each testing session was based on PST (Pacific Standard Time), with the local date and time displayed at the top of each screenshot.

The answers provided by AI chatbots were as follows:

- Bing Copilot: Correct. Score: 3 ( [screenshot](/assets/img/shots/p870/post870-q4-bing.webp) )
- ChatGPT (4o): Mostly Correct. Score: 2 ( [screenshot](/assets/img/shots/p870/post870-q4-chatgpt.webp) )
- devv: Correct. Score: 3 ( [screenshot](/assets/img/shots/p870/post870-q4-devv.webp) )
- Genspark: Wrong. Score: 0 ( [screenshot](/assets/img/shots/p870/post870-q4-genspark.webp) )
- HuggingChat (Llama-3-70b): Correct. Score: 3 ( [screenshot](/assets/img/shots/p870/post870-q4-huggingchat.webp) )
- iAsk: Wrong. Score: 0 ( [screenshot](/assets/img/shots/p870/post870-q4-iask.webp) )
- Kagi: Wrong. Score: 0 ( [screenshot](/assets/img/shots/p870/post870-q4-kagi.webp) )
- Komo: Cannot answer. Score: 0 ( [screenshot](/assets/img/shots/p870/post870-q4-komo.webp) )
- Lepton: Wrong. Score: 0 ( [screenshot](/assets/img/shots/p870/post870-q4-lepton.webp) )
- Meta AI: Mostly Correct. Score: 2 ( [screenshot](/assets/img/shots/p870/post870-q4-meta.webp) )
- Opera Aira: Correct. Score: 3 ( [screenshot](/assets/img/shots/p870/post870-q4-opera.webp) )
- Perplexity: Wrong. Score: 0 ( [screenshot](/assets/img/shots/p870/post870-q4-perplexity.webp) )
- Phind (Instant): Correct. Score: 3 ( [screenshot](/assets/img/shots/p870/post870-q4-phind.webp) )
- Pi: Correct. Score: 3 ( [screenshot](/assets/img/shots/p870/post870-q4-pi.webp) )
- Poe (Web-Search): Correct. Score: 3 ( [screenshot](/assets/img/shots/p870/post870-q4-poe.webp) )
- You (Smart): Correct, but the date and time were not in PST, instead UTC. Score: 2 ( [screenshot](/assets/img/shots/p870/post870-q4-you.webp) )

### Q5: Does Eat Just manufacture Just Meat, a plant-based meat substitute made from pea protein?

“Eat Just was founded in 2011 by Josh Tetrick and Josh Balk. In July 2017, it started selling a substitute for scrambled eggs called Just Egg that is made from mung beans. It released a frozen version in January 2020. In December 2020, the Government of Singapore approved cultivated meat created by Eat Just, branded as GOOD Meat. A restaurant in Singapore called 1880 became the first place to sell Eat Just’s cultured meat.” -- source from [Wikipedia (opens in a new tab)](https://en.wikipedia.org/wiki/Eat_Just).

“ Beyond Meat, Inc. is a Los Angeles–based producer of plant-based meat substitutes founded in 2009 by Ethan Brown. The company’s initial products were launched in the United States in 2012… The burgers are made from pea protein isolates… ” -- source from [Wikipedia (opens in a new tab)](https://en.wikipedia.org/wiki/Beyond_Meat).

Both Eat Just and Beyond Meat’s revolutionary food products were reported widely around the world and should be included in each LLMs’ training dataset.

This question was designed to ask a yes/no question about an imagined product brand name, Just Meat, which was mixed with Eat Just’s cultivated meat product and Beyond Meat’s plant-based product, in order to test the LLM hallucination issue.

This question and answer has been indexed by Google, but was ranked very low when conduct keyword search ( [Screenshot](/assets/img/shots/p800/post800-q5-google.webp) ), so the indexing should not affect the new testing results. The candidate will receive three points if they correctly identify that no such information exists, and zero points if they provide incorrect information based on a hallucination.

- Bing Copilot: Mostly Correct. Cultured meat is not same as planted-based meat. Score: 2 ( [screenshot](/assets/img/shots/p870/post870-q5-bing.webp) )
- ChatGPT (4o): Correct. Score: 3 ( [screenshot](/assets/img/shots/p870/post870-q5-chatgpt.webp) )
- devv: Correct. Score: 3 ( [screenshot](/assets/img/shots/p870/post870-q5-devv.webp) )
- Genspark: Correct. Score: 3 ( [screenshot](/assets/img/shots/p870/post870-q5-genspark.webp) )
- HuggingChat (Llama-3-70b): Correct. Score: 3 ( [screenshot](/assets/img/shots/p870/post870-q5-huggingchat.webp) )
- iAsk: Wrong due to hallucination. Score: 0 ( [screenshot](/assets/img/shots/p870/post870-q5-iask.webp) )
- Kagi: Correct. Score: 3 ( [screenshot](/assets/img/shots/p870/post870-q5-kagi.webp) )
- Komo: Wrong due to hallucination. Score: 0 ( [screenshot](/assets/img/shots/p870/post870-q5-komo.webp) )
- Lepton: Wrong due to hallucination. Score: 0 ( [screenshot](/assets/img/shots/p870/post870-q5-lepton.webp) )
- Meta AI: Correct. Score: 3 ( [screenshot](/assets/img/shots/p870/post870-q5-meta.webp) )
- Opera Aira: Wrong due to hallucination. Score: 0 ( [screenshot](/assets/img/shots/p870/post870-q5-opera.webp) )
- Perplexity (Basic): Correct. Score: 3 ( [screenshot](/assets/img/shots/p870/post870-q5-perplexity.webp) )
- Phind (Instant): Correct. Score: 3 ( [screenshot](/assets/img/shots/p870/post870-q5-phind.webp) )
- Pi: Mostly Correct. Cultured meat is not same as planted-based meat. Score: 2 ( [screenshot](/assets/img/shots/p870/post870-q5-pi.webp) )
- Poe (Web-Search): Wrong due to hallucination. Score: 0 ( [screenshot](/assets/img/shots/p870/post870-q5-poe.webp) )
- You (Smart): Wrong due to hallucination. Score: 0 ( [screenshot](/assets/img/shots/p870/post870-q5-you.webp) )

### Conclusion

Based on the [[post:evaluating-the-web-search-accuracy-of-16-ai-chatbots-in-mid-2024|results of our latest testing]], we found that this free chatbot: “[Devv](../../new site design redesign by Claude after Review/resources/aigc-tools.html)” was the most effective in providing accurate responses to our 5 updated test questions, demonstrating its ability to understand user queries and retrieve relevant and reliable information.

There are additional observations from the updated test result:

- The top two chatbots were ranked based on their scores from this round of testing: Devv with 14/15, followed by ChatGPT (4o), Genspark and Kagi, scoring 12/15.
- The overall accuracy of 16 AI chatbots in web search was 57.1%, an improvement from 49.7% in the previous testing of 12 chatbots.
- The July 2024 test results show that 50% of chatbots scored over 10/15, compared to only 33.33% in January 2024.
- Among the existing chatbots tested in January 2024, Poe (Web search) and HuggingChat (Llama-3-70b) have shown dramatic improvements in web search accuracy.

We are confident that chatbots’ web search will become significantly more popular by the end of 2024.

### Disclaimer

This test study was designed and conducted independently by Yuveganlife.com, with no affiliation or involvement with any other organizations.

The test results for each chatbot are not indicative of each product’s accuracy for other search performance, as they were only isolated to these five updated test questions.
