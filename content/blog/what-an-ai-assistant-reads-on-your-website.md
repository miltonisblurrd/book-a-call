---
title: "What Does an AI Assistant Read on Your Website Before It Mentions You?"
description: "Assistants quote the title, the opening lines, the headings, and the facts written as sentences. They skip slogans, text baked into images, and pages that contradict each other."
date: "2026-12-29"
category: "AI"
tags: ["ai", "aeo", "websites", "seo"]
author: "Milton Amaya"
faqs:
  - question: "What does an AI assistant read on a website?"
    answer: "The title, the meta description, the first visible sentences, the headings, and the body copy written as text. It also uses public facts such as your name, services, and city when those are marked up and repeated clearly."
  - question: "Does text inside an image count?"
    answer: "Do not count on it. If the only explanation of a service sits inside a picture or a video with no transcript, assume the assistant did not read it."
  - question: "Will a blog post outweigh the homepage?"
    answer: "It can. A clear old post and a vague homepage produce a description taken from the old post. Align them, or the assistant will pick whichever page is easier to summarize."
---

## The short answer

An assistant reads the words it can lift without guessing. On a normal page that means the title in the browser tab, the short description behind the page, the first sentences a person sees, the headings, and the paragraphs under them. It also picks up the company name, the services, and the cities when those show up as text and, better, as structured data. It does not reliably read words painted inside a photo, a slogan in a banner image, or a promise that only exists in a video with no transcript.

Mentioning you depends on those words adding up to one company. If the title says "storage solutions," the heading says "closet installs in Henderson," and a 2022 post says "we also build apps for restaurants," the assistant averages them into mush or picks the easiest page. We built pages for this on purpose for ShipNetwork: the services had to be understandable to a person and to the assistants that summarize a site. The technique is not a secret tag. It is sentences that survive being quoted.

## Where to start

**Open the page the way a scraper opens it.** View the page and select all the text. Paste it into a blank note. Everything that did not paste was invisible to a lot of readers, including many assistants. Hero lines that live inside an image vanish. Buttons that only say "Learn more" survive, and they tell nobody anything.

**Read the first 150 words of that paste.** That is the passage most likely to be quoted. If it is a review widget, a cookie paragraph, or "welcome to our website," the assistant's summary will be just as empty. Move a real sentence to the top: the job, the place, and the next step. The December 1 post is the business version of this edit. This is the page version.

**Check the title and the description separately.** They are not the visible hero, and they are often the lines that get repeated. The title should say the service and the company. The description should say who it is for and how to start, in one or two sentences. "Home | Quality and trust" is a wasted title. A service page titled "Closet installation in Las Vegas | Northline Closets" gives the assistant a line it can use. We set titles and descriptions on our own service pages for the same reason. The page can be long. The title still has to stand alone.

**Use headings that ask the customer's question.** "Our process" is weaker than "What happens on the measure visit?" The heading is a retrieval handle. Under it, answer in the first sentence. A heading followed by three lines of scene-setting makes the answer harder to lift. You can still tell the story after the answer.

**Put proof in text, next to the pictures.** A photo of a finished pantry is good for a person. The caption is what gets quoted: "Pantry in Henderson, measure to install in six weeks." Inspired Closets' proof is quotable because the numbers and the jobs are in sentences: a dashboard request, then scheduling, inventory, designer and installer portals, and 19 people using it. A gallery with file names like IMG_2044.jpg is a gallery. It is not proof an assistant can cite.

**Add a short facts block in HTML text.** Name, main service, cities, next step, and one limit ("we do not price the job by text"). This can be a plain list. Structured data can repeat those facts for machines, and it should match the visible list. If the schema says plumbing and the page says closets, you taught every reader to distrust both. On ShipNetwork's rebuild, structure was part of the work so search and the newer assistants could tell services apart. Markup does not rescue a vague paragraph. It repeats a clear one.

**Look for the page that contradicts this one.** Search your site for an old service you no longer sell. If that post is easier to summarize, it will win. Update it, fold it into the real service, or stop offering it to search. Leaving it up because "it still gets a little traffic" is how the description stays wrong. The recording habit in [the assistant check](/blog/what-do-chatgpt-claude-and-perplexity-say-about-you) shows you which URL won.

## A prompt you can copy

Paste the visible text of one page.

```
You can only use the text below. Pretend you are an assistant deciding whether to mention this company.

Answer:
1. Which sentences would you quote, and why?
2. Which claims are in an image, a slogan, or a "learn more" button, based on what is missing?
3. What do you still not know: service, city, next step, proof, or limit?
4. Write the mention in 40 words. If the text is too thin, say "I would not mention them" and name the missing line.

Page text:
[paste]
```

## What a good result looks like

> I would quote: "We design and install custom closets and pantries in Las Vegas and Henderson. A project starts with a measure visit at the house."
> I would not quote the banner, because those words were not in the text you pasted.
> I still do not know a proof point or how long a project takes.
> Mention: "They design and install closets and pantries in Las Vegas and Henderson and start with a measure visit."

That mention is short and fair. Add one captioned project and the mention gets a reason. A bad result quotes your review stars from a script the paste did not include, or invents "family owned since 1998." Add a line to the prompt if that happens: "If it is not in the text, it does not exist." Then fix the page so the paste contains the sentence you want quoted.

How Much HVAC is a useful comparison. The public site had to explain the services and give a way to ask for a quote. The admin portal, the customer login, and the installer photos are real, and they are mostly behind a login. An assistant on the open web cannot cite a screen it cannot open. The public page has to carry the story of that work in sentences. Anything only a logged-in user can see does not count as the page the assistant reads.

## A thirty-minute pass on the homepage

Set a timer. Do only this.

1. Select all, paste into a note, and delete anything that is navigation or a cookie line.
2. If the first sentence does not name the job and the place, write that sentence and put it first on the live page as text.
3. Read the browser title. If it could belong to any company, rewrite it to service plus company name.
4. Add one caption under one real photo: what the job was, where, and the next step you offered that customer.
5. Find one heading that says "Our process" or "Why us" and change it into the question a caller asks. Answer it in the first sentence under the heading.

Stop when the timer ends, even if the page is still ugly. You can judge the paste again tomorrow. A homepage rewrite that takes three weeks usually hides the offer in a new picture and fails the same test. ShipNetwork's large rebuild still depended on this kind of sentence existing on the page types that mattered. The size of the site does not change the first sentence.

Save the before-and-after paste. When you recheck the assistants later, you want to know which words changed. Otherwise a different answer has no cause you can repeat.

## The mistake that wastes the redesign

Designing the homepage as a poster, with the offer inside the picture, makes a page people screenshot and assistants skip. Put the offer in HTML text on top of whatever art you want. The art can stay.

The second mistake is hiding the only clear explanation on a blog post and leaving the homepage as a mood. Assistants will quote the blog and describe you as a publisher. Move the clear explanation to the service page. Let the blog point at it. That is also why a pile of unrelated old posts is risky: each one is a possible description.

Do not add a hidden block of keywords for robots. People can see it, assistants can quote it, and it reads like a trap. The visible first paragraph is the block. Write that one well.

## If you want this done with you

If the paste test shows the offer lives in pictures and the titles are empty, that is [website](/services/websites) and [SEO and AI search](/seo) work, done together so the sentence on the page and the sentence in the title match. Why a clearer page gets named is [why ChatGPT recommends one company and skips another](/blog/why-chatgpt-recommends-one-company-and-skips-another). The spoken version of the first paragraph is [the prompt that explains your company the way a customer would hear it](/blog/prompt-explain-your-company-the-way-a-customer-would).

## Questions owners ask

**What does an AI assistant read on the site?**
Titles, descriptions, opening sentences, headings, and body text. Treat text inside images as unread unless the same words exist as real text.

**Can a blog post override the homepage?**
Yes. A clear old post can become the description. Make the service page the clearest page, and point the posts at it.

**Does structured data replace clear writing?**
No. It should repeat the same facts the visitor can read. Conflicting markup and copy get you skipped or described wrong.
