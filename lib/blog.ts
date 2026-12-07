import { dewateringTranslations } from "./blog-dewatering-translations"
import { esPosts } from "./blog-translations/es"
import { frPosts } from "./blog-translations/fr"
import { ruPosts } from "./blog-translations/ru"
import { arPosts } from "./blog-translations/ar"

export interface BlogPostText {
  title: string
  readTime: string
  description: string
  keywords: string[]
  content: string
}

export interface BlogPost extends BlogPostText {
  slug: string
  date: string
  translations?: Partial<Record<string, BlogPostText>>
}

export function localizePost(post: BlogPost, lang: string): BlogPost {
  const t = post.translations?.[lang]
  return t ? { ...post, ...t } : post
}

const basePosts: BlogPost[] = [
  {
    slug: "when-to-replace-vibrating-screen-panels-cost-per-tonne",
    title: "When to Replace Vibrating Screen Panels: Wear Signs and Cost per Tonne",
    date: "2026-12-07",
    readTime: "7 min read",
    description:
      "How to tell when vibrating screen panels need replacing: the wear signs to inspect, how to set a replacement rule based on your product specification, and how to compare screen media by cost per tonne screened instead of price per panel.",
    keywords: [
      "replace vibrating screen panels",
      "screen panel wear",
      "cost per tonne screened",
      "screen media service life",
      "screen panel replacement",
    ],
    content: `
<p>Changing screen panels too late costs you product quality and unplanned downtime. Changing them too early throws away useful life. The practical answer is neither a fixed calendar date nor a guess, but a simple rule based on what the worn panels do to your product, backed by a record of cost per tonne. This guide shows what to inspect, how to set the rule, and how to compare screen media fairly.</p>

<h2>Wear Signs to Inspect at Every Shutdown</h2>
<table style="width:100%;border-collapse:collapse;margin:16px 0">
  <thead>
    <tr style="background:#f1f5f9">
      <th style="padding:10px;text-align:left;border:1px solid #e2e8f0">What you see</th>
      <th style="padding:10px;text-align:left;border:1px solid #e2e8f0">What it usually means</th>
      <th style="padding:10px;text-align:left;border:1px solid #e2e8f0">What to do</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td style="padding:10px;border:1px solid #e2e8f0"><strong>Apertures wider than their original size</strong></td>
      <td style="padding:10px;border:1px solid #e2e8f0">Abrasive wear; oversize material is now passing through</td>
      <td style="padding:10px;border:1px solid #e2e8f0">Measure the apertures; replace when they exceed your tolerance</td>
    </tr>
    <tr>
      <td style="padding:10px;border:1px solid #e2e8f0"><strong>Thin, broken or missing wires</strong></td>
      <td style="padding:10px;border:1px solid #e2e8f0">Wire fatigue or impact damage on woven or welded screens</td>
      <td style="padding:10px;border:1px solid #e2e8f0">Replace the section; check tension and supports</td>
    </tr>
    <tr>
      <td style="padding:10px;border:1px solid #e2e8f0"><strong>Cracks, tears or thin spots in rubber or polyurethane</strong></td>
      <td style="padding:10px;border:1px solid #e2e8f0">Impact or wear in the feed zone, or the wrong hardness for the duty</td>
      <td style="padding:10px;border:1px solid #e2e8f0">Replace the panel; review the material choice for that zone</td>
    </tr>
    <tr>
      <td style="padding:10px;border:1px solid #e2e8f0"><strong>Panels loose, lifting or leaking at the edges</strong></td>
      <td style="padding:10px;border:1px solid #e2e8f0">Worn fixing, damaged frame or poor fit</td>
      <td style="padding:10px;border:1px solid #e2e8f0">Fix the fixing system and the frame; see <a href="solving-polyurethane-screen-edge-leakage">solving polyurethane screen edge leakage</a></td>
    </tr>
    <tr>
      <td style="padding:10px;border:1px solid #e2e8f0"><strong>Many blocked or pegged apertures</strong></td>
      <td style="padding:10px;border:1px solid #e2e8f0">Blinding from moisture or near-size material</td>
      <td style="padding:10px;border:1px solid #e2e8f0">Clean and check the aperture shape; see <a href="common-causes-of-screen-mesh-clogging">common causes of screen mesh clogging</a></td>
    </tr>
    <tr>
      <td style="padding:10px;border:1px solid #e2e8f0"><strong>Uneven wear, worst at the feed end</strong></td>
      <td style="padding:10px;border:1px solid #e2e8f0">Impact and material distribution at the feed zone</td>
      <td style="padding:10px;border:1px solid #e2e8f0">Replace the feed-end panels first; consider a more impact-resistant material there</td>
    </tr>
  </tbody>
</table>

<h2>Set a Replacement Rule Based on Your Product</h2>
<p>The most reliable trigger is the product specification, not the calendar:</p>
<ul>
  <li><strong>Oversize in the product.</strong> If the oversize fraction in the screened product rises above your allowed limit, the apertures have probably worn open. Test the product regularly with a sieve analysis.</li>
  <li><strong>Aperture measurement.</strong> Measure a few apertures with a gauge at the feed end and the discharge end. Replace when the average passes the tolerance you set, for example the largest size your specification allows.</li>
  <li><strong>Throughput and efficiency.</strong> A steady fall in throughput or screening efficiency, with no change in feed, often points to blinding or loss of open area.</li>
</ul>
<p>Write the rule down, for example "replace the deck when measured apertures exceed the set tolerance or when oversize exceeds the limit on two consecutive tests." A written rule stops the argument about whether the panels have "a bit more life in them".</p>

<h2>Calculate Cost per Tonne Screened</h2>
<p>The price of a panel is not the cost of screening. What matters is what each tonne costs you over the full life of the panel:</p>
<p><strong>Cost per tonne = (panel cost + labour for the change + cost of the downtime) ÷ tonnes screened before replacement</strong></p>
<p>The figures below are purely illustrative, in arbitrary currency units, to show how the comparison works. Use your own numbers.</p>
<table style="width:100%;border-collapse:collapse;margin:16px 0">
  <thead>
    <tr style="background:#f1f5f9">
      <th style="padding:10px;text-align:left;border:1px solid #e2e8f0"></th>
      <th style="padding:10px;text-align:left;border:1px solid #e2e8f0">Panel A (cheaper)</th>
      <th style="padding:10px;text-align:left;border:1px solid #e2e8f0">Panel B (dearer)</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td style="padding:10px;border:1px solid #e2e8f0">Panel cost</td>
      <td style="padding:10px;border:1px solid #e2e8f0">1,000</td>
      <td style="padding:10px;border:1px solid #e2e8f0">1,600</td>
    </tr>
    <tr>
      <td style="padding:10px;border:1px solid #e2e8f0">Labour and downtime per change</td>
      <td style="padding:10px;border:1px solid #e2e8f0">500</td>
      <td style="padding:10px;border:1px solid #e2e8f0">500</td>
    </tr>
    <tr>
      <td style="padding:10px;border:1px solid #e2e8f0">Tonnes screened before replacement</td>
      <td style="padding:10px;border:1px solid #e2e8f0">200,000</td>
      <td style="padding:10px;border:1px solid #e2e8f0">400,000</td>
    </tr>
    <tr>
      <td style="padding:10px;border:1px solid #e2e8f0"><strong>Cost per 1,000 tonnes</strong></td>
      <td style="padding:10px;border:1px solid #e2e8f0"><strong>7.5</strong></td>
      <td style="padding:10px;border:1px solid #e2e8f0"><strong>5.3</strong></td>
    </tr>
  </tbody>
</table>
<p>In this example the dearer panel is the cheaper way to screen, because it lasts twice as long and halves the number of changes. The reverse can also be true, which is why you need your own records.</p>

<h2>Keep a Simple Panel Log</h2>
<p>A small record for each deck is enough to make the comparison above with real numbers:</p>
<ul>
  <li>Date installed, deck and position, panel type and aperture</li>
  <li>Running hours or tonnes screened at replacement</li>
  <li>How it failed: worn apertures, broken wire, cracking, edge leakage or blinding</li>
  <li>Labour time and downtime for the change</li>
</ul>
<p>After a few changes the log shows which material lasts in which position. It also shows whether a change to the material, aperture or fixing would pay back. See <a href="rubber-vs-polyurethane-screen-panels">rubber vs polyurethane screen panels</a> and the <a href="quarry-screen-mesh-aggregate-screen-media-guide">quarry screen mesh and aggregate screen media guide</a> for choosing the options to test.</p>

<h2>Plan Changes Instead of Reacting</h2>
<ul>
  <li><strong>Hold spare panels</strong> for the positions that wear fastest, so a failure does not stop the plant while you wait for delivery.</li>
  <li><strong>Replace by zone.</strong> With modular panels, change the worn feed-end panels without replacing the whole deck.</li>
  <li><strong>Change at planned shutdowns</strong> when the apertures are close to the limit, instead of waiting for an unplanned stop.</li>
  <li><strong>Check the machine too.</strong> Worn supports and frames shorten the life of any new panel; see <a href="vibrating-screen-performance-and-screen-mesh">how vibrating screen set-up affects screening performance</a>.</li>
</ul>

<h2>Replacement Checklist</h2>
<ol>
  <li>Inspect every deck at each shutdown, feed end first.</li>
  <li>Measure apertures and test the product for oversize.</li>
  <li>Replace by your written rule, not by habit.</li>
  <li>Record the life, the failure mode and the cost of each change.</li>
  <li>Compare options by cost per tonne screened.</li>
</ol>

<h2>What to Send Us for a Recommendation</h2>
<ul>
  <li>Screen make and model, deck dimensions and fixing system</li>
  <li>Material type, feed size and throughput</li>
  <li>Current panel type, aperture and service life, and how the panels fail</li>
  <li>Photos of worn panels, if you can</li>
</ul>
<p>We manufacture custom screen panels in woven wire, welded wire, rubber and polyurethane to fit any vibrating screen, with lead times of 7–15 working days. Contact our engineering team at contact.contact@screenmesh.org for a recommendation and quote.</p>
    `.trim(),
  },
  {
    slug: "quarry-screen-mesh-aggregate-screen-media-guide",
    title: "Quarry Screen Mesh and Aggregate Screen Media: Choosing the Right Screen for Each Deck",
    date: "2026-11-21",
    readTime: "8 min read",
    description:
      "How to choose quarry screen mesh and aggregate screen media deck by deck: punched plate, woven wire, rubber and polyurethane panels, square vs slotted apertures, wire diameter and open area, and the checks that prevent early wear and blinding.",
    keywords: [
      "quarry screen mesh",
      "aggregate screen media",
      "woven wire screen mesh",
      "screen aperture selection",
      "vibrating screen mesh for quarry",
    ],
    content: `
<p>A quarry or aggregate plant rarely runs one type of screen media from top to bottom. The top deck takes the heaviest impact, the middle decks do most of the sizing, and the bottom deck often handles the finest and stickiest material. Choosing quarry screen mesh deck by deck, instead of buying one type for the whole machine, is one of the simplest ways to extend media life and keep the product specification steady.</p>

<h2>Start With What Each Deck Has to Survive</h2>
<ul>
  <li><strong>Top (scalping) deck:</strong> large feed lumps and high drop heights. The main enemy is impact.</li>
  <li><strong>Middle decks:</strong> continuous abrasion while the deck sizes most of the material. The main enemy is wear.</li>
  <li><strong>Bottom (fines) deck:</strong> fine, sometimes damp material. The main enemies are blinding and loss of open area.</li>
</ul>
<p>Knowing the dominant problem on each deck tells you which type of screen media to look at first.</p>

<h2>Common Types of Aggregate Screen Media</h2>
<table style="width:100%;border-collapse:collapse;margin:16px 0">
  <thead>
    <tr style="background:#f1f5f9">
      <th style="padding:10px;text-align:left;border:1px solid #e2e8f0">Media type</th>
      <th style="padding:10px;text-align:left;border:1px solid #e2e8f0">Strengths</th>
      <th style="padding:10px;text-align:left;border:1px solid #e2e8f0">Watch out for</th>
      <th style="padding:10px;text-align:left;border:1px solid #e2e8f0">Typical position</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td style="padding:10px;border:1px solid #e2e8f0"><strong>Punched (perforated) plate</strong></td>
      <td style="padding:10px;border:1px solid #e2e8f0">Rigid and robust under heavy loads and large lumps</td>
      <td style="padding:10px;border:1px solid #e2e8f0">Lower open area than woven wire at the same aperture</td>
      <td style="padding:10px;border:1px solid #e2e8f0">Scalping and coarse top decks</td>
    </tr>
    <tr>
      <td style="padding:10px;border:1px solid #e2e8f0"><strong>Woven (crimped) wire mesh</strong></td>
      <td style="padding:10px;border:1px solid #e2e8f0">High open area, accurate sizing, wide choice of apertures and wire diameters</td>
      <td style="padding:10px;border:1px solid #e2e8f0">Wire wears and can break under sustained abrasion or impact; near-size particles can wedge</td>
      <td style="padding:10px;border:1px solid #e2e8f0">Middle and lower decks, general sizing</td>
    </tr>
    <tr>
      <td style="padding:10px;border:1px solid #e2e8f0"><strong>Welded wire screens</strong></td>
      <td style="padding:10px;border:1px solid #e2e8f0">Rigid panel with consistent apertures for heavy-duty service</td>
      <td style="padding:10px;border:1px solid #e2e8f0">Weld quality drives service life</td>
      <td style="padding:10px;border:1px solid #e2e8f0">Hard rock and heavy-duty sizing</td>
    </tr>
    <tr>
      <td style="padding:10px;border:1px solid #e2e8f0"><strong>Rubber panels</strong></td>
      <td style="padding:10px;border:1px solid #e2e8f0">Absorbs impact, quiet</td>
      <td style="padding:10px;border:1px solid #e2e8f0">Generally limited to coarser apertures</td>
      <td style="padding:10px;border:1px solid #e2e8f0">Feed end and scalping decks</td>
    </tr>
    <tr>
      <td style="padding:10px;border:1px solid #e2e8f0"><strong>Polyurethane panels</strong></td>
      <td style="padding:10px;border:1px solid #e2e8f0">Long wear life in abrasive duty, finer apertures possible, lighter panels</td>
      <td style="padding:10px;border:1px solid #e2e8f0">Choose the hardness and aperture shape to suit the feed</td>
      <td style="padding:10px;border:1px solid #e2e8f0">Middle and lower decks, wet or fine screening</td>
    </tr>
  </tbody>
</table>
<p>For a closer comparison of the two modular materials, see <a href="rubber-vs-polyurethane-screen-panels">rubber vs polyurethane screen panels</a> and <a href="polyurethane-screen-panel-properties">polyurethane screen panel properties</a>.</p>

<h2>Choosing the Aperture</h2>
<p>The aperture is normally chosen slightly larger than the nominal product size you want to separate, because particles close to the opening size are held back or pass slowly. The allowance depends on the material, the moisture, the screen angle and the accuracy you need, so treat any rule of thumb as a starting point and confirm it with a sieve test of the product.</p>
<ul>
  <li><strong>Square apertures</strong> give the most accurate size control.</li>
  <li><strong>Slotted apertures</strong> usually increase capacity and reduce blinding, but elongated and flaky particles can pass through, so the product shape matters.</li>
  <li><strong>Product specification first.</strong> If the customer specification limits oversize or undersize, size the aperture and test the result against that limit, not against the nominal figure.</li>
</ul>

<h2>Wire Diameter and Open Area</h2>
<p>For woven wire, a thicker wire lasts longer but takes up more of the surface, so the open area falls and capacity drops. A thinner wire gives more open area but wears and fatigues sooner. The right balance depends on how abrasive and how heavy the feed is. On the top deck lean toward robustness, and on lower decks where capacity and accurate sizing matter, lean toward open area.</p>

<h2>Tension, Fixing and Support</h2>
<p>Many early failures come from the installation rather than the material:</p>
<ul>
  <li>Wire cloth that is too loose flaps and fatigues; cloth that is overtightened can crack at the hooks</li>
  <li>Worn or uneven support rails let the media flex and break</li>
  <li>Modular panels need clean, undamaged frames and the right fixing system for the screen model</li>
</ul>
<p>Check the supports and the fixing system every time the media is changed. Our guide on <a href="vibrating-screen-performance-and-screen-mesh">how vibrating screen set-up affects screening performance</a> covers the machine side in more detail.</p>

<h2>Blinding and Wet Feed</h2>
<p>If the bottom deck blinds, look first at the moisture of the feed and the shape of the aperture before changing the whole screen. Tapered apertures, more flexible media or a different aperture shape often help. See <a href="common-causes-of-screen-mesh-clogging">common causes of screen mesh clogging</a> and <a href="how-to-prevent-screen-hole-clogging">how to prevent screen hole clogging</a>.</p>

<h2>Selection Checklist</h2>
<ol>
  <li>Identify the main problem on each deck: impact, wear or blinding.</li>
  <li>Set the target product size and the allowed oversize and undersize.</li>
  <li>Pick the media type for each deck, not one type for the whole screen.</li>
  <li>Choose square or slotted apertures based on accuracy versus capacity.</li>
  <li>Balance wire diameter against open area for woven wire.</li>
  <li>Check tension, fixing and supports at every change-out.</li>
  <li>Compare options by cost per tonne screened, not by price per panel.</li>
</ol>

<h2>What to Send Us for a Recommendation</h2>
<ul>
  <li>Screen make and model, number of decks, deck dimensions and fixing system</li>
  <li>Material type, feed size, moisture and throughput</li>
  <li>Required product sizes and any oversize or undersize limits</li>
  <li>Current media type, aperture and service life, if you are replacing existing screens</li>
</ul>
<p>We manufacture custom quarry screen mesh and aggregate screen media, including woven wire, welded wire, rubber and polyurethane panels, to fit any vibrating screen, with lead times of 7–15 working days. Contact our engineering team at contact.contact@screenmesh.org for a recommendation and quote.</p>
    `.trim(),
  },
  {
    slug: "rubber-vs-polyurethane-screen-panels",
    title: "Rubber vs Polyurethane Screen Panels: How to Choose for Your Vibrating Screen",
    date: "2026-11-09",
    readTime: "7 min read",
    description:
      "Rubber or polyurethane? A practical comparison of rubber and polyurethane screen panels: impact and wear behaviour, aperture range, weight, oil and ozone resistance, and where each belongs on a mining or quarry vibrating screen deck.",
    keywords: [
      "rubber screen panels",
      "rubber vs polyurethane screen panels",
      "rubber screening media",
      "modular screen panels",
      "mining screen panels",
    ],
    content: `
<p>Rubber and polyurethane are the two materials most operators consider when they move from woven wire to modular screen panels. Both are flexible, both are quieter than steel, and both are available as replaceable modular panels. But they behave differently under impact, abrasion and moisture, and choosing the wrong one for a given deck is one of the most common reasons for short panel life. This guide compares the two and shows where each belongs.</p>

<h2>The Short Answer</h2>
<ul>
  <li><strong>Rubber panels</strong> are usually the better choice where the main problem is <strong>impact</strong>: large feed lumps, high drop heights, scalping and coarse primary decks.</li>
  <li><strong>Polyurethane panels</strong> are usually the better choice where the main problem is <strong>abrasion and fine sizing</strong>: medium and fine screening, wet screening, and decks that need a finer aperture or a larger open area.</li>
  <li>Many plants use <strong>both on the same screen</strong>: rubber at the feed end, polyurethane further down the deck.</li>
</ul>

<h2>Side-by-Side Comparison</h2>
<table style="width:100%;border-collapse:collapse;margin:16px 0">
  <thead>
    <tr style="background:#f1f5f9">
      <th style="padding:10px;text-align:left;border:1px solid #e2e8f0">Property</th>
      <th style="padding:10px;text-align:left;border:1px solid #e2e8f0">Rubber panels</th>
      <th style="padding:10px;text-align:left;border:1px solid #e2e8f0">Polyurethane panels</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td style="padding:10px;border:1px solid #e2e8f0"><strong>Impact absorption</strong></td>
      <td style="padding:10px;border:1px solid #e2e8f0">Very good; the material absorbs and rebounds from heavy impacts</td>
      <td style="padding:10px;border:1px solid #e2e8f0">Good in softer grades; harder grades are less forgiving under heavy lumps</td>
    </tr>
    <tr>
      <td style="padding:10px;border:1px solid #e2e8f0"><strong>Abrasion resistance</strong></td>
      <td style="padding:10px;border:1px solid #e2e8f0">Good against coarse, sharp rock; wears faster in fine, wet, abrasive slurry</td>
      <td style="padding:10px;border:1px solid #e2e8f0">Typically several times better than natural rubber in abrasive medium and fine duty</td>
    </tr>
    <tr>
      <td style="padding:10px;border:1px solid #e2e8f0"><strong>Aperture range</strong></td>
      <td style="padding:10px;border:1px solid #e2e8f0">Generally used for coarser apertures</td>
      <td style="padding:10px;border:1px solid #e2e8f0">Can be produced with finer apertures and a larger open area</td>
    </tr>
    <tr>
      <td style="padding:10px;border:1px solid #e2e8f0"><strong>Oil, ozone and sunlight</strong></td>
      <td style="padding:10px;border:1px solid #e2e8f0">Natural rubber is sensitive to oil and ozone; synthetic grades improve this</td>
      <td style="padding:10px;border:1px solid #e2e8f0">Good resistance to oils, ozone and oxygen</td>
    </tr>
    <tr>
      <td style="padding:10px;border:1px solid #e2e8f0"><strong>Weight</strong></td>
      <td style="padding:10px;border:1px solid #e2e8f0">Heavier per panel</td>
      <td style="padding:10px;border:1px solid #e2e8f0">Lighter, easier to handle and change</td>
    </tr>
    <tr>
      <td style="padding:10px;border:1px solid #e2e8f0"><strong>Noise</strong></td>
      <td style="padding:10px;border:1px solid #e2e8f0">Low</td>
      <td style="padding:10px;border:1px solid #e2e8f0">Low</td>
    </tr>
    <tr>
      <td style="padding:10px;border:1px solid #e2e8f0"><strong>Typical position</strong></td>
      <td style="padding:10px;border:1px solid #e2e8f0">Feed end, scalping and coarse decks</td>
      <td style="padding:10px;border:1px solid #e2e8f0">Mid and lower decks, fine and wet screening</td>
    </tr>
  </tbody>
</table>
<p>These are general tendencies, not guarantees. Compound, hardness and panel design all change the result, so use the table to narrow the choice and confirm it with a trial deck.</p>

<h2>Where Rubber Panels Fit</h2>
<p>Rubber's strength is its resilience. When large lumps fall onto the deck, the rubber deforms and recovers instead of cracking or transferring the full shock into the frame. That makes rubber panels a natural choice for:</p>
<ul>
  <li>The feed end of a screen, where material lands from a conveyor or crusher discharge</li>
  <li>Scalping and primary decks in hard rock and quarry operations</li>
  <li>Coarse screening with large apertures and heavy loads</li>
</ul>
<p>Rubber is also less sensitive to the occasional oversize piece or tramp item, which can damage a harder panel.</p>

<h2>Where Polyurethane Panels Fit</h2>
<p>Polyurethane's strength is wear life in abrasive duty and the freedom to make fine, accurate apertures. It is usually preferred for:</p>
<ul>
  <li>Medium and fine screening, including wet screening of sand, coal and mineral slurries</li>
  <li>Decks where open area and a precise cut size matter</li>
  <li>Applications with oil or ozone exposure, or where lighter panels speed up change-outs</li>
</ul>
<p>The material properties behind this are covered in our article on <a href="polyurethane-screen-panel-properties">polyurethane screen panel properties</a>, and for wet fine duty see the <a href="dewatering-screen-panels-selection-guide">dewatering screen panel selection guide</a>.</p>

<h2>Using Both on the Same Deck</h2>
<p>The two materials are not rivals on every deck. A common arrangement is rubber panels across the feed end, where the impact is, and polyurethane panels over the rest of the deck, where abrasion and accurate sizing dominate. Modular panels make this easy because each section can be specified and replaced on its own, so the worn feed-end panels can be changed without touching the rest of the deck.</p>

<h2>Selection Checklist</h2>
<ol>
  <li><strong>Feed size and drop height.</strong> Large lumps and high drops point to rubber at the impact zone.</li>
  <li><strong>Cut size.</strong> The finer the required aperture, the more likely polyurethane is the practical option.</li>
  <li><strong>Abrasiveness and moisture.</strong> Fine, wet, abrasive feeds usually favour polyurethane.</li>
  <li><strong>Contamination.</strong> Oil, grease or strong sunlight exposure favours polyurethane or a synthetic rubber compound.</li>
  <li><strong>Handling.</strong> If panels are changed by hand in a confined space, weight matters.</li>
  <li><strong>Blinding risk.</strong> Sticky or near-size material needs the right aperture shape in either material; see our guide to <a href="how-to-prevent-screen-hole-clogging">preventing screen hole clogging</a>.</li>
</ol>

<h2>Common Mistakes</h2>
<ul>
  <li><strong>Using one material across the whole deck by default</strong> instead of matching each zone to its main wear mechanism.</li>
  <li><strong>Choosing by price per panel</strong> instead of cost per tonne screened, which includes panel life and downtime.</li>
  <li><strong>Ignoring hardness.</strong> Within each material, the hardness grade changes both impact tolerance and wear life.</li>
  <li><strong>Skipping a trial.</strong> A few panels on one deck usually tell you more than a datasheet.</li>
</ul>

<h2>What to Send Us for a Recommendation</h2>
<p>To recommend rubber, polyurethane or a combination for your screen, send us:</p>
<ul>
  <li>Screen make and model, deck dimensions and the panel fixing system</li>
  <li>Material type, feed size and drop height onto the deck</li>
  <li>Required cut size and throughput</li>
  <li>Moisture, any oil exposure, and your current panel type and service life</li>
</ul>
<p>We manufacture custom rubber and polyurethane screen panels to fit any vibrating screen, with lead times of 7–15 working days. Contact our engineering team at contact.contact@screenmesh.org for a recommendation and quote.</p>
    `.trim(),
  },
  {
    slug: "dewatering-screen-panels-selection-guide",
    title: "Dewatering Screen Panels: A Selection Guide for Sand, Coal Fines and Tailings",
    date: "2026-10-20",
    readTime: "7 min read",
    description:
      "How to choose dewatering screen panels: polyurethane vs wedge wire vs rubber, slot width, panel layout and the operating problems that point to the wrong panel. A practical guide for sand plants, coal preparation and tailings operations.",
    keywords: [
      "dewatering screen panels",
      "dewatering screen media",
      "polyurethane dewatering panels",
      "sand dewatering screen",
      "coal fines dewatering",
    ],
    content: `
<p>A dewatering screen has one job: take a wet slurry of sand, coal fines or tailings and discharge a stackable product with as little water — and as little lost fine material — as possible. The screen panels decide most of that result. The wrong panel either lets valuable fines escape with the water or blinds and floods the deck. This guide explains how to choose dewatering screen panels for your application.</p>

<h2>How a Dewatering Screen Works</h2>
<p>Most dewatering screens are high-frequency linear-motion screens with a deck that slopes slightly upward toward the discharge end. Slurry is fed onto the deck, and the vibration and the uphill slope build up a bed of material. That bed acts as a filter: water drains down through it and out through the panel slots, while the solids are conveyed up and over a discharge weir as a drained cake.</p>
<p>Because the bed of material does most of the filtering, the panel's job is to drain water quickly, hold back the solids above the cut size, and resist the constant abrasion of wet, sharp particles. Those three demands — drainage, retention and wear life — drive every selection decision below.</p>

<h2>Common Applications</h2>
<ul>
  <li><strong>Manufactured and natural sand plants</strong> — dewatering washed sand after cyclones or a sand washer, often combined with a fine sand recovery unit</li>
  <li><strong>Coal preparation</strong> — dewatering coal fines and middlings before stockpiling or centrifuges</li>
  <li><strong>Mineral processing and tailings</strong> — recovering water from tailings and producing a stackable product for dry stacking</li>
  <li><strong>Aggregate washing</strong> — removing water from washed fine aggregate so it can be stockpiled and shipped</li>
</ul>

<h2>Panel Materials Compared</h2>
<table style="width:100%;border-collapse:collapse;margin:16px 0">
  <thead>
    <tr style="background:#f1f5f9">
      <th style="padding:10px;text-align:left;border:1px solid #e2e8f0">Panel type</th>
      <th style="padding:10px;text-align:left;border:1px solid #e2e8f0">Strengths</th>
      <th style="padding:10px;text-align:left;border:1px solid #e2e8f0">Limitations</th>
      <th style="padding:10px;text-align:left;border:1px solid #e2e8f0">Best fit</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td style="padding:10px;border:1px solid #e2e8f0"><strong>Polyurethane slotted panels</strong></td>
      <td style="padding:10px;border:1px solid #e2e8f0">Long wear life in abrasive slurry, tapered slots resist blinding, modular and quick to replace, low noise</td>
      <td style="padding:10px;border:1px solid #e2e8f0">Lower open area than wedge wire at the same slot width</td>
      <td style="padding:10px;border:1px solid #e2e8f0">Sand, aggregate and abrasive mineral slurries — the most common choice</td>
    </tr>
    <tr>
      <td style="padding:10px;border:1px solid #e2e8f0"><strong>Wedge wire (profile wire) panels</strong></td>
      <td style="padding:10px;border:1px solid #e2e8f0">High open area and fast drainage, precise slot widths, stainless steel options</td>
      <td style="padding:10px;border:1px solid #e2e8f0">Wears faster in highly abrasive feeds; damaged sections are harder to replace locally</td>
      <td style="padding:10px;border:1px solid #e2e8f0">Coal fines and low-abrasion feeds where drainage capacity matters most</td>
    </tr>
    <tr>
      <td style="padding:10px;border:1px solid #e2e8f0"><strong>Rubber panels</strong></td>
      <td style="padding:10px;border:1px solid #e2e8f0">Good impact absorption</td>
      <td style="padding:10px;border:1px solid #e2e8f0">Less suited to fine slots; lower abrasion resistance than polyurethane in fine wet screening</td>
      <td style="padding:10px;border:1px solid #e2e8f0">Feed-box and impact zones rather than the main dewatering area</td>
    </tr>
  </tbody>
</table>
<p>For a deeper look at why polyurethane performs well in wet, abrasive service, see our article on <a href="polyurethane-screen-panel-properties">polyurethane screen panel properties</a>.</p>

<h2>Choosing the Slot Width</h2>
<p>Slot width is the most important specification. Dewatering panels typically use slots in the range of <strong>0.25–1.0 mm</strong>, chosen from the particle size distribution of the feed:</p>
<ul>
  <li><strong>Too wide</strong> — fine product passes through the panels with the water, reducing yield and loading the water circuit with solids</li>
  <li><strong>Too narrow</strong> — drainage slows, the bed stays wet, and near-size particles wedge into the slots and blind the deck</li>
</ul>
<p>Because the bed of material retains particles finer than the slot itself, the slot can often be somewhat wider than the finest particle you need to keep. The right value depends on your feed grading and on the fines content you can tolerate in the underflow, so it is best decided from a sieve analysis of the actual feed.</p>
<p>Slot orientation relative to the direction of material flow also affects the balance between drainage and fines retention. Tell your supplier which matters more in your plant — drier product or less fines loss — so the panels can be set up accordingly.</p>

<h2>Panel Layout on the Deck</h2>
<p>A dewatering deck is rarely one panel type from end to end. A typical layout uses:</p>
<ul>
  <li><strong>Feed zone:</strong> blank or heavier-duty panels where the slurry lands, to take the impact and spread the flow</li>
  <li><strong>Dewatering zone:</strong> slotted panels across most of the deck, where the bed forms and drains</li>
  <li><strong>Discharge end:</strong> a weir or dam that holds the bed at the right depth before the product spills over</li>
</ul>
<p>Wear is usually heaviest in the feed zone. With modular panels, those panels can be replaced on their own instead of changing the whole deck.</p>

<h2>Problems That Point to the Wrong Panel</h2>
<h3>Fine material in the underflow water</h3>
<p>Check whether the slots have worn wider than their original size. If the panels are new, the slot width may be too wide for the feed, or the bed may be too thin to filter effectively.</p>

<h3>Product discharging too wet</h3>
<p>Often a sign of blinded panels, too little open area, or a feed that is too dilute to build a proper bed. Inspect the panels for plugged slots before changing operating settings.</p>

<h3>Rapid blinding</h3>
<p>Near-size particles wedging in straight-walled slots are a common cause. Tapered slots, which widen toward the underside, let particles that enter a slot pass through instead of locking in place. Our guide to <a href="how-to-prevent-screen-hole-clogging">preventing screen hole clogging</a> covers further measures.</p>

<h3>Short panel life in the feed zone</h3>
<p>The feed zone may need a thicker or more impact-resistant panel, or a change to how the slurry is delivered onto the deck.</p>

<h2>What to Send Us for a Quote</h2>
<p>To specify dewatering screen panels that fit your screen and your feed, send us:</p>
<ul>
  <li>Screen make and model, deck dimensions and the panel fixing system (modular pin-and-sleeve, bolted, or tensioned)</li>
  <li>Material type and a particle size distribution of the feed</li>
  <li>Required cut size and the fines loss you can accept</li>
  <li>Feed solids concentration and throughput (t/h)</li>
  <li>Current panel type, slot width and service life, if you are replacing existing panels</li>
</ul>
<p>We manufacture custom dewatering screen panels in polyurethane, wedge wire and rubber to fit any vibrating screen, with lead times of 7–15 working days. Contact our engineering team at contact.contact@screenmesh.org for a recommendation and quote.</p>
    `.trim(),
  },
  {
    slug: "common-causes-of-screen-mesh-clogging",
    title: "Common Causes of Screen Mesh Clogging in Vibrating Screens",
    date: "2024-03-15",
    readTime: "5 min read",
    description:
      "Understanding why vibrating screen mesh clogs is the first step to solving it. This guide covers the seven most common causes of screen blinding and how anti-clogging screen technology addresses each one.",
    keywords: [
      "screen mesh clogging",
      "vibrating screen blinding",
      "anti-clogging screen",
      "mining screen maintenance",
      "screen mesh problems",
    ],
    content: `
<p>Screen mesh clogging — also called screen blinding — is one of the most common causes of reduced screening efficiency in mining, coal processing and aggregate operations. Understanding the root causes is essential before selecting the right screen media or maintenance strategy.</p>

<h2>Seven Common Causes of Screen Mesh Clogging</h2>

<h3>1. High Proportion of Near-Mesh Particles</h3>
<p>When a large percentage of feed particles have dimensions close to the aperture size, they are more likely to wedge partially into the opening without passing through. This is particularly common in tightly graded feeds and is one of the hardest clogging types to resolve without changing screen aperture or feed preparation.</p>

<h3>2. High Moisture Content in Feed Material</h3>
<p>Moisture causes fine particles to clump together and stick to wire surfaces and aperture edges. Once a layer of wet fines coats the screen surface, screening efficiency drops rapidly. Material with moisture above 5% requires special screen media selection; above 8%, wet screening methods are recommended.</p>

<h3>3. Spherical Particles or Multi-Contact-Point Materials</h3>
<p>Round or spherical particles can roll into a square aperture at an angle and lock in place. Similarly, materials with irregular shapes that create multiple simultaneous contact points along the aperture edge are prone to bridging and jamming.</p>

<h3>4. Static Electricity Build-Up</h3>
<p>Dry, fine materials — particularly plastics, certain minerals and processed powders — can generate static charges that cause particles to cling to wire surfaces rather than passing through or discharging off the screen deck.</p>

<h3>5. Fibrous or Stringy Materials</h3>
<p>Plant matter, fibrous ores or recycled materials with elongated, flexible particles tend to wrap around wire intersections and build up across apertures, forming a mat that progressively reduces open area.</p>

<h3>6. High Proportion of Flat or Flaky Particles</h3>
<p>Flat particles can orient themselves parallel to the screen surface and span multiple apertures simultaneously, or enter an opening at an angle and lock against the aperture wall. Changing the upstream crushing method (e.g., from impact to compression crushing) can reduce the proportion of flat particles in the feed.</p>

<h3>7. Wire Diameter Too Large or Poor Aperture Design</h3>
<p>For woven wire screens, using wire that is too heavy relative to the aperture size reduces the open area and increases the likelihood of particles bridging. For rubber and polyurethane panels, apertures that are not tapered — that is, not wider at the bottom than the top — trap particles that partially enter but cannot pass through.</p>

<h2>How Anti-Clogging Screen Mesh Solves These Problems</h2>
<p>Anti-clogging screen mesh expands the concept of a flat, fixed two-dimensional aperture into a dynamic, three-dimensional variable opening. Under random vibration, secondary vibration is generated between adjacent screen bars, creating a continuous differential vibration effect that constantly varies the effective aperture shape and size during screening.</p>

<p>This self-cleaning mechanism delivers:</p>
<ul>
  <li>Approximately <strong>30% improvement in screening efficiency</strong> compared to fixed-aperture screens</li>
  <li>Substantially reduced blinding from near-mesh particles, wet fines and flat particles</li>
  <li>Lower maintenance frequency and screen change-out intervals</li>
</ul>

<p>For high-moisture coal feeds, sticky non-ferrous ore or fine aggregate applications where conventional screens blind quickly, anti-clogging screen panels are the most effective long-term solution.</p>

<h2>Summary</h2>
<p>Selecting the right screen media begins with identifying which clogging mechanism is dominant in your application. Contact our engineering team with your material type, moisture content, particle size distribution and throughput requirements — we will recommend the optimal aperture design, wire specification and panel type for your vibrating screen.</p>
    `.trim(),
  },
  {
    slug: "polyurethane-screen-panel-properties",
    title: "Polyurethane Screen Panels: Material Properties and Mining Applications",
    date: "2024-04-02",
    readTime: "6 min read",
    description:
      "Polyurethane (PU) screen panels combine the high strength of plastics with the elasticity of rubber. This article covers the key material properties that make PU panels a preferred screening media choice in mining and mineral processing.",
    keywords: [
      "polyurethane screen panels",
      "PU screen properties",
      "polyurethane screening media",
      "mining screen materials",
      "vibrating screen panels material",
    ],
    content: `
<p>Polyurethane (PU) elastomers occupy a unique position among engineering materials — bridging the gap between rigid plastics and flexible rubbers. For mining screen panels, this combination of properties makes polyurethane one of the most versatile and widely specified screening media materials available.</p>

<h2>What Is a Polyurethane Elastomer?</h2>
<p>Polyurethane elastomers are a class of synthetic polymer that are formed by the reaction of a polyol with a diisocyanate. The resulting material exhibits characteristics of both rubber (high elasticity, energy absorption) and engineering plastic (high tensile strength, load-bearing capacity). This dual nature is what makes PU screen panels perform where conventional rubber or steel mesh panels fail.</p>

<h2>Key Properties of Polyurethane Screen Panels</h2>

<h3>1. Wide Hardness Range</h3>
<p>PU screen panels can be manufactured across an extremely broad hardness spectrum — from Shore A 10 (very soft, gel-like) through to Shore D 80 (semi-rigid). This allows panel hardness to be precisely matched to the application: softer grades for fine wet screening with high open area, harder grades for heavy coarse material with high impact loads.</p>

<h3>2. High Tensile Strength and Load Capacity</h3>
<p>At equivalent hardness to natural rubber, polyurethane panels offer significantly higher tensile strength and load capacity. At the harder end of the range, impact resistance and flexural strength exceed most engineering plastics. This means PU panels withstand the high-amplitude, high-frequency dynamic loads of mining vibrating screens without fatigue failure.</p>

<h3>3. Outstanding Wear Resistance</h3>
<p>PU screen panels exhibit exceptional abrasion resistance, with typical values in the range of <strong>0.01–0.10 cm³ per 1.61 km</strong> (Taber wear index). This is approximately <strong>3 to 5 times better than natural rubber</strong>, which directly translates to panel life 3–5× longer in abrasive applications such as iron ore, hard rock aggregate and coal screening.</p>

<h3>4. Oil and Chemical Resistance</h3>
<p>As a strongly polar polymer compound, polyurethane has very low affinity for non-polar mineral oils. PU screen panels resist attack from fuel oils, machine lubricants and hydraulic fluids — a significant advantage in processing environments where oil contamination of feed material is possible.</p>

<h3>5. Ozone and Oxygen Resistance</h3>
<p>Unlike natural rubber, which degrades through surface cracking when exposed to atmospheric ozone, polyurethane exhibits excellent ozone and oxygen resistance. This makes PU panels suitable for outdoor stockpile and reclaim screening applications with extended service life.</p>

<h3>6. Vibration Damping and Energy Absorption</h3>
<p>PU elastomers absorb and dissipate vibration energy effectively. In screen panel applications this means panels flex slightly under load, reducing peak stresses at wire or bar intersections and extending structural fatigue life. The same property makes PU products suitable as spring and buffer elements in vibrating equipment.</p>

<h3>7. Low-Temperature Performance</h3>
<p>Polyurethane maintains its mechanical properties at temperatures well below the freezing point of water, making it suitable for open-pit mining operations in cold climates where rubber panels can become stiff and brittle.</p>

<h3>8. Radiation Resistance</h3>
<p>PU retains satisfactory performance under high-energy radiation exposure, a relevant property for certain mineral processing and nuclear waste screening applications.</p>

<h3>9. Machinability</h3>
<p>Polyurethane can be machined, drilled and shaped using standard workshop equipment. This allows custom panel geometries, specialised aperture profiles and non-standard fixing systems to be produced at reasonable cost.</p>

<h2>Selecting PU Screen Panel Hardness for Your Application</h2>
<table style="width:100%;border-collapse:collapse;margin:16px 0">
  <thead>
    <tr style="background:#f1f5f9">
      <th style="padding:10px;text-align:left;border:1px solid #e2e8f0">Hardness Range</th>
      <th style="padding:10px;text-align:left;border:1px solid #e2e8f0">Typical Application</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td style="padding:10px;border:1px solid #e2e8f0">Shore A 40–60</td>
      <td style="padding:10px;border:1px solid #e2e8f0">Fine wet screening, dewatering, high open-area applications</td>
    </tr>
    <tr>
      <td style="padding:10px;border:1px solid #e2e8f0">Shore A 60–80</td>
      <td style="padding:10px;border:1px solid #e2e8f0">General mineral classification, coal sizing, aggregate screening</td>
    </tr>
    <tr>
      <td style="padding:10px;border:1px solid #e2e8f0">Shore A 80–95</td>
      <td style="padding:10px;border:1px solid #e2e8f0">Heavy-duty coarse screening, high-impact primary deck applications</td>
    </tr>
  </tbody>
</table>

<p>Our engineering team can advise on the optimal PU compound and aperture configuration for your specific vibrating screen, material type and throughput requirements.</p>
    `.trim(),
  },
  {
    slug: "vibrating-screen-performance-and-screen-mesh",
    title: "How Vibrating Screen Setup Affects Screening Performance",
    date: "2024-05-10",
    readTime: "5 min read",
    description:
      "Poor screening efficiency is rarely caused by screen mesh quality alone. This guide covers five common vibrating screen setup and installation issues that directly affect material flow and screening performance.",
    keywords: [
      "vibrating screen performance",
      "screen mesh installation",
      "screening efficiency",
      "vibrating screen setup",
      "mining screen troubleshooting",
    ],
    content: `
<p>When a vibrating screen produces inconsistent or poor screening results, the instinct is often to blame the screen mesh. In practice, most screening performance problems trace back to installation, setup or operational issues rather than screen media quality. Understanding these root causes allows operators to diagnose and resolve problems faster and with less downtime.</p>

<h2>The Five Most Common Setup Problems and Their Solutions</h2>

<h3>Problem 1: Material Moving Irregularly Across the Screen Deck</h3>
<p><strong>Symptoms:</strong> Screen mesh is correctly tensioned, motor eccentric angle is set correctly, but material does not travel in a straight, uniform path across the deck.</p>
<p><strong>Cause:</strong> The vibrating screen frame is not sitting on a level surface. Even a small deviation from level causes asymmetric material flow.</p>
<p><strong>Solution:</strong> Re-level the screen frame. Check with a spirit level in both the longitudinal and transverse directions. Adjust support feet or chocking until the frame is level before restarting.</p>

<h3>Problem 2: Inconsistent Material Distribution Despite Correct Setup</h3>
<p><strong>Symptoms:</strong> Screen is level, mesh is tight, motor settings are correct, but material flow across the deck is still uneven.</p>
<p><strong>Cause:</strong> Feed rate to the screen is inconsistent or pulsing. Variable feed creates varying material depth on the deck, which produces non-uniform screening.</p>
<p><strong>Solution:</strong> Stabilise the feed system upstream of the screen. Install a feed hopper or surge bin with a controlled discharge if the feed is arriving in batches. A uniform, steady feed rate is essential for consistent screening efficiency.</p>

<h3>Problem 3: Grooves Forming on the Screen Surface</h3>
<p><strong>Symptoms:</strong> Visible wear channels or grooves running along the screen surface in the direction of material travel. Material moves irregularly.</p>
<p><strong>Cause:</strong> The screen mesh is not tensioned sufficiently. A loose screen deflects and concentrates material loading along specific lines rather than distributing it evenly across the full deck width.</p>
<p><strong>Solution:</strong> Remove the screen panel and re-tension it by tightening the outer locking ring. The panel should be uniformly taut across the entire deck area with no sagging or loose zones.</p>

<h3>Problem 4: Material Concentrating in the Centre of the Deck</h3>
<p><strong>Symptoms:</strong> Most of the feed material piles up in the centre zone of the screen rather than spreading and moving forward.</p>
<p><strong>Cause:</strong> The eccentric force is too low. The angle between the upper and lower eccentric blocks on the vibrating motor has been set too large, reducing the effective eccentric moment and vibration amplitude.</p>
<p><strong>Solution:</strong> Reduce the angle between the upper and lower eccentric blocks on both vibrating motors. This increases the eccentric moment and vibration amplitude, giving material sufficient energy to travel across the full deck length.</p>

<h3>Problem 5: Material Scattering to the Edges of the Deck</h3>
<p><strong>Symptoms:</strong> Material spreads out to the sides of the screen deck and may discharge over the screen edges rather than progressing along the deck.</p>
<p><strong>Cause:</strong> Eccentric force is too high. The angle between eccentric blocks is too small, producing excessive vibration amplitude that causes material to travel too quickly and scatter sideways.</p>
<p><strong>Solution:</strong> Increase the angle between the upper and lower eccentric blocks. Reducing the eccentric moment brings material travel speed and path within the designed operating range.</p>

<h2>Preventive Maintenance Checklist</h2>
<ul>
  <li>Check screen frame levelness at installation and after any maintenance shutdown</li>
  <li>Verify eccentric block angles match the original commissioning settings after motor or bearing work</li>
  <li>Inspect screen tension weekly in the first month of operation for new installations</li>
  <li>Monitor feed rate consistency upstream — irregular feeding is a common overlooked cause of poor performance</li>
  <li>Listen for changes in the sound signature of the vibrating screen during operation — unusual resonances or impacts can indicate loose panels or structural issues before they become visible</li>
</ul>

<p>If you have addressed all of the above and still experience poor screening performance, contact our technical team. We can review your screen panel specification, aperture size and vibrating screen parameters to identify whether a change in screen media type or configuration is needed.</p>
    `.trim(),
  },
  {
    slug: "how-to-prevent-screen-hole-clogging",
    title: "How to Prevent Screen Hole Clogging: Practical Measures for Mining Operations",
    date: "2024-06-18",
    readTime: "7 min read",
    description:
      "Screen hole clogging costs mining operations in downtime, lost throughput and premature screen wear. This guide covers targeted measures to prevent clogging based on the specific cause — moisture, particle shape, static and more.",
    keywords: [
      "prevent screen clogging",
      "anti-clogging screen mesh",
      "vibrating screen maintenance",
      "screen blinding solutions",
      "mining screen efficiency",
    ],
    content: `
<p>Vibrating screen clogging is responsible for a significant proportion of unplanned downtime in mining, quarrying and mineral processing operations. Because the feed material particles are mostly irregular in shape, clogging causes are equally varied — and so are the solutions. Matching the preventive measure to the specific cause is the key to effective clogging control.</p>

<h2>Causes of Screen Hole Clogging</h2>
<p>The following are the most commonly encountered clogging mechanisms in practice:</p>
<ul>
  <li>High proportion of near-mesh particles (particles close to the aperture size)</li>
  <li>High feed moisture content</li>
  <li>Spherical particles or materials with multiple contact points against the aperture edge</li>
  <li>Static electricity build-up in dry fine materials</li>
  <li>Fibrous or stringy material components</li>
  <li>High proportion of flat or flaky particles</li>
  <li>Wire diameter too large relative to aperture size (woven wire screens)</li>
  <li>Aperture geometry not tapered — particles jam in parallel-sided apertures (especially rubber and polyurethane panels)</li>
</ul>

<h2>Targeted Prevention Measures</h2>

<h3>Moisture-Driven Clogging</h3>
<p>Moisture is the dominant clogging mechanism when material is fine-grained, has significant clay or fines content, and the required separation size is small.</p>
<ul>
  <li><strong>Moisture above 5%:</strong> If material drying is not feasible, select screen surfaces and aperture shapes specifically designed for wet material — typically wider spacings, anti-clogging profiles or polyurethane panels with self-cleaning aperture geometry.</li>
  <li><strong>Moisture above 8%:</strong> Adopt wet screening. Adding water to the screen deck while screening separates fine particles in suspension and prevents them from adhering to the screen surface. Wet screening is standard practice in coal washing plants and many non-ferrous mineral processing circuits.</li>
</ul>

<h3>Flat and Flaky Particle Clogging</h3>
<p>Flat particles are produced in high proportions by certain crushing methods, particularly impact crushing of laminated or layered rock types. Prevention measures:</p>
<ul>
  <li>Change the upstream crushing method — compression crushing (jaw or cone) generally produces more cubical particles than impact crushing for materials prone to flat fracture.</li>
  <li>Adjust size distribution between crushing stages to reduce the proportion of near-mesh flat particles reaching the screen.</li>
  <li>Use elongated or slotted apertures rather than square apertures — flat particles are more likely to pass through a slot aligned with the screen flow direction.</li>
</ul>

<h3>Screen Tension and Secondary Vibration</h3>
<p>Correct screen tension is one of the most effective and most overlooked measures for preventing clogging. When screen tension is set correctly, the screen surface undergoes slight secondary micro-vibration between each support bar contact point. This secondary motion continuously agitates particles sitting on or in the apertures, reducing the probability of wedging.</p>

<p><strong>Implementation:</strong> Replace standard rigid tensioning hooks with constant-force tensioning mechanisms — a spring-loaded tensioning bolt assembly that maintains consistent panel tension regardless of thermal expansion or vibration-induced relaxation. This approach is particularly effective for rubber and polyurethane panels where correct tension is critical to aperture self-cleaning behaviour.</p>

<h3>Anti-Clogging Screen Panel Selection</h3>
<p>For applications with persistent clogging problems that cannot be fully resolved through operational measures, anti-clogging screen panels provide a direct mechanical solution. These panels use a three-dimensional variable aperture geometry — as adjacent screen bars move under random vibration, the effective aperture width changes continuously, actively ejecting wedged particles and preventing mat formation.</p>

<h2>The Cost of Unresolved Clogging</h2>
<p>Vibrating screens are often positioned at the critical throughput bottleneck in a production circuit. A single unplanned screen stoppage can trigger a cascade of upstream and downstream shutdowns. For mining and coal operations, each day of forced production halt typically results in direct losses ranging from hundreds of thousands to over one million dollars, depending on operation scale.</p>

<p>Investing in the correct screen media specification and maintenance practices is one of the highest-return maintenance improvements available to mining operations. Contact our team with your application parameters for a screening media recommendation.</p>
    `.trim(),
  },
  {
    slug: "solving-polyurethane-screen-edge-leakage",
    title: "Solving Polyurethane Screen Edge Leakage: Causes and Fixes",
    date: "2024-07-05",
    readTime: "6 min read",
    description:
      "Edge leakage from polyurethane screen panels is a serious quality problem that is often not detected until significant off-spec material has been produced. This guide covers the three root causes and how to prevent each one.",
    keywords: [
      "polyurethane screen leakage",
      "PU screen installation",
      "screen mesh edge seal",
      "screening media maintenance",
      "polyurethane screen problems",
    ],
    content: `
<p>Edge leakage from polyurethane screen panels is among the most damaging quality defects in screening operations. In the best case, it allows oversized particles to bypass the screen and contaminate the undersize product. In the worst case, all material screened during the leakage period must be reprocessed — with direct impact on throughput, energy consumption and customer confidence.</p>

<p>The difficulty with PU screen edge leakage is that it frequently goes undetected for extended periods. The leakage point is at the panel edge, concealed between the panel and the screen frame — not visible from above during normal operation. By the time the problem is noticed, significant non-compliant material has usually already been produced.</p>

<h2>Three Root Causes of Edge Leakage</h2>

<h3>Cause 1: Substandard Panel Quality</h3>
<p>PU screen panels with insufficient dimensional accuracy — incorrect edge thickness, out-of-square geometry or poor surface finish on the sealing faces — will not seat correctly against the screen frame regardless of installation care. Key quality indicators to check when receiving panels:</p>
<ul>
  <li>Overall panel dimensions within ±2 mm of specification</li>
  <li>Edge thickness consistent across all four sides</li>
  <li>Sealing surface (the underside of the panel edge) smooth and free from mould release agent residue</li>
  <li>No voids, porosity or delamination at panel edges visible on cut sections</li>
</ul>

<h3>Cause 2: Incorrect Installation</h3>
<p>Incorrect installation during panel change-out is the most frequent cause of early-life edge leakage, and it typically results from two distinct errors:</p>

<h4>Error A — Damaging the Frame During Removal</h4>
<p>When old panels are removed, the most common method is to fix a hook or chain to the panel and pull it free with mechanical assistance. If the panel is pulled with excessive force or at an angle, uneven stress is applied to the four corners of the screen frame, causing distortion that prevents the replacement panel from seating evenly.</p>
<p><strong>Correct removal procedure:</strong> Start with slow, light tension and increase gradually. If resistance is felt, stop immediately, identify the cause (a jammed edge, a corroded bolt, a bent frame section) and address it before resuming. Pulling through resistance risks permanent frame damage.</p>

<h4>Error B — Poor Seating of the New Panel</h4>
<p>When installing the replacement panel:</p>
<ol>
  <li>Before placing the new panel, clear all stone, ore and debris from the screen frame seating surfaces and from beneath the screen deck. Even a small piece of material trapped under the panel edge will create a gap and a leakage path.</li>
  <li>Lower the panel into position and press all four edges firmly down onto the frame surface. Visually check from the side that the panel edge is flush against the frame with no visible gaps.</li>
  <li>Tighten the tensioning plates (side clamping strips) first — these pull the panel into the frame and compress the sealing faces.</li>
  <li>Only after the tensioning plates are secure, tighten the deck fixing bolts. Tightening the bolts before the panel is properly tensioned risks locking a misaligned panel in place.</li>
</ol>

<h3>Cause 3: Inadequate Maintenance</h3>
<p>New PU screen panels typically have a low defect rate in the first few weeks of service. However, panels that are not inspected regularly will develop edge seal deterioration that progresses silently until it becomes a full leakage failure.</p>

<p><strong>Recommended inspection schedule:</strong></p>
<ul>
  <li><strong>At 30 days</strong> of operation: first detailed edge inspection. Check the particle size distribution of the undersize product for any coarser fraction that may indicate bypass. Physically check tensioning plate bolt torque.</li>
  <li><strong>Ongoing, weekly:</strong> listen for changes in the sound profile of the screen during operation — a panel that has shifted or partially lifted produces a distinct change in vibration note. Check undersize product quality visually.</li>
  <li><strong>At every panel change-out:</strong> inspect the frame seating surface for wear, corrosion or deformation before installing the new panel.</li>
</ul>

<h2>Summary</h2>
<p>Edge leakage is almost always preventable through a combination of quality panel supply, disciplined installation procedure and consistent maintenance inspection. The time invested in correct installation — typically an extra 15–20 minutes per panel change compared to a rushed approach — pays back many times over in avoided reprocessing costs and maintained product quality.</p>

<p>If you are experiencing persistent edge leakage despite correct installation, contact our team — the issue may be traceable to a panel dimension tolerance that we can adjust in the manufacturing specification.</p>
    `.trim(),
  },
]

const DEWATERING_SLUG = "dewatering-screen-panels-selection-guide"

const translationsByLang: Record<string, Record<string, BlogPostText>> = {
  es: esPosts,
  fr: frPosts,
  ru: ruPosts,
  ar: arPosts,
}

export const blogPosts: BlogPost[] = basePosts.map((post) => {
  const translations: Record<string, BlogPostText> = {}
  for (const [lang, posts] of Object.entries(translationsByLang)) {
    const t = posts[post.slug] ?? (post.slug === DEWATERING_SLUG ? dewateringTranslations[lang] : undefined)
    if (t) translations[lang] = t
  }
  return { ...post, translations }
})

export function getBlogPost(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug)
}
