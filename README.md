<div align="center">

# 🍪 Cookie Post
### *Sealed with Sugar*

**A little sweetness, made by you.** ♡

An interactive cookie studio for tiny creations, meaningful wishes, and letters worth keeping.

[**✦ Enter the Cookie Post ✦**](https://sterbeloved.github.io/cookie-post/)

</div>

---

## ✿ Welcome to the little cookie post office

What if a cookie could carry a memory, a blessing, or a message to someone far away?

**Cookie Post** is a playful, browser-based cookie-design and digital greeting-card experience inspired by traditional Chinese decorative motifs and the joy of giving thoughtful gifts.

Choose a flavour, shape a cookie, add the little details that make it yours, and wrap everything into a digital card. You can even add an AI-generated Chinese poem before sending your creation off as a sweet little letter.

No baking skills required. Just a little imagination. ♡

## ♡ What's Fresh from the Oven?

| Date | A little update |
| --- | --- |
| **3 December 2026** | Completed the revised Capstone research proposal and outlined the evaluation plan. |
| **2 December 2026** | Introduced the Pastry Baker Certificate and an initial Memory Book. |
| **26 November 2026** | Completed the cultural studies report documenting the project's origins and prototype. |

[Read the full development journal](./DEVELOPMENT_LOG.md)

## ♡ Make something of your own

| A little stop | What you can do |
| --- | --- |
| **01 · Choose your dough** | Pick from ten flavours, including butter, matcha, osmanthus, strawberry, and more. |
| **02 · Shape your cookie** | Explore classic and Chinese-inspired silhouettes, or draw your own outline. |
| **03 · Decorate with meaning** | Try traditional Chinese motif stamps, and adjust their size, placement, rotation, and impression depth. |
| **04 · Draw your own details** | Use icing and cream pens, add toppings, and undo or clear decorations by tool. |
| **05 · Turn a picture into a pattern** | Upload an image to extract a cookie-friendly pattern — or click **Try a Sample!** to meet the little cat. |
| **06 · Into the oven** | Give your cookie a golden finish, or leave it just as it is. |
| **07 · Wrap it with care** | Choose wrapping papers, decorative frames, and portrait or landscape greeting-card layouts. |
| **08 · Send a little sweetness** | Download the finished card or email it with a saveable image attachment. |

## ✉ Poetry in a Letter

Sometimes a wish is easier to express in a few carefully chosen words.

Enter an occasion and a message, and Cookie Post can generate an **editable, four-line Chinese verse with five characters per line** using a large language model.

Keep the lines you love, rewrite anything you don't, and place the poem alongside your cookie in a personalised digital greeting card.

*The AI helps with the words. The meaning — and the final choice — stays yours.*

## 🎀 A few more little surprises

- **Cookie Gacha:** Not sure where to begin? Let the gacha machine suggest a random cookie recipe, then make it your own.
- **My Collection:** Save creations in your browser and revisit your little gallery. Your collection is stored locally on your device.
- **Cookie Copycat:** A playful idea for a future update. **Not available yet.**
- **Hand-drawn touches:** Original illustrated elements, soft colours, and a nostalgic little-desk atmosphere bring the cookie post office to life.

## ✦ A Little More Than Cookies

Imagine making a cookie for a friend who lives far away. You remember a little plant you once cared for together, but it never flowered. Should the cookie show a blossom, or keep the plant just as you remember it?

Cookie Post is growing into an individual Capstone research project, **Translating Memories with AI**, at The Hong Kong Polytechnic University.

The planned research explores how AI can help clarify gifting intentions, recommend traditional motifs with verifiable cultural sources, and support editable designs without taking creative control away from users. Comparative evaluation and physical cookie trials will examine whether meaningful details survive the journey from memory to design.

The existing web prototype is available to explore. The guided AI workflow, mobile experience and physical production validation are still being developed or planned.

## ✿ The Baker's Journal

Curious about what happens behind the little bakery counter? Follow my research decisions, prototype experiments and unfinished ideas in [The Baker's Journal](./DEVELOPMENT_LOG.md).

## ✦ Try it yourself

**[Open the live website](https://sterbeloved.github.io/cookie-post/)**

For the smoothest experience, use a recent desktop browser such as Chrome, Edge, or Safari.

Want to run a copy locally?

```bash
git clone https://github.com/SterBeloved/cookie-post.git
cd cookie-post
python3 -m http.server 8000
```

Then visit **http://localhost:8000** in your browser.

> A local web server is recommended rather than opening `index.html` directly, because some assets are loaded through browser requests. AI poetry and email delivery also require an internet connection and the original external services to be available.

## 🧁 Behind the bakery counter

Cookie Post is built with **HTML, CSS, and JavaScript**, with **SVG and Canvas** for cookie illustration, image processing, and greeting-card export.

The experience also brings together:

- **LLM API integration** for editable Chinese verse
- **Cloudflare services** for the web-connected poetry and card-delivery workflows
- **EmailJS** for email delivery
- **GitHub Pages** for hosting

The **Image to Pattern** feature uses image processing and outline extraction; it is not presented as AI image generation.

## ♡ A note from the little post office

This is an evolving personal creative project. Some corners are still being polished, and more surprises may arrive in the future.

For now, I hope you enjoy making something small, sweet, and entirely your own.

*Sealed with sugar, sent with love.* 🍓
