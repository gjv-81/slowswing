// The Slow Swing — blog posts. THIS FILE IS THE ONLY PLACE POSTS LIVE.
// index.html loads it with <script src="posts.js"> before its own script.
//
// Editing rules (they exist because a post was once destroyed by two chats
// editing the same file):
//   * Blog work edits ONLY this file. Site/UI work edits ONLY index.html.
//   * Edit in place on the Mac (or re-stage immediately before editing and
//     commit with the mtime guard). Never write from an old copy. Never force.
//   * Newest post first. cat.cls = start|case|lesson|note.
//   * After editing, check it parses:  node -e "require('./site/posts.js')"
//     (it just defines POSTS; nothing else runs).
const POSTS = [
  {
    slug:'same-stock-four-times', cat:{label:'Case study', cls:'case'}, icon:'🔁', sample:false,
    published:true,
    author:'GJ Singh', date:'Dec 19, 2026', read:'5 min read',
    title:`The same stock, four times`,
    excerpt:`Zscaler has appeared on our board four times this year. The first time it was a wreck. The fourth time it was one of the strongest names in the market. Same model, same scoring method, four different setups.`,
    body:`<style>
.zspost table{border-collapse:collapse; width:100%; margin:20px 0; font-size:14.5px}
.zspost th,.zspost td{padding:9px 12px; border-bottom:1px solid #e2e8f0; text-align:left}
.zspost th{font-size:12px; letter-spacing:.06em; text-transform:uppercase; color:#64748b; font-weight:800}
.zspost td.v{font-weight:700}
.zspost .good{color:#166534; font-weight:800}
.zspost .bad{color:#b91c1c; font-weight:800}
.zspost .mut{color:#64748b; font-weight:600}
.zspost .phx{color:#7c3aed; font-weight:800}
.zspost .spr{color:#b45309; font-weight:800}
.zspost .tscroll{overflow-x:auto; -webkit-overflow-scrolling:touch; margin:20px 0}
.zspost .tscroll table{margin:0; min-width:680px}
.zspost td:nth-child(2),.zspost td:nth-child(3),.zspost td.mut{white-space:nowrap}
@media (max-width:560px){.zspost th,.zspost td{padding:8px 9px; font-size:13.5px}}
</style>
<div class="zspost">
  <p><b>Zscaler</b>&nbsp;<a class="tklink" data-nav="track">ZS</a> has qualified four times in 2026.</p>

  <p>That is unusual, and what makes it interesting is not the number. It is that the four look nothing alike.</p>

  <div class="tscroll">
  <table>
    <tr><th></th><th>Date</th><th>Setup</th><th>2 weeks</th><th>4 weeks</th><th>Peak within 12 weeks</th><th>Worst dip in those 4 weeks</th></tr>
    <tr><td>1</td><td>20 Jul</td><td class="phx">Phoenix</td><td class="v good">+4.8%</td><td class="v good">+25.2%</td><td class="v good">+61.0% <span class="mut">(12 weeks)</span></td><td class="v bad">&minus;5.5%</td></tr>
    <tr><td>2</td><td>14 Aug</td><td class="phx">Phoenix</td><td class="v bad">&minus;3.0%</td><td class="v">+0.9%</td><td class="v good">+41.0% <span class="mut">(10 weeks)</span></td><td class="v bad">&minus;16.2%</td></tr>
    <tr><td>3</td><td>8 Sep</td><td class="phx">Phoenix</td><td class="v good">+26.9%</td><td class="v good">+28.2%</td><td class="v good">+61.7% <span class="mut">(7 weeks)</span></td><td class="v bad">&minus;3.9%</td></tr>
    <tr><td>4</td><td>8 Dec</td><td class="spr">Sprinter</td><td class="mut">too early</td><td class="mut">too early</td><td class="v">+6.9% <span class="mut">so far</span></td><td class="v bad">&minus;9.9% <span class="mut">so far</span></td></tr>
  </table>
  </div>

  <p>The peak is the highest the price reached. It is not a return anyone earned, because nobody sells at the top.</p>

  <h2>What changed between the first and the fourth</h2>

  <p>In July, ZS was a damaged stock. It had been cut in half. The model picked it up as a <span class="phx">Phoenix</span>, which is our setup for good companies the market has marked down and forgotten.</p>

  <p>It picked it up twice more on the way back, in August and September, as the recovery built.</p>

  <p>Then came something our model cannot see. On 23 November, CrowdStrike agreed to buy Zscaler in an all-stock deal. ZS rose about 18% that day.</p>

  <p>Since then ZS has not traded on its own story. Each ZS share is due to become 1.135 CrowdStrike shares, so ZS now moves with CrowdStrike.</p>

  <p>On 3 December, <b>Zscaler</b>&nbsp;<a class="tklink" data-nav="track">ZS</a> made a new high for the year. CrowdStrike rose more than 13% that day, and ZS rose with it.</p>

  <p>Five days later the model flagged it again. This time not as a Phoenix. There was nothing marked down about it any more. It qualified as a <span class="spr">Sprinter</span>, our setup for strong stocks near their highs, which only adds a name after its first real pause.</p>

  <p>The July position is now up about <b>90%</b>. Part of that is the takeover premium.</p>

  <h2>The part worth sitting with</h2>

  <p>Look at row two.</p>

  <p>The August signal went nowhere for a month. Up 0.9% at four weeks, and down 16% at its worst along the way. Anyone judging it after a month would have called it a failure.</p>

  <p>Its peak came ten weeks in, at <b>+41%</b>.</p>

  <p>Three of the four moved quickly. One did nothing for a month and then did everything. We have no way of telling those apart on the day a name appears, and neither does anyone else.</p>

  <h2>What this actually shows</h2>

  <p>Our setups are not three separate products. They are three stages of the same thing.</p>

  <p>Phoenix finds a company the market has given up on. Sprinter finds one the market has already re-rated. ZS was both, five months apart, and the model made no judgement about the company in between. It only ever reacted to how the price behaved.</p>

  <p>That is also its blind spot. In December the price was strong because of a takeover, and the model had no way of knowing that. A stock under an agreed deal follows the buyer, not its own chart. So we have taken ZS out of future scans. The fourth entry stays on the record, as every signal does.</p>

  <p>The fourth one is nine days old and down 9.9% at its worst already. It may well not work. We are not writing this because the Sprinter entry has proved anything. We are writing it because one name happened to show the whole ladder inside a single year, and that does not come along often.</p>

  <p>We wrote about <b>Zscaler</b>&nbsp;<a class="tklink" data-nav="track">ZS</a> here once before, back in September, when the question was whether a good setup survives earnings. It did.</p>
</div>`,
    foot:`Educational research, not advice. Figures are from our live paper record as of 18 December 2026. Peaks are levels the price touched at its high, not returns anyone earned. These are open positions and the numbers will change. CrowdStrike agreed to acquire Zscaler on 23 November 2026; the deal has not closed. ZS carries a Watch grade on our quality gate, not High-Quality. The Slow Swing is not a broker-dealer or investment adviser.`
  },
  {
    slug:'spy-200-day-bounce', cat:{label:'Note', cls:'note'}, icon:'📊', sample:false,
    published:true,
    author:'GJ Singh', date:'Nov 29, 2026', read:'7 min read',
    title:`SPY is back at its 200 day average. Here is what happened the last 22 times.`,
    sub:`Here is what happened the last 22 times.`,
    excerpt:`On 20 November the market was 11.5% off its high. A week later it had bounced almost all the way back. We looked at every time this has happened since 1994. Then we looked at the eight cases that actually resemble this one.`,
    body:`<style>
.spypost table{border-collapse:collapse; width:100%; margin:20px 0; font-size:14.5px}
.spypost th,.spypost td{padding:9px 12px; border-bottom:1px solid #e2e8f0; text-align:left}
.spypost th{font-size:12px; letter-spacing:.06em; text-transform:uppercase; color:#64748b; font-weight:800}
.spypost td.v{font-weight:700}
.spypost .good{color:#166534; font-weight:800}
.spypost .bad{color:#b91c1c; font-weight:800}
.spypost .big{font-size:17px; font-weight:800}
.spypost mark.hl{background:#fef3c7; color:inherit; font-weight:700; padding:2px 4px; border-radius:3px; -webkit-box-decoration-break:clone; box-decoration-break:clone}
.spypost .tscroll{overflow-x:auto; -webkit-overflow-scrolling:touch; margin:20px 0}
.spypost .tscroll table{margin:0; min-width:460px}
@media (max-width:560px){.spypost th,.spypost td{padding:8px 9px; font-size:13.5px} .spypost .tscroll table{min-width:0}}
</style>
<div class="spypost">
  <p>On 20 November SPY closed at 690. That was 11.5% below its October high. It was also 5.5% below its 200 day average.</p>

  <p>By Friday it was back to 728. That is just under the average. The market is still up about 7% for the year.</p>

  <p>So the question is the obvious one. Is the low in? Or do we go back and test it?</p>

  <p>We looked at every similar case since 1994.</p>

  <h2>Most dips below the average are nothing</h2>

  <p>Since 1994, SPY has dropped below its 200 day average 39 times.</p>

  <p>Most of those were small. In 21 of the 39, price never got more than 3% below the line. The typical dip was over in about three weeks.</p>

  <p>The deeper ones behaved differently. Once SPY was 3% below the average, it fell at least 5 more points in 11 of 18 cases.</p>

  <p>So a stretched market is not a market about to turn. More often it has just got more stretched.</p>

  <h2>Deeper lows led to bigger rebounds</h2>

  <p>We measured the 60 trading days after the lowest day of each dip.</p>

  <div class="tscroll">
  <table>
    <tr><th>How deep the low was</th><th>Dips</th><th>Average gain over the next 60 days</th></tr>
    <tr><td>Within 3% of the average</td><td class="v">21</td><td class="v good">+6.9%</td></tr>
    <tr><td>3% to 10% below</td><td class="v">9</td><td class="v good">+10.5%</td></tr>
    <tr><td>More than 10% below</td><td class="v">8</td><td class="v good">+16.1%</td></tr>
  </table>
  </div>

  <p>There is a catch. Nobody rings a bell on the lowest day. You only know which row you were in later.</p>

  <h2>The 22 cases that match today</h2>

  <p>Here is the test we can actually use. SPY closes 5% or more below its 200 day average. Then it climbs back to within 1% of it.</p>

  <p>That is where we are now. It has happened 22 times before.</p>

  <table>
    <tr><th>What happened over the next 60 days</th><th>Cases</th></tr>
    <tr><td>Never came near the earlier low again</td><td class="v">15</td></tr>
    <tr><td>Came close to the low and held</td><td class="v">1</td></tr>
    <tr><td>Closed below the earlier low</td><td class="v bad">6</td></tr>
  </table>

  <p>That table answers one question. Did the low survive?</p>

  <p>Sixty days after the bounce, the median case gained <b>+5.8%</b>. The average gained <b>+2.6%</b>. Most outcomes were fine. A few were bad enough to drag the average down by half.</p>

  <p>Two things are worth noticing.</p>

  <p>The clean retest, where price returns to the low and holds, almost never happened. One case out of 22. Usually the low was just left behind. When it was not, price went straight through it.</p>

  <p><mark class="hl">And all six failures came in bear markets. 2000, 2002, 2008 and 2022.</mark></p>

  <h2>The part that applies to us</h2>

  <p>This bounce was fast. The dip was shallow. Those two things matter.</p>

  <p>The November low is only <b>5.3%</b> below Friday&rsquo;s close. In the past 22 cases the low was usually about <b>9%</b> away by this point.</p>

  <p>Now put that next to one more number. After those bounces, the median worst dip over the next 60 days was <b>5.0%</b>.</p>

  <p>So an ordinary pullback, the kind that happened in half of all cases, would take SPY right back to the November low. In most of the historical cases, the same ordinary pullback did not come close to the low.</p>

  <p>That is why we narrowed the sample. We kept only the cases where the low was near, like it is now.</p>

  <p>There are eight.</p>

  <table>
    <tr><th>Broke the low</th><th>Held</th></tr>
    <tr><td class="bad">October 2000</td><td class="good">July 2010</td></tr>
    <tr><td class="bad">March 2002</td><td class="good">September 2010</td></tr>
    <tr><td class="bad">May 2002</td><td class="good">November 2011</td></tr>
    <tr><td class="bad">March 2022</td><td class="good">January 2023</td></tr>
  </table>

  <p class="big">Four and four.</p>

  <p>Same shape on the chart. Same distance to the low. Half made a new low. Half did not.</p>

  <p>On the bounce day itself, the four that failed looked like the four that worked.</p>

  <h2>What we take from it</h2>

  <p><b>The lean is up.</b> Across all 22 cases the odds favoured higher prices two months later. Deeper lows produced bigger rebounds.</p>

  <p><b>The lean is thinner than it looks.</b> Narrow it to the eight cases that resemble today and it is a coin flip. The failures were 2000, 2002 and 2022.</p>

  <p>We also tested the opposite trade. Go short whenever SPY is below its 200 day average. Over 33 years that lost about 3% a year. <b>Simply holding gained about 12% a year. Being bearish because price is under a line has been expensive.</b></p>

  <p>A normal pullback after these bounces was about 5%. The low is 5.3% away. So a normal pullback would land right on it.</p>

  <p><b>Size your positions so that would not force your hand.</b></p>

  <p>Nothing changes on the board. The model does not read any of this. It keeps scoring the same way it always has. The market dial has been red since the week of 16 November.</p>
</div>`,
    foot:`Educational research, not advice. This is our own research on past prices. It describes what happened, not what will happen. Returns include dividends. Figures are as of the close on 27 November 2026. Twenty two cases is a small sample. Several of them sit inside the same bear market, so they are not independent. The group of eight was chosen after looking at the data. The Slow Swing is not a broker-dealer or investment adviser.`
  },
  {
    slug:'red-market-history', cat:{label:'Note', cls:'note'}, icon:'🚦', sample:false,
    published:true,
    author:'GJ Singh', date:'Nov 27, 2026', read:'5 min read',
    title:`What our setups did in every red market since 2017`,
    excerpt:`The market dial turned red last week. We went back through every red stretch since 2017 to see how our setups behaved. The average is the best of any zone. The average also hides two completely different markets.`,
    body:`<style>
.redpost table{border-collapse:collapse; width:100%; margin:20px 0; font-size:14.5px}
.redpost th,.redpost td{padding:9px 12px; border-bottom:1px solid #e2e8f0; text-align:left}
.redpost th{font-size:12px; letter-spacing:.06em; text-transform:uppercase; color:#64748b; font-weight:800}
.redpost td.v{font-weight:700}
.redpost .hi{font-weight:800}
.redpost .red{color:#b91c1c; font-weight:800}
.redpost .amber{color:#b45309; font-weight:800}
.redpost .green{color:#166534; font-weight:800}
.redpost .grey{color:#64748b; font-weight:800}
.redpost .tscroll{overflow-x:auto; -webkit-overflow-scrolling:touch; margin:20px 0}
.redpost .tscroll table{margin:0; min-width:600px}
.redpost .tscroll.yr table{min-width:460px}
.redpost .tnote{font-size:13.5px; line-height:1.55; color:#64748b; margin:8px 0 22px}
.redpost .tnote p{margin:0 0 6px; font-size:inherit; line-height:inherit; color:inherit}
.redpost sup{font-size:.7em; font-weight:700}
@media (max-width:560px){.redpost th,.redpost td{padding:8px 9px; font-size:13.5px}}
</style>
<div class="redpost">
  <p>Last week the market dial turned red. The question that follows is what that means for the board, so we went and looked.</p>

  <p>What follows is a backtest. It is our setups as the model would have generated them over the past ten years, not a record of signals we published at the time.</p>

  <h2>Red has been the best zone, on average</h2>

  <p>Every setup in the backtest, sorted by what the dial read on the day it appeared:</p>

  <div class="tscroll">
  <table>
    <tr><th>Dial</th><th>Signals</th><th>Reached +5%</th><th>Reached +10%</th><th>Days to +5%</th><th>Fell 10% first</th><th>12 week average</th></tr>
    <tr><td class="red">Red</td><td class="v">528</td><td class="v hi">77%</td><td class="v hi">56%</td><td class="v hi">2</td><td class="v">29%</td><td class="v green hi">+12.9%</td></tr>
    <tr><td class="green">Green</td><td class="v">785</td><td class="v">76%</td><td class="v">52%</td><td class="v">3</td><td class="v">27%</td><td class="v green">+8.5%<sup>1,2</sup></td></tr>
    <tr><td class="amber">Yellow</td><td class="v">848</td><td class="v">75%</td><td class="v">51%</td><td class="v">4</td><td class="v">25%</td><td class="v green">+2.3%</td></tr>
    <tr><td class="amber">Orange</td><td class="v">170</td><td class="v">73%</td><td class="v">45%</td><td class="v">3</td><td class="v">28%</td><td class="v green">+8.5%<sup>1</sup></td></tr>
  </table>
  </div>
  <div class="tnote">
  <p><sup>1</sup> Green and Orange happen to average the same; they are different sets of signals.</p>
  <p><sup>2</sup> Of the 785 Green signals, 645 have a finished 12-week result; the other 140 are too recent. The &ldquo;reached&rdquo; columns use all 785 and the 12-week column uses the 645. The Red, Yellow and Orange rows are complete.</p>
  </div>

  <p>&ldquo;Fell 10% first&rdquo; means the price dropped 10% below the signal price before it ever gained 5%. It is the number that tells you how uncomfortable the holding was.</p>

  <p>So the worst looking zone has the best record. That is not as strange as it sounds. Our setups look for companies that have been marked down, and a red market is where the markdowns are.</p>

  <h2>That average is two different markets stacked on top of each other</h2>

  <p>Here is the same red data split by year.</p>

  <div class="tscroll yr">
  <table>
    <tr><th>Year</th><th>Signals</th><th>Reached +5%</th><th>Reached +10%</th><th>12 week average</th></tr>
    <tr><td>2018</td><td class="v">11</td><td class="v">73%</td><td class="v">55%</td><td class="v green">+26%</td></tr>
    <tr><td>2020</td><td class="v">36</td><td class="v">94%</td><td class="v">78%</td><td class="v green">+48%</td></tr>
    <tr><td class="hi">2022</td><td class="v hi">342</td><td class="v hi">72%</td><td class="v hi">47%</td><td class="v red hi">+1.3%</td></tr>
    <tr><td>2023</td><td class="v">31</td><td class="v">90%</td><td class="v">74%</td><td class="v green">+15%</td></tr>
    <tr><td>2025</td><td class="v">79</td><td class="v">85%</td><td class="v">67%</td><td class="v green">+33%</td></tr>
    <tr><td>2026</td><td class="v">26</td><td class="v">92%</td><td class="v">88%</td><td class="v green">+49%</td></tr>
  </table>
  </div>

  <p>One of those rows is not like the others, and it is the biggest one. <b>2022 is 65% of every red signal in the data.</b></p>

  <p>Strip 2022 out and the remaining 186 signals reached +5% <b>88%</b> of the time and +10% <b>72%</b> of the time, fell 10% first only 19% of the time, and averaged <b>+34%</b> over twelve weeks with 83% of them higher.</p>

  <p>Put 2022 back and it drags the whole zone down to the +12.9% in the first table.</p>

  <p><b>The difference was not whether the bounce came. It was whether it held.</b> In both markets the first +5% usually arrived within about two days. In the rebound years it kept going. In 2022 it gave the gain back.</p>

  <h2>Where we are right now</h2>

  <p>We are about six sessions into this one. So here is the same comparison, restricted to signals that appeared in the first ten sessions of a red stretch, which is exactly where we are standing.</p>

  <div class="tscroll">
  <table>
    <tr><th></th><th>Signals</th><th>Reached +5%</th><th>Reached +10%</th><th>Fell 10% first</th><th>Average dip</th><th>12 week average</th></tr>
    <tr><td>Rebound years</td><td class="v">103</td><td class="v">82%</td><td class="v">64%</td><td class="v">28%</td><td class="v red">&minus;13.3%</td><td class="v green hi">+37%</td></tr>
    <tr><td class="hi">2022</td><td class="v">90</td><td class="v">68%</td><td class="v">40%</td><td class="v red">40%</td><td class="v red">&minus;14.9%</td><td class="v red hi">&minus;4.2%</td></tr>
  </table>
  </div>

  <p>Same point, sharper. Early in a red stretch, both markets produced a bounce most of the time. One of them was the start of a 37% twelve weeks. The other was a 4% loss and a 40% chance of watching the name drop 10% before it gave you anything.</p>

  <p><b>We cannot tell which one this is. Not at session six, and not from anything in this data.</b> Anyone who tells you otherwise at this point in a decline is guessing.</p>

  <h2>So what do you do with this</h2>

  <p>Two things we would take from it.</p>

  <p><b>Expect the bounce, and do not read much into it.</b> The first +5% has shown up quickly in almost every red stretch, including the one that went on to be a disaster. A name popping 5% next week is not evidence that this is 2020 rather than 2022.</p>

  <p><b>Assume a 13% dip is normal here.</b> That was the average in the early sessions of a red stretch, in both the good markets and the bad one.</p>

  <p>Nothing here says a red dial is a signal to act. It is a description of what has happened before, in a small number of episodes, one of which was bad.</p>
</div>`,
    foot:`Educational research, not advice. Hypothetical backtest over ten years of our setups as the model would have generated them under today's rules. It is not a record of published setups. Levels are what the price touched at the intraday peak, not returns anyone earned. The universe holds only companies that exist today, so historical outcomes are a ceiling. Each red stretch is a single episode, so the signal counts above are far fewer independent events than they appear. The Slow Swing is not a broker-dealer or investment adviser.`
  },
  {
    slug:'this-looks-like-2022', cat:{label:'Note', cls:'note'}, icon:'📉', sample:false,
    published:true,
    author:'GJ Singh', date:'Nov 22, 2026', read:'7 min read',
    title:`Semiconductors just did all of 2022 in five months`,
    excerpt:`Semiconductors have now fallen as far as they did in all of 2022, in half the time. Last week was a 4.5 standard deviation week. Here is what has happened after falls this deep, and what holding through one has actually required.`,
    body:`<style>
.y22 table{border-collapse:collapse; width:100%; margin:20px 0; font-size:14.5px}
.y22 th,.y22 td{padding:9px 12px; border-bottom:1px solid #e2e8f0; text-align:left}
.y22 th{font-size:12px; letter-spacing:.06em; text-transform:uppercase; color:#64748b; font-weight:800}
.y22 td.v{font-weight:700}
.y22 .bad{color:#b91c1c; font-weight:800}
.y22 .good{color:#166534; font-weight:800}
.y22 .sub td{color:#64748b; font-size:13.5px}
.y22 .grp td{border-top:2px solid #cbd5e1}
.y22 .tscroll{overflow-x:auto; -webkit-overflow-scrolling:touch; margin:20px 0}
.y22 .tscroll table{margin:0; min-width:560px}
.y22 .tcap{font-size:12.5px; color:#64748b; margin:18px 0 -8px; font-weight:700}
@media (max-width:560px){.y22 th,.y22 td{padding:8px 9px; font-size:13.5px}}
</style>
<div class="y22">
  <p>It has been an unusually busy month, which is why there has been no post for a few weeks. Some of that was work that has nothing to do with this site. I also have an agentic AI system trading SPY futures, live and under test right now. It is a separate piece of research with its own record, and it is not part of what you subscribe to.</p>

  <p>Back to what matters this week.</p>

  <h2>Last week was not a normal week</h2>

  <p>A typical day in the S&amp;P 500 this year has moved about 0.85% either way. That is the yardstick. Against it, here is last week.</p>

  <table>
    <tr><th></th><th>Move</th><th>In standard deviations</th></tr>
    <tr><td>Monday</td><td class="v bad">&minus;1.91%</td><td class="v">&minus;2.2</td></tr>
    <tr><td>Tuesday</td><td class="v bad">&minus;1.01%</td><td class="v">&minus;1.2</td></tr>
    <tr><td>Wednesday</td><td class="v bad">&minus;0.31%</td><td class="v">&minus;0.4</td></tr>
    <tr><td>Thursday</td><td class="v bad">&minus;1.96%</td><td class="v">&minus;2.3</td></tr>
    <tr><td>Friday</td><td class="v bad">&minus;3.64%</td><td class="v bad">&minus;4.3</td></tr>
  </table>

  <p>Five down days. Four of them beyond one standard deviation. Three beyond two. The week finished at &minus;8.56%, which is a <b>4.5 standard deviation week</b>.</p>

  <p>There have been four other weeks like this since 2016. Six months after every one of them, the market was higher, with a median gain of 12.5%.</p>

  <h2>Semiconductors have already done their entire 2022</h2>

  <p>This is the part that got my attention. Using an equal weight basket of the 27 semiconductor names in our universe, the sector is down <b>44% from its June 22 peak</b>. It fell 17% last week alone.</p>

  <p>In 2022, semis fell 44% from the January high to the October low. They have now matched that entire decline in five months instead of ten.</p>

  <p class="tcap">Who fell most in 2022 (January to the October 12 low)</p>
  <table>
    <tr><th>Group</th><th>Fall</th></tr>
    <tr><td>Semiconductors</td><td class="v bad">&minus;44%</td></tr>
    <tr><td>Software</td><td class="v bad">&minus;40%</td></tr>
    <tr><td>Communication services</td><td class="v bad">&minus;40%</td></tr>
    <tr><td>Technology (all)</td><td class="v bad">&minus;36%</td></tr>
    <tr><td>Consumer cyclical</td><td class="v bad">&minus;30%</td></tr>
    <tr><td>SPY</td><td class="v bad">&minus;24%</td></tr>
    <tr><td>Utilities</td><td class="v bad">&minus;10%</td></tr>
    <tr><td>Consumer staples</td><td class="v bad">&minus;4%</td></tr>
    <tr><td>Energy</td><td class="v good">+40%</td></tr>
  </table>

  <p class="tcap">Where we are now</p>
  <table>
    <tr><th>Group</th><th>Fall from peak</th><th>Peak date</th></tr>
    <tr><td>Semiconductors</td><td class="v bad">&minus;44%</td><td>June 22</td></tr>
    <tr><td>Technology</td><td class="v bad">&minus;22%</td><td>October 6</td></tr>
    <tr><td>SPY</td><td class="v bad">&minus;11%</td><td>October 6</td></tr>
  </table>

  <p>One difference matters. In 2022 the whole market fell 24%. Today the S&amp;P is down 11% and semis are carrying most of the damage. That is closer to a sector bust than a market wide bear, at least so far.</p>

  <h2>What happened after deep semiconductor falls</h2>

  <p>Every semis drop of 25% or more since 2017, measured from the low:</p>

  <div class="tscroll">
  <table>
    <tr><th>Low</th><th>Depth</th><th>+1 month</th><th>+2 months</th><th>+6 months</th></tr>
    <tr><td>Dec 2018</td><td class="v bad">&minus;30%</td><td class="v good">+24%</td><td class="v good">+38%</td><td class="v good">+39%</td></tr>
    <tr><td>Mar 2020</td><td class="v bad">&minus;38%</td><td class="v good">+37%</td><td class="v good">+50%</td><td class="v good">+85%</td></tr>
    <tr><td>Oct 2022</td><td class="v bad">&minus;45%</td><td class="v good">+29%</td><td class="v good">+31%</td><td class="v good">+44%</td></tr>
    <tr><td>Aug 2024</td><td class="v bad">&minus;27%</td><td class="v good">+4%</td><td class="v good">+18%</td><td class="v good">+17%</td></tr>
    <tr><td>Apr 2025</td><td class="v bad">&minus;40%</td><td class="v good">+26%</td><td class="v good">+45%</td><td class="v good">+93%</td></tr>
  </table>
  </div>

  <p>Semis have always bounced hard from deep lows. Six months after each of those five, they were up between 17% and 93%.</p>

  <h2>Now the part that keeps me honest</h2>

  <p><b>Every row in that table is measured from the exact bottom, and the bottom is only known afterwards.</b></p>

  <p>2022 had two lows that behaved completely differently.</p>

  <div class="tscroll">
  <table>
    <tr><th>Measured from</th><th></th><th>Fall so far</th><th>+1 month</th><th>+2 months</th><th>+6 months</th></tr>
    <tr class="grp"><td>June 16 low <span style="color:#b91c1c">(false bottom)</span></td><td>Semis</td><td class="v bad">&minus;37%</td><td class="v good">+11%</td><td class="v good">+19%</td><td class="v good">+8%</td></tr>
    <tr class="sub"><td></td><td>SPY</td><td class="v bad">&minus;23%</td><td class="v good">+7%</td><td class="v good">+17%</td><td class="v good">+7%</td></tr>
    <tr class="grp"><td>October 12 low <span style="color:#166534">(real bottom)</span></td><td>Semis</td><td class="v bad">&minus;44%</td><td class="v good">+25%</td><td class="v good">+29%</td><td class="v good">+41%</td></tr>
    <tr class="sub"><td></td><td>SPY</td><td class="v bad">&minus;24%</td><td class="v good">+11%</td><td class="v good">+12%</td><td class="v good">+17%</td></tr>
  </table>
  </div>

  <p>After the June low, semis rallied 22% in two months. Then they fell 28% to a new low in October. The bounce was real. It did not hold.</p>

  <h2>What this costs us right now</h2>

  <p>Our book is down about 15.5% across 348 positions. The semiconductor names in it are down about 32%. Two weeks ago those numbers were 1.6% and 15%. That is how fast this has moved.</p>

  <p>We do not use stop losses, because every stop we tested reduced returns over a full cycle. The price of that choice is weeks like this one, where there is nothing between you and the drawdown except your own decision.</p>

  <h2>I am holding</h2>

  <p>I am not selling semiconductors into a 44% fall. Here is why, and what would make me wrong.</p>

  <p>I do not think AI spending slows in the next six months. Last week the Senate passed a bipartisan permitting bill that speeds up energy and infrastructure projects, which is the real constraint on building data centres. The same bill also shifts billions in grid costs onto those data centres, and that part was fought over hard. I read the combination as a Congress that intends the buildout to happen and is arguing about who pays for the power, not whether to allow it. That is a view, not a fact, and you may read it differently.</p>

  <p>The second reason is in the tables above. Every deep semiconductor fall in our data was higher six months later, by between 17% and 93%.</p>

  <p><b>What would make me wrong:</b> a large cloud company cutting its capital spending guidance. That is the number I am watching. If one of them guides capex down, the thesis behind this whole sector changes and I will say so here.</p>

  <p>I made the opposite mistake in 2022. I sold. Then I watched the October low turn into the best entry of the decade for this sector. I am not making that trade twice.</p>
</div>`,
    foot:`Educational research, not advice. Standard deviation figures use daily S&amp;P 500 moves against the trailing one year daily standard deviation. Sector figures use equal weight baskets of the stocks in our universe, which hold only companies that exist today, so historical recoveries look somewhat better than they were. Book figures are our live paper record as of Nov 20, 2026, are open positions that will change, and are not returns anyone earned. Disclosure: I personally hold NVDA, MU, STX, MRVL, ARM, QCOM and PLTR as of publication. All seven have appeared on the board and all seven are currently showing a loss. This post is my own opinion, published to every reader alike, and it is not a recommendation to you. The Slow Swing is not a broker-dealer or investment adviser.`
  },
  {
    slug:'chips-selling-off', cat:{label:'Note', cls:'note'}, icon:'📉', sample:false,
    published:true,
    author:'GJ Singh', date:'Nov 5, 2026', read:'5 min read',
    title:`Chips are selling off. Our model does not know why.`,
    excerpt:`Semiconductors are under heavy pressure and the political picture just changed. Our proprietary score has no idea either of those things happened. Here is what that has cost us so far, and what we would want you to do about it.`,
    body:`<style>
.chippost strong{font-weight:800}
.chippost u{text-decoration-color:#b91c1c; text-decoration-thickness:2px; text-underline-offset:4px}
.chippost .dd{color:#b91c1c; font-weight:800}
.chippost .big{font-weight:800}
</style>
<div class="chippost">
  <p>Semiconductors are having a rough stretch. The sector is down about 21% since June while the S&amp;P 500 is up slightly over the same months. It has fallen for seven sessions in a row. Roughly a trillion dollars has come off chip stocks in this move.</p>

  <p>Memory names have been hit hardest. So has anything tied to AI spending.</p>

  <h2>What is actually driving it</h2>

  <p>Two things, mostly. Investors are questioning how long the spending on AI infrastructure can keep growing at this pace. And inflation data has pushed rate expectations the wrong way.</p>

  <p>Then there is the thing nobody can price yet. The midterms changed control of Congress. What that means for data centre policy, power use, permitting and chip export rules is genuinely unknown. It is not in the market yet because nobody knows what it is. We are not going to pretend we do either, and we are not going to tell you what any of it means politically.</p>

  <p>What we can say is that it is a real source of uncertainty sitting over this sector for the next several months.</p>

  <h2>Our model does not know any of this happened</h2>

  <div style="margin:26px 0">
    <iframe src="semi_chart.html" title="The semiconductor sector against the S&amp;P 500 since June, with every date our model flagged a chip name" scrolling="no" style="width:100%;height:780px;border:0;display:block;overflow:hidden" onload="var f=this,fit=function(){try{var h=f.contentDocument.documentElement.scrollHeight;if(h>40)f.style.height=(h+2)+&quot;px&quot;}catch(e){}};fit();setTimeout(fit,250);setTimeout(fit,1500);try{window.addEventListener(&quot;resize&quot;,fit)}catch(e){}"></iframe>
  </div>

  <p>Our proprietary score looks at a stock&rsquo;s own price behaviour. That is all. It does not read the news. It does not know an election happened. There is no input for policy, for rates, for sector sentiment, or for anything said on television.</p>

  <p>So it has kept doing what it always does. Since June it has put <strong>35 semiconductor names</strong> on the board. You can see them along the bottom of the chart, and you can see that they cluster most thickly in October, which is when the selling was worst. A sector falling this far is exactly the condition that produces our kind of setup.</p>

  <h2>What it has cost us</h2>

  <p>This is the part we would rather not write, which is why we are writing it.</p>

  <p>Those semiconductor positions are the worst part of our book. They are down about <strong>15% on average</strong>. The book as a whole is down about <strong>1.6%</strong>. One chip name is down 38% in thirteen days. Two more are down over 20%.</p>

  <p>The model flagged another memory name this morning.</p>

  <p><strong>Being blind to something is not the same as being protected from it.</strong> A name on our board is exposed to every one of these risks, exactly like any other chip stock. <u>The model is not immune to regulation or to a sector in retreat. It simply cannot see either one coming.</u></p>

  <p>The one place market conditions enter our work is the market dial on the board, which reads the overall market rather than any single name. That is a sizing tool. It is not a shield either.</p>

  <h2>What we would want you to take from this</h2>

  <p class="dd">Do your own homework before you act on anything, and do more of it than usual right now.</p>

  <p>A setup tells you that a stock&rsquo;s price behaviour has reached a condition that has historically been followed by a move. It tells you nothing about whether Congress is about to change the economics of the industry that stock sits in. Those are two different questions and only one of them is ours.</p>

  <p>These are short term headwinds and the dust has not settled. Nobody knows the trajectory yet, us included. If you are looking at a semiconductor setup in the next few months, size it like something uncertain, because it is.</p>

  <p>We will keep publishing these names, because the record only means something if the losers are in it. We will also keep telling you when the model is walking into something it cannot see. Today it is.</p>
</div>`,
    foot:`Educational research, not advice. Our setups are generated by a model that uses price behaviour only and has no knowledge of policy, macroeconomic conditions or news. Position figures are from our live paper record as of Nov 5, 2026, are open positions that will change, and are not returns anyone earned. Sector figures use a broad semiconductor ETF. The Slow Swing is not a broker-dealer or investment adviser.`
  },
  {
    slug:'meet-the-sprinter', cat:{label:'Note', cls:'note'}, icon:'🏃', sample:false,
    published:true,
    author:'GJ Singh', date:'Nov 1, 2026', read:'4 min read',
    title:`Meet the <span class="spr" style="color:#b45309; font-weight:800">Sprinter</span>`,
    excerpt:`Alongside Phoenix and Cruise, the board now shows a third proprietary setup: strong stocks running near their highs, added only after their first real pause.`,
    body:`<style>
.sprpost{--spr:#b45309}
.sprpost strong{font-weight:800}
.sprpost u{text-decoration-color:#b45309; text-decoration-thickness:2px; text-underline-offset:4px}
.sprpost .ai{color:#0f766e; font-weight:600}
.sprpost .spr{color:#b45309; font-weight:800}
.sprpost blockquote{border-left:4px solid #b45309; background:#fffbf5; margin:26px 0; padding:14px 20px; border-radius:0 10px 10px 0; font-size:17px; font-style:italic}
.sprpost blockquote p{margin:0}
</style>
<div class="sprpost">
  <p>Something new is coming to the board. Alongside Phoenix and Cruise, there&rsquo;s a third proprietary setup: <strong>Sprinter</strong>.</p>

  <h2>What it is</h2>
  <p>All three setups come from the same place: <span class="ai">our proprietary AI model</span>, trained on ten years of market data, scoring every stock in our universe every night. Phoenix is where our AI score finds quality companies the market has marked down and is quietly starting to re-rate. Cruise is where it finds strong businesses in a pause that most screens misread as weakness. Sprinter is the third kind: strong stocks running near their highs, where our AI score separates <strong>the ones with real staying power from the ones about to tire</strong>. Then the model waits for the first real pause before putting the name on the board.</p>

  <h2>Why we waited to add it</h2>
  <p><strong>Strong stocks are the ones people are most afraid to buy.</strong> The feeling is familiar: <em>it&rsquo;s already run so far, surely a correction is coming.</em> We spent the last month testing that fear against ten years of data. The fear turned out to be misplaced. <u>The strong names our AI score picks out don&rsquo;t behave like the ones people are afraid of.</u></p>

  <blockquote><p>That timing is <span class="ai">our differentiator</span>. It isn&rsquo;t something a human watching charts can do reliably, and it isn&rsquo;t something a stock screener does at all.</p></blockquote>

  <h2>What to expect</h2>
  <p><strong>Fewer names.</strong> Our AI score sets a high bar. Sprinter will be the smallest of the three setups, sometimes with nothing on it for a stretch.</p>
  <p><strong>Similar success rates.</strong> In our research, Sprinters reached their first targets about as often as Phoenix and Cruise, and sometimes a bit more often. They&rsquo;re not a riskier bet. They&rsquo;re a different kind of stock, found the same way.</p>
  <p><strong>Fast in both directions.</strong> Strong names move. About half see a quick dip in the first week before going on. That&rsquo;s the character of the setup, not a sign something is wrong.</p>

  <h2>What it isn&rsquo;t</h2>
  <p>It isn&rsquo;t a chase. We don&rsquo;t add a strong stock while it&rsquo;s sprinting. We add it when it stops to breathe. And like everything here, it&rsquo;s a setup for your own judgment, <em>not a buy signal</em>.</p>

  <p>Sprinter gets its own scorecard and its own track record, from its first name onward. We&rsquo;ll report it separately, so you can see how it does on its own, good or bad.</p>

  <p>No Sprinter has qualified yet. When the first one does, it appears on the board and we&rsquo;ll email you the same day.</p>
</div>`,
    foot:`Educational research, not advice. Historical results are hypothetical and don't predict any single name.`
  },
  {
    slug:'written-before-the-next-panic', cat:{label:'Note', cls:'note'}, icon:'⚠️', sample:false,
    published:true,
    author:'GJ Singh', date:'Oct 30, 2026', read:'5 min read',
    title:`Written before the next panic`,
    excerpt:`Most of what we publish looks backward. This one looks forward: a claim written down before the next market panic, so you can hold us to it.`,
    body:`<style>
.panicpost table{border-collapse:collapse; width:100%; margin:22px 0; font-size:14.5px}
.panicpost th,.panicpost td{padding:10px 12px; border-bottom:1px solid #e2e8f0; text-align:left}
.panicpost th{font-size:12px; letter-spacing:.06em; text-transform:uppercase; color:#64748b; font-weight:800}
.panicpost td.v{font-weight:700}
.panicpost .hi{color:#166534; font-weight:800}
.panicpost blockquote{margin:22px 0; padding:14px 18px; border-left:4px solid #0f766e; background:#f0fdfa; font-size:16px}
.panicpost blockquote p{margin:0}
@media (max-width:560px){.panicpost th,.panicpost td{padding:8px 9px; font-size:13.5px}}
</style>
<div class="panicpost">
  <p>Most of what we publish looks backward. This post looks forward. We are writing down a claim before the next market panic, so you can hold us to it.</p>

  <blockquote><p><b>The claim.</b> On the days when the market is already sliding and then a hundred or more stocks gap down at the open all at once, our <b>proprietary setups</b> that fire in the next three sessions have done better than our proprietary setups at any other time.</p></blockquote>

  <h3>Where it comes from</h3>

  <p>We went back through ten years of our <b>proprietary setups</b>. We found 52 days in that time when 91 or more stocks in our universe gapped down at the open on the same day. Think March 2020, June 2022, April 2025.</p>

  <p>On their own, those days did not change much. The result only showed up when the market had <i>already</i> dropped 3% or more over the previous two weeks, meaning the gap down came at the end of a slide rather than out of nowhere. Our proprietary setups that fired right after that did this.</p>

  <table>
    <tr><th>Touched within 4 weeks</th><th>Our setups after a panic day</th><th>Our setups on every other day</th></tr>
    <tr><td>+5%</td><td class="v hi">84%</td><td class="v">71%</td></tr>
    <tr><td>+10%</td><td class="v hi">60%</td><td class="v">47%</td></tr>
    <tr><td>+20%</td><td class="v hi">31%</td><td class="v">19%</td></tr>
  </table>

  <p>That is 132 proprietary setups, and the numbers leave out March 2020, which was stronger still. The pattern held in the first half of the decade and in the second half, which is the test we set before we looked.</p>

  <h3>Is this just a falling market?</h3>

  <p>Fair question, and we checked. We already publish a market dial that turns red when the market is below its long trend, and red periods have always been our better entries. About two thirds of these proprietary setups happened while the dial was red, so the two overlap heavily.</p>

  <p>But they are not the same thing. In the last five years, red alone reached +5% and +10% in 74% and 51% of cases. Red plus a panic day reached 86% and 62%. The panic day sharpens something we already knew rather than replacing it.</p>

  <h3>Why we think it works</h3>

  <p>A panic day is the moment everyone sells everything, the good along with the bad. Forced selling does not sort. <span style="text-decoration:underline; text-underline-offset:4px">Our <b>proprietary setups</b> tend to be the ones thrown out with the rest, and when the selling stops, they are among the first to come back.</span></p>

  <h3>The honest part</h3>

  <p>Three things to know before you get excited.</p>

  <p>First, this comes from about a dozen panic episodes in ten years. That is a small number, and each panic is really one event, so twelve is closer to the true sample size than 132 is.</p>

  <p>Second, the ride is rougher. A panic entry dips further before it works than a normal one does. <span style="text-decoration:underline; text-underline-offset:4px">Our proprietary setups pay faster in these moments, but they make you sweat first.</span></p>

  <p>Third, like everything on this site, these are levels the price touched, not returns anyone earned.</p>

  <h3>What we are doing about it</h3>

  <p>Starting today, the system watches for these conditions every night. When a panic day arrives, our proprietary setups that fire in the following three sessions get marked. Then we wait and let the record speak. If the next panic proves us wrong, we will publish that too.</p>

  <h3>What this is not</h3>

  <p>It is not a signal to buy anything. It is not a prediction of a crash, and nothing in our data says when the next one comes. It is a statement, made in advance, about what our proprietary setups have done in one specific kind of moment.</p>

  <p>The conditions described here are not present today. When they are, you will see it on the board.</p>
</div>`,
    foot:`Educational research, not advice. Hypothetical backtest over ten years of our proprietary setups as the model would have generated them under today's rules. It is not a record of published setups. Levels are what the price touched at the intraday peak, not returns anyone earned. The universe is current index members only, so companies that failed along the way are invisible and the figures are a ceiling. Not advice. The Slow Swing is not a broker-dealer or investment adviser.`
  },
  {
    slug:'money-made-somewhere-else', cat:{label:'Case study', cls:'case'}, icon:'🔎', sample:false,
    published:true,
    author:'GJ Singh', date:'Oct 28, 2026', read:'6 min read',
    title:`When everyone was arguing about AI spending, money was being made somewhere else`,
    excerpt:`On the Nasdaq's worst AI day of the quarter, three names on our board rose 8 to 11 percent. None of them is a chip maker or a data centre. Here is where the model found them, and how fast they moved.`,
    body:`<style>
.lagpost table{border-collapse:collapse; width:100%; margin:20px 0; font-size:14.5px}
.lagpost th,.lagpost td{padding:9px 12px; border-bottom:1px solid #e2e8f0; text-align:left}
.lagpost th{font-size:12px; letter-spacing:.06em; text-transform:uppercase; color:#64748b; font-weight:800}
.lagpost td.v{font-weight:700}
.lagpost .acn{color:#7c3aed} .lagpost .spot{color:#1d4ed8} .lagpost .rop{color:#0f766e}
.lagpost .good{color:#166534; font-weight:800}
.lagpost .bad{color:#b91c1c; font-weight:800}
.lagpost .big{font-weight:800}
.lagpost .tscroll{overflow-x:auto; -webkit-overflow-scrolling:touch; margin:20px 0}
.lagpost .tscroll table{margin:0; min-width:620px}
@media (max-width:560px){.lagpost th,.lagpost td{padding:8px 9px; font-size:13.5px}}
</style>
<div class="lagpost">
  <p>On Wednesday 22 October the AI trade had one of its worst days of the year. The Nasdaq fell. AI and chip stocks caused almost all of that fall. The S&amp;P 500 closed down 1.2%.</p>

  <p>Three names on our board went the other way that day. <span class="spot"><b>Spotify</b></span>&nbsp;<a class="tklink" data-nav="track">SPOT</a> rose 11.1%. <span class="rop"><b>Roper</b></span>&nbsp;<a class="tklink" data-nav="track">ROP</a> rose 9.7%. <span class="acn"><b>Accenture</b></span>&nbsp;<a class="tklink" data-nav="track">ACN</a> rose 7.7%.</p>

  <p>None of the three is a chip company or a data centre story. One sells music subscriptions. One sells industrial software. One sells consulting.</p>

  <h3>Where the model found them</h3>

  <p>The board does not look for stocks that are already working. It looks for sound companies that have been beaten down and forgotten. We call that setup Phoenix. In July, August and September it kept pointing at the same ignored corner of the market.</p>

  <p>Here is how these three looked on the day each one qualified.</p>

  <table>
    <tr><th></th><th>Signal date</th><th>The stock that year</th><th>The S&amp;P that year</th></tr>
    <tr><td class="acn"><b>Accenture</b>&nbsp;<a class="tklink" data-nav="track">ACN</a></td><td>24 Aug</td><td class="v bad">down 29%</td><td class="v">up 13%</td></tr>
    <tr><td class="spot"><b>Spotify</b>&nbsp;<a class="tklink" data-nav="track">SPOT</a></td><td>11 Aug</td><td class="v bad">down 14%</td><td class="v">up 14%</td></tr>
    <tr><td class="rop"><b>Roper</b>&nbsp;<a class="tklink" data-nav="track">ROP</a></td><td>30 Jul</td><td class="v bad">down 12%</td><td class="v">up 9%</td></tr>
  </table>

  <p>None of these was easy to look at. Accenture&nbsp;<a class="tklink" data-nav="track">ACN</a> had dropped 18% in one day on its June earnings, and then kept falling for two more weeks. Spotify&nbsp;<a class="tklink" data-nav="track">SPOT</a> was a third below its 2025 high. Roper&nbsp;<a class="tklink" data-nav="track">ROP</a> had gone sideways and down for a year while the market went up.</p>

  <h3>What happened next</h3>

  <p>Each line below is one published signal. <b>Change since signal</b> means where the price closed on 23 October compared with where it closed on the day the name qualified. Nothing was bought, sold or trimmed in between. <b>Best it reached</b> is the highest the price got at any point. <b>Worst dip</b> is the lowest it got. All of these are still open, so the numbers keep moving.</p>

  <div style="margin:26px 0">
    <iframe src="laggards_chart.html" title="Accenture, Spotify and Roper from signal date to 23 October, against the S&amp;P 500" scrolling="no" style="width:100%;height:760px;border:0;display:block;overflow:hidden" onload="var f=this,fit=function(){try{var h=f.contentDocument.documentElement.scrollHeight;if(h>40)f.style.height=(h+2)+&quot;px&quot;}catch(e){}};fit();setTimeout(fit,250);setTimeout(fit,1500);try{window.addEventListener(&quot;resize&quot;,fit)}catch(e){}"></iframe>
  </div>

  <div class="tscroll">
  <table>
    <tr><th></th><th>Signal date</th><th>Days</th><th>Change since signal</th><th>Best it reached</th><th>Worst dip</th><th>S&amp;P, same days</th></tr>
    <tr><td class="rop"><b>Roper</b>&nbsp;<a class="tklink" data-nav="track">ROP</a></td><td>30 Jul</td><td>61</td><td class="v good">+10.2%</td><td class="v good">+11.9%</td><td class="v bad">&minus;12.9%</td><td class="v">+3.5%</td></tr>
    <tr><td class="spot"><b>Spotify</b>&nbsp;<a class="tklink" data-nav="track">SPOT</a></td><td>11 Aug</td><td>53</td><td class="v good">+14.5%</td><td class="v good">+16.4%</td><td class="v bad">&minus;7.9%</td><td class="v">&minus;1.6%</td></tr>
    <tr><td class="acn"><b>Accenture</b>&nbsp;<a class="tklink" data-nav="track">ACN</a></td><td>24 Aug</td><td>44</td><td class="v good big">+35.1%</td><td class="v good">+40.5%</td><td class="v bad">&minus;7.5%</td><td class="v">&minus;0.4%</td></tr>
    <tr><td class="acn"><b>Accenture</b>&nbsp;<a class="tklink" data-nav="track">ACN</a></td><td>15 Sep</td><td>29</td><td class="v good">+30.9%</td><td class="v good">+36.1%</td><td class="v bad">&minus;10.4%</td><td class="v">+0.2%</td></tr>
    <tr><td class="spot"><b>Spotify</b>&nbsp;<a class="tklink" data-nav="track">SPOT</a></td><td>18 Sep</td><td>26</td><td class="v good">+10.8%</td><td class="v good">+12.6%</td><td class="v bad">&minus;10.8%</td><td class="v">&minus;0.2%</td></tr>
    <tr><td class="acn"><b>Accenture</b>&nbsp;<a class="tklink" data-nav="track">ACN</a></td><td>6 Oct</td><td>14</td><td class="v good">+27.6%</td><td class="v good">+32.7%</td><td class="v bad">&minus;2.2%</td><td class="v">&minus;2.3%</td></tr>
    <tr><td class="rop"><b>Roper</b>&nbsp;<a class="tklink" data-nav="track">ROP</a></td><td>13 Oct</td><td>9</td><td class="v good big">+19.0%</td><td class="v good">+20.8%</td><td class="v bad">&minus;0.4%</td><td class="v">&minus;2.2%</td></tr>
  </table>
  </div>

  <p>Accenture&nbsp;<a class="tklink" data-nav="track">ACN</a> appears three times and Roper&nbsp;<a class="tklink" data-nav="track">ROP</a> twice. That is because the model flagged the same name again each time it qualified again. That is normal. It is how a recovery builds.</p>

  <p>Look at the two Roper lines. The July signal was down 12.9% at its worst. It was still down 7.4% on 13 October, which is the day Roper qualified a second time. The model was not chasing a winner. It was finding the same company again at a lower price. Both lines then turned together in the last week of October.</p>

  <h3>How fast the last two moved</h3>

  <p>Look at the bottom two rows. Accenture&nbsp;<a class="tklink" data-nav="track">ACN</a> rose 27.6% in fourteen days. Roper&nbsp;<a class="tklink" data-nav="track">ROP</a> rose 19.0% in nine days, and at its worst it was down only four tenths of one percent.</p>

  <p>That is unusually clean. We will not pretend it is normal. Across our whole live record, the typical signal takes about two and a half weeks to reach its best point, and the typical signal is down 14% at some stage along the way. Most names make you sit through something uncomfortable. These two did not.</p>

  <p>What is normal is when the gain shows up. Most of Roper&rsquo;s&nbsp;<a class="tklink" data-nav="track">ROP</a> 19% came in a single day. You cannot catch a day like that by deciding on the morning of it.</p>

  <h3>Earnings, and what the quality gate is for</h3>

  <p>Earnings can wreck a good setup in one morning. That is the risk the quality gate is built for.</p>

  <p>The gate looks at the company&rsquo;s finances before the name reaches the board. Is it profitable. Does cash actually come in. Is the debt small enough to handle. A company that passes has an earnings problem when it stumbles. A company that fails may have a survival problem.</p>

  <p>Accenture&nbsp;<a class="tklink" data-nav="track">ACN</a> passed. That matters, because Accenture had already been punished 18% on one earnings report. A company with cash coming in and low debt can sit through that. So the name stayed on the board instead of being dropped. Its next report came on 1 October, and the stock rose 15.8% in one day.</p>

  <p>Spotify&nbsp;<a class="tklink" data-nav="track">SPOT</a> passed too. It went through its 22 October report and gained 11.1% that day.</p>

  <p>Roper&nbsp;<a class="tklink" data-nav="track">ROP</a> did not pass. It carries a <b>WATCH</b> grade, which means its finances looked less solid. It still rose 9.7% on its earnings day. The gate does not pick which companies will have a good quarter. It picks which ones can take a bad one and still be standing.</p>

  <p>This is also why some names never reach you at all. If a company gets a <b>FAIL</b> grade, we keep tracking it ourselves <span style="text-decoration:underline; text-underline-offset:4px">but we never publish it</span>. Roughly four in ten never make it to the board. A company in that condition can be knocked over by one bad quarter and never come back. Roper was not in that group. <b>WATCH</b> means its finances looked weaker than Accenture&rsquo;s. It does not mean they looked fragile, and Roper did recover.</p>

  <h3>What this is worth to you</h3>

  <p>When one story owns every headline, fewer people are paying attention to everything else. Prices get sloppy there. That is exactly where our board kept finding names this quarter. It is also the reason to keep reading a research list on the night it hands you something dull.</p>

  <p>And when a stock has fallen a long way, the first question is not how cheap it looks. It is whether the company can pay its bills while it waits to recover. A recovery takes months. A company with cash and little debt can wait that out. A company buried in debt may never get the chance, and the stock never comes back. The gate asks that question before a name ever reaches you.</p>
</div>`,
    foot:`Educational research, not advice. All figures come from our live record of published signals, measured from the signal date to the close on 23 October 2026, with no stop losses and no targets, dividends excluded. These positions are open and the numbers will change. Past results do not predict what any single future signal will do. Disclosure: the author held Accenture, Spotify and Roper personally, sold them after taking gains, and holds none of the three as of publication. The Slow Swing is not a broker-dealer or investment adviser.`
  },
  {
    slug:'phoenix-cruise-vs-sp500', cat:{label:'Lesson', cls:'lesson'}, icon:'⚖️', sample:false,
    author:'GJ Singh', date:'Oct 20, 2026', read:'7 min read',
    title:'Two setups, one choppy market: Phoenix, Cruise, and every S&amp;P 500 stock — measured',
    excerpt:'Our first 55 published signals finished their 12 weeks. Here is how Phoenix and Cruise each behaved, and how both compare with every stock in the S&P 500 over the exact same weeks.',
    body:`<style>
.pcpost table{border-collapse:collapse; width:100%; margin:20px 0; font-size:14.5px}
.pcpost th,.pcpost td{padding:9px 12px; border-bottom:1px solid #e2e8f0; text-align:left}
.pcpost th{font-size:12px; letter-spacing:.06em; text-transform:uppercase; color:#64748b; font-weight:800}
.pcpost td.v{font-weight:700}
.pcpost .phx{color:#7c3aed}
.pcpost .cru{color:#1d4ed8}
.pcpost .good{color:#166534; font-weight:800}
.pcpost .bad{color:#b91c1c; font-weight:800}
</style>
<div class="pcpost">
<p>Our first batch of published signals has finished its full 12-week window. Last week we dissected the names that were losing at week 4. This week: the whole picture, split by our two setups — and measured against every stock in the S&amp;P 500 over the exact same twelve weeks.</p>

  <p>Start with the chart. Every thin line is a real published signal. The thick lines are what matters: the average for each setup, next to the typical S&amp;P 500 stock.</p>

  <!-- CHART 1: spaghetti with setup averages -->
    <div style="margin:26px 0">
      <iframe src="pc_spaghetti.html" title="Phoenix and Cruise averages against the typical S&amp;P 500 stock, 12 weeks" scrolling="no" style="width:100%;height:930px;border:0;display:block;overflow:hidden" onload="var f=this,fit=function(){try{var h=f.contentDocument.documentElement.scrollHeight;if(h>40)f.style.height=(h+2)+&quot;px&quot;}catch(e){}};fit();setTimeout(fit,250);setTimeout(fit,1500);try{window.addEventListener(&quot;resize&quot;,fit)}catch(e){}"></iframe>
    </div>
    <p>The two setups have different personalities, and the chart shows both. <span class="phx"><b>Phoenix</b></span> sprints: it was 8.5 points ahead of the market at week 4 and kept 6.1 of them to the finish. <span class="cru"><b>Cruise</b></span> ran closer to the market early and edged away slowly. Phoenix makes its money in the first month and defends it; Cruise simmers the whole way.</p>

  <table>
    <tr><th></th><th class="phx">Phoenix (41 signals)</th><th class="cru">Cruise (14 signals)</th></tr>
    <tr><td>Winners at week 4</td><td class="v">78%</td><td class="v">57%</td></tr>
    <tr><td>Ahead of the S&amp;P at week 4</td><td class="v">+8.5 points</td><td class="v">+2.8 points</td></tr>
    <tr><td>Winners at week 12</td><td class="v">58%</td><td class="v">57%</td></tr>
    <tr><td>Average at week 12</td><td class="v">+10.5%</td><td class="v">+7.6%</td></tr>
    <tr><td>Touched +5%</td><td class="v">90%</td><td class="v">100%</td></tr>
    <tr><td>Touched +10%</td><td class="v">78%</td><td class="v">79%</td></tr>
    <tr><td>Touched +20%</td><td class="v">63%</td><td class="v">36%</td></tr>
    <tr><td>Ahead of the S&amp;P at week 12</td><td class="v">+6.1 points</td><td class="v">+3.3 points</td></tr>
  </table>

  <p>Every single Cruise name touched +5% within four weeks — all 14. But Cruise names visit their gains, give some back, and finish steady rather than spectacular. Phoenix is the one that reaches +20%; Cruise is the one that almost never misses +5%.</p>

  <p>Now the question a fair skeptic should ask: <i>wasn't everything going up anyway?</i> No — the opposite. Pick a level below and watch where the market's line sits.</p>

  <!-- CHART 2: interactive touch levels -->
    <div style="margin:26px 0">
      <iframe src="pc_touch.html" title="How often each group touched +5%, +10% and +20%" scrolling="no" style="width:100%;height:580px;border:0;display:block;overflow:hidden" onload="var f=this,fit=function(){try{var h=f.contentDocument.documentElement.scrollHeight;if(h>40)f.style.height=(h+2)+&quot;px&quot;}catch(e){}};fit();setTimeout(fit,250);setTimeout(fit,1500);try{window.addEventListener(&quot;resize&quot;,fit)}catch(e){}"></iframe>
    </div>
    <table>
    <tr><th>same twelve weeks</th><th>typical S&amp;P 500 stock</th><th>our published signals</th></tr>
    <tr><td>Touched +5%</td><td class="v">75%</td><td class="v good">93%</td></tr>
    <tr><td>Touched +10%</td><td class="v">51%</td><td class="v good">78%</td></tr>
    <tr><td>Touched +20%</td><td class="v">20%</td><td class="v good">56%</td></tr>
    <tr><td>Green at week 12</td><td class="v">43%</td><td class="v good">58%</td></tr>
    <tr><td>Average at week 12</td><td class="v">+0.3%</td><td class="v good">+9.8%</td></tr>
    <tr><td>Median at week 12</td><td class="v bad">&minus;2.2%</td><td class="v good">+5.2%</td></tr>
  </table>

  <p><b>Read that bottom line twice.</b> In these twelve weeks the <i>typical</i> S&amp;P 500 stock lost money — the index's gain came from a handful of giants. Against that tape, our typical signal made 5.2%, and more than half our signals touched +20% at some point — a level only one market stock in five ever saw.</p>

  <p class="small">Small print that matters: this is one cohort — 55 signals entered in late July, graded through a rough August and September. Cruise is only 14 names. The next batches lock over the coming weeks and we'll keep publishing them, whatever they say.</p>

  
</div>
</div>
`,
    foot:`All figures from our live record of published signals, no stop-losses, no targets, dividends excluded. "Touched" = highest intraday level reached — not returns earned. The S&amp;P comparison uses all 492 measurable S&amp;P 500 stocks from the same start date; using today's index members flatters both sides equally. Past results don't predict any single name. Not advice.`
  },
  {
    slug:'red-at-the-checkpoint', cat:{label:'Lesson', cls:'lesson'}, icon:'📊', sample:false,
    author:'GJ Singh', date:'Oct 19, 2026', read:'4 min read',
    title:'Red at the checkpoint: what happened to the 15 signals that were losing at week 4',
    excerpt:'Our first batch finished its full 12 weeks. Here is every published signal that was under water at week 4, tracked to the end. Five recovered, ten did not, and at week 4 you could not tell which was which.',
    body:`<p>Our first batch of signals just finished its full 12-week window. That gives us something we didn't have before: real endings, not predictions.</p>
    <p>Today we want to show you the scariest-looking group &mdash; every published signal that was below its signal price at the four-week mark. All 15 of them.</p>
    <div style="margin:26px 0">
      <iframe src="wk4_losers_chart.html" title="15 published signals that were red at week 4, tracked to week 12" scrolling="no" style="width:100%;height:840px;border:0;display:block;overflow:hidden" onload="var f=this,fit=function(){try{var h=f.contentDocument.documentElement.scrollHeight;if(h>40)f.style.height=(h+2)+&quot;px&quot;}catch(e){}};fit();setTimeout(fit,250);setTimeout(fit,1200);try{window.addEventListener(&quot;resize&quot;,fit)}catch(e){}"></iframe>
    </div>
    <p>Look at the chart. Every line starts at the same place: the signal day, at zero. By week 4, all 15 are under water &mdash; held together as one basket, they're down 4.8%.</p>
    <p>Here's the twist: by that same week-4 mark, these struggling names had already touched +4.6% at their average best moment &mdash; more than the S&amp;P 500 gained in the whole four weeks. Eleven of the 15 had been green at some point. Red at the checkpoint almost never means it was never working &mdash; it means it didn't hold.</p>
    <p>Then watch the next eight weeks. The lines scatter in every direction.</p>
    <p>Five of the 15 recovered. <a class="tklink" data-nav="track">OKTA</a> didn't just recover &mdash; it finished up 47.6%, the best name in our whole book. <a class="tklink" data-nav="track">AMD</a> +17.1%. <a class="tklink" data-nav="track">COIN</a> +14.9%. If you had given up at week 4, you would have sold each of them near its low.</p>
    <p>Ten never came back. <a class="tklink" data-nav="track">MTZ</a> finished down 38.9%. <a class="tklink" data-nav="track">BLDR</a> down 30.6%. Holding them did not save them.</p>
    <p>Held together, the basket ended at &minus;5.5% &mdash; while the S&amp;P 500 gained 4.4% over the same twelve weeks. One big winner softened what ten losers did. That's why we hold the basket, not a favorite.</p>
    <p>Now look at the top line on the chart: all 55 published signals from this same period &mdash; winners and losers together &mdash; finished at +9.8%, with 58% winners. The group that looked broken at week 4 still couldn't drag the book down.</p>
    <p>Timing mattered here too. These 15 lived their weeks 4 through 12 in August and September &mdash; historically the choppiest, weakest stretch of the market year. Our signals are recovery stocks, and recovery stocks move harder than the market in both directions. In a rising tape that extra motion works for us; in a sideways, nervous tape it shows up as exactly what you see in this chart. That's context, not an excuse &mdash; we show the batch as it happened and let the next batches speak for themselves.</p>
    <p>That's the honest shape of this group: some healed, most didn't, and at week 4 you could not tell which was which. Our ten years of research says a group like this usually ends better. This batch didn't. One batch in one choppy stretch doesn't overturn ten years &mdash; but we're not going to hide it either. We log it, and we watch the next batches.</p>
    <p>How to read this as a subscriber: the board tracks every signal for 12 weeks, because that's the horizon the system was built on. A name down at week 4 is not a failed signal &mdash; and not a guaranteed comeback either. It's an unfinished one. The grade comes at week 12.</p>`,
    foot:`All figures are from our live record of published signals, measured at closing prices, no stop-losses, no targets, dividends excluded. "Touched" and "best moment" refer to the highest closing gain reached at any point &mdash; levels touched, not returns earned. Past results don't predict any single name. This is education, not advice.`
  },
  {
    slug:'where-corrections-start', cat:{label:'Lesson', cls:'lesson'}, icon:'🎚️', sample:false,
    author:'GJ Singh', date:'Oct 12, 2026', read:'4 min read',
    title:'How to read the market dial: nine corrections, and where each one began',
    excerpt:'Every drop of 5% or more we could grade started from Extended or Over-extended. None started from Healthy. Here is what that means for how you read the dial, and the two big drops it missed.',
    body:`<p>The top of the board carries a market dial: a reading of how stretched the S&amp;P 500 is against its own recent history, graded Healthy, Extended, Over-extended or Weak. The note beside it has always said that the market's worst multi week declines have historically begun from the most stretched readings. This post is the evidence behind that sentence, and the places where it is weaker than it sounds.</p>
    <p>We looked at every decline of <b>5% or more</b> in the S&amp;P 500 since the dial has valid history. That start point is not a choice. The percentile needs three years of trailing data before it means anything, so the record begins in late 2019 and earlier episodes cannot be graded at all. That leaves <b>nine</b> corrections. For each one, we took the dial's reading on the day the decline began, which is the day of the peak, not somewhere in the middle of the fall.</p>
    <div style="overflow-x:auto;margin:22px 0">
      <table style="border-collapse:collapse;width:100%;font-size:13.5px;min-width:520px">
        <thead>
          <tr style="background:var(--primary);color:#fff">
            <th style="text-align:left;padding:9px 10px;border:1px solid #0e6b63">Peak</th>
            <th style="text-align:left;padding:9px 10px;border:1px solid #0e6b63">Trough</th>
            <th style="text-align:center;padding:9px 10px;border:1px solid #0e6b63">Drop</th>
            <th style="text-align:center;padding:9px 10px;border:1px solid #0e6b63">Percentile</th>
            <th style="text-align:left;padding:9px 10px;border:1px solid #0e6b63">Dial at the peak</th>
          </tr>
        </thead>
        <tbody>
          <tr><td style="padding:7px 10px;border:1px solid #e2e8f0">2020-02-19</td><td style="padding:7px 10px;border:1px solid #e2e8f0">2020-03-23</td><td style="text-align:center;padding:7px 10px;border:1px solid #e2e8f0"><b class="down">&minus;33.7%</b></td><td style="text-align:center;padding:7px 10px;border:1px solid #e2e8f0">98</td><td style="padding:7px 10px;border:1px solid #e2e8f0"><b style="color:#c2410c">Over-extended</b></td></tr>
          <tr style="background:#f8fafc"><td style="padding:7px 10px;border:1px solid #e2e8f0">2020-09-02</td><td style="padding:7px 10px;border:1px solid #e2e8f0">2020-09-23</td><td style="text-align:center;padding:7px 10px;border:1px solid #e2e8f0"><b class="down">&minus;9.4%</b></td><td style="text-align:center;padding:7px 10px;border:1px solid #e2e8f0">100</td><td style="padding:7px 10px;border:1px solid #e2e8f0"><b style="color:#c2410c">Over-extended</b></td></tr>
          <tr><td style="padding:7px 10px;border:1px solid #e2e8f0">2021-09-02</td><td style="padding:7px 10px;border:1px solid #e2e8f0">2021-10-04</td><td style="text-align:center;padding:7px 10px;border:1px solid #e2e8f0"><b class="down">&minus;5.1%</b></td><td style="text-align:center;padding:7px 10px;border:1px solid #e2e8f0">77</td><td style="padding:7px 10px;border:1px solid #e2e8f0"><b style="color:var(--watch)">Extended</b></td></tr>
          <tr style="background:#f8fafc"><td style="padding:7px 10px;border:1px solid #e2e8f0">2022-01-03</td><td style="padding:7px 10px;border:1px solid #e2e8f0">2022-10-12</td><td style="text-align:center;padding:7px 10px;border:1px solid #e2e8f0"><b class="down">&minus;24.5%</b></td><td style="text-align:center;padding:7px 10px;border:1px solid #e2e8f0">60</td><td style="padding:7px 10px;border:1px solid #e2e8f0"><b style="color:var(--watch)">Extended</b></td></tr>
          <tr><td style="padding:7px 10px;border:1px solid #e2e8f0">2024-03-27</td><td style="padding:7px 10px;border:1px solid #e2e8f0">2024-04-19</td><td style="text-align:center;padding:7px 10px;border:1px solid #e2e8f0"><b class="down">&minus;5.4%</b></td><td style="text-align:center;padding:7px 10px;border:1px solid #e2e8f0">97</td><td style="padding:7px 10px;border:1px solid #e2e8f0"><b style="color:#c2410c">Over-extended</b></td></tr>
          <tr style="background:#f8fafc"><td style="padding:7px 10px;border:1px solid #e2e8f0">2024-07-16</td><td style="padding:7px 10px;border:1px solid #e2e8f0">2024-08-05</td><td style="text-align:center;padding:7px 10px;border:1px solid #e2e8f0"><b class="down">&minus;8.4%</b></td><td style="text-align:center;padding:7px 10px;border:1px solid #e2e8f0">100</td><td style="padding:7px 10px;border:1px solid #e2e8f0"><b style="color:#c2410c">Over-extended</b></td></tr>
          <tr><td style="padding:7px 10px;border:1px solid #e2e8f0">2025-02-19</td><td style="padding:7px 10px;border:1px solid #e2e8f0">2025-04-08</td><td style="text-align:center;padding:7px 10px;border:1px solid #e2e8f0"><b class="down">&minus;18.8%</b></td><td style="text-align:center;padding:7px 10px;border:1px solid #e2e8f0">62</td><td style="padding:7px 10px;border:1px solid #e2e8f0"><b style="color:var(--watch)">Extended</b></td></tr>
          <tr style="background:#f8fafc"><td style="padding:7px 10px;border:1px solid #e2e8f0">2025-10-29</td><td style="padding:7px 10px;border:1px solid #e2e8f0">2025-11-20</td><td style="text-align:center;padding:7px 10px;border:1px solid #e2e8f0"><b class="down">&minus;5.1%</b></td><td style="text-align:center;padding:7px 10px;border:1px solid #e2e8f0">96</td><td style="padding:7px 10px;border:1px solid #e2e8f0"><b style="color:#c2410c">Over-extended</b></td></tr>
          <tr><td style="padding:7px 10px;border:1px solid #e2e8f0">2026-01-27</td><td style="padding:7px 10px;border:1px solid #e2e8f0">2026-03-30</td><td style="text-align:center;padding:7px 10px;border:1px solid #e2e8f0"><b class="down">&minus;8.9%</b></td><td style="text-align:center;padding:7px 10px;border:1px solid #e2e8f0">57</td><td style="padding:7px 10px;border:1px solid #e2e8f0"><b style="color:var(--watch)">Extended</b></td></tr>
        </tbody>
      </table>
    </div>
    <p style="font-size:13px;color:var(--faint);margin-top:-8px">Percentile is where the market's stretch sat against its own prior three years on the day the decline started. 100 means more stretched than any day in that window.</p>
    <h2>What the table says</h2>
    <p>All nine drops started from <b style="color:var(--watch)">Extended</b> or <b style="color:#c2410c">Over-extended</b>. None started from <b style="color:var(--pass)">Healthy</b>. The lowest reading of any of them was the 57th percentile.</p>
    <p>Over-extended is rare. It happens on about <b>9%</b> of trading days. But <b>five of the nine</b> drops started there. That is the dial earning its place.</p>
    <h2>The surprise</h2>
    <p>Sort the nine by size and something odd shows up.</p>
    <p>The small drops, the ones between 5% and 10%, started from the most extreme readings. Median around the 96th percentile. A stretched tape and a quick snap back. That is what the dial was built to catch.</p>
    <p>The two big ones did not work that way. The 2022 bear ran to nearly <b class="down">25%</b> and started from the 60th percentile. The 2025 drop of almost <b class="down">19%</b> started from the 62nd. Both were ordinary Extended readings. Both had causes the dial cannot see: interest rates in one, tariffs in the other.</p>
    <p><span style="color:var(--primary);text-decoration:underline;text-decoration-color:var(--primary);text-underline-offset:3px;font-weight:600">So the dial was loudest before the small drops, and said nothing unusual before the big ones.</span></p>
    <h2>What each reading means</h2>
    <p><b style="color:var(--pass)">Healthy</b> is the friendliest reading in the table. Not one drop started from it. Our own research points the same way: setups entered after the market has reset have done better than the same setups entered into a stretched tape. If you are going to lean in, the history says this is the backdrop to do it in.</p>
    <p><b style="color:var(--watch)">Extended</b> is ordinary. It is where the market spends a lot of its time. Nothing about it says stop.</p>
    <p><b style="color:#c2410c">Over-extended</b> is the one to respect. It shows up on about 9% of days but produced five of the nine drops. Go in smaller. Most stretched runs still pass quietly, so this is about size, not about sitting out.</p>
    <p>And know what it misses. The dial catches the small, fast drops. It did not flag 2022 or 2025, which both started from ordinary readings and came from things no price measure can see. <b>Use it for sizing, not for timing.</b></p>
    <h2>Where the dial sits today</h2>
    <p>As of the October 9 session the S&amp;P 500 reads <b style="color:var(--pass)">Healthy</b> at the <b>43rd percentile</b>, below where every drop in this table started. The Nasdaq reads Extended at the 65th, so the two do not agree right now. The board shows both.</p>
    <p>Figures are from S&amp;P 500 history through the October 9, 2026 session, and nine drops over seven years is a small sample. Educational research, not advice.</p>`
  },
  {
    slug:'when-a-setup-fails-bx', cat:{label:'Case Study', cls:'case'}, icon:'📉', sample:false,
    author:'GJ Singh', date:'Oct 10, 2026', read:'6 min read',
    title:'The setup that never worked at all (BX)',
    excerpt:'Blackstone was flagged on September 9 and never once traded above its signal. Its best moment was +0.08%. It is the weakest setup in our whole tracked record, and it is worth understanding exactly why.',
    body:`<p>Most of the case studies in this journal are about a move that happened: a clean one, a painful one, a slow one, one that earnings rescued. This one is about a setup that did nothing good from the first day to the last.</p>
    <p>As of today, 101 setups in the paper book have passed their four week mark. Across all of them, about <b>86%</b> touched <b class="up">+5%</b> at some point and about <b>69%</b> touched <b class="up">+10%</b>. Exactly two never managed even <b>+1%</b>. Blackstone (<b>BX</b>) is the worse of those two, and by a distance.</p>
    <div class="exfig">
      <div class="exh">BX · Phoenix setup · signal Sep 9, 2026</div>
      <table>
        <tr><td>Quality gate</td><td>◆ Watch</td></tr>
        <tr><td>Market dial when it was added</td><td>Healthy</td></tr>
        <tr><td>Market Pulse, at add / now</td><td>Strong / Weak</td></tr>
        <tr><td>Best it ever looked (peak)</td><td>+0.08%</td></tr>
        <tr><td>Worst dip since the signal</td><td>&minus;18.5%</td></tr>
        <tr><td>Four weeks after the signal</td><td>&minus;16.4%</td></tr>
      </table>
    </div>
    <p>That peak figure is not a typo. In a month, Blackstone never traded more than a tenth of a percent above where it was flagged. There was no good week, no stretch where holding it felt right, no moment to take anything off. <span style="color:var(--primary);text-decoration:underline;text-decoration-color:var(--primary);text-underline-offset:3px;font-weight:600">It is the rare setup with no favourable part at all.</span></p>
    <h2>What the setup saw</h2>
    <p>Phoenix is our markdown signal. It looks for sound businesses the market has knocked down and that are beginning to steady, which is the opposite of chasing something already running. Blackstone had certainly been knocked down. The broad market dial read Healthy the day it was added, so this was not a case of leaning into a weak tape, and the name was carrying itself well against the market at the time.</p>
    <p>Two things the board said more quietly are worth noting now. It cleared our fundamental quality gate only at <b>◆ Watch</b>, not at 💎. And its score sat at the floor of what qualifies rather than anywhere near the top. Neither of those is a prediction, and plenty of Watch names have worked. But this was never one of the board's confident entries, and the card said so.</p>
    <h2>What the setup could not see</h2>
    <p>Six days before our signal, on September 3, Blackstone's retail private credit fund capped withdrawals again after roughly a tenth of its holders asked to get out. That was not an isolated headline. Through 2026, redemption pressure across the big alternative asset managers has been a running story, and it was still live in October, with executives across the sector publicly pushing back on credit fears the same week this post was written.</p>
    <p>So the markdown was real, and so was the reason for it. And that is the whole lesson. A price based signal can see that a name has been marked down and has stopped falling for a moment. <b>It cannot tell you whether the market overreacted or whether it is repricing something that has not finished happening.</b> Those two situations look identical on a chart. Only one of them recovers on the timeline a swing trade cares about.</p>
    <h2>So was it preventable?</h2>
    <p>Two honest halves, and they point in different directions.</p>
    <p><b>Partly knowable, yes.</b> Nothing about the credit story was hidden. It had been in the financial press for months under Blackstone's own name, and with hindsight the signal landed in the middle of that story rather than after it.</p>
    <p><b>Preventable by the model, no.</b> And here is the part that matters more. A hit rate of 86% means 14 setups in every 100 do not reach +5%. Those fourteen are not a malfunction. They are the published number, seen from the inside. If we only ever wrote up the ones that worked, the 86% would be a lie by omission, and the <a data-nav="track" style="color:var(--primary); font-weight:600">Track Record</a> exists so that every retired setup, winners and failures alike, sits in one table where anyone can count them.</p>
    <blockquote>A hit rate is never a promise about one name. It is a statement about a hundred of them.</blockquote>
    <p>We have written up the other shapes this takes: Capri (<a class="tklink" data-post="earnings-risk-cpri">CPRI</a>), where an earnings report broke a working setup, and Sandisk (<a class="tklink" data-post="hold-the-dip-sndk">SNDK</a>), where a frightening drawdown turned out to be the toll rather than the verdict. BX is the third shape. Sometimes there is no twist. Sometimes it simply does not work.</p>
    <h2>One name was never the unit</h2>
    <p>That arithmetic is also the reason this approach is built around a run of setups rather than a single pick. No one name carries the thesis, because no one name can. Whatever edge the model has lives in the aggregate, and so does the evidence for it. BX is one line out of a hundred and one, which is precisely the weight it was ever meant to carry.</p>
    <p>It also stays in the record at its worst. We publish no stop loss and no price target, set out in <a data-post="exits-play-a-role" style="color:var(--primary); font-weight:600">the post on exits</a>, so there is no mechanism by which a setup like this quietly disappears from the book after a bad fortnight. It counts as a miss inside that 86%. It will appear in the Track Record when its window closes, in the same table as the names that worked. Published numbers are only worth something if the failures stay in them.</p>
    <h2>Why BX still shows as Active</h2>
    <p>BX still appears on the <b>Active</b> board today, sitting well below where it was flagged, and that is deliberate rather than an oversight. Active means price has not yet run more than 5% above the signal, for up to twelve weeks. It describes where price sits relative to the setup, not whether the setup is working, which is why the board states plainly that names which are down are still Active on purpose. They are, after all, nearer the line than the ones that have already run. Read the label as a location, never as a status report. BX is simply the case that makes the distinction impossible to miss.</p>
    <h2>The record here is not closed</h2>
    <p>Phoenix setups get up to twelve weeks before they retire to the Track Record, and BX is only at week four. It may recover some of this, or it may not, and either way it will be published with everything else when its window ends. We are not writing it off today.</p>
    <p>But one fact about it is already settled and will not change: for an entire month, it never once traded above where it was flagged. Its best moment was +0.08%, which is a precise way of saying it never had one.</p>
    <p>Figures above come from our paper tracked, hypothetical record as of October 10, 2026, and the site's live numbers will move on from them. Peak and dip are levels a price reached, not returns anyone earned. Educational research, not advice, and nothing here is a view on what Blackstone does next.</p>`
  },
  {
    slug:'why-percentages-not-prices', cat:{label:'Start Here', cls:'start'}, icon:'📐', sample:false,
    author:'GJ Singh', date:'Sep 17, 2026', read:'4 min read',
    title:'Why we show moves, not prices',
    excerpt:'Every figure on this site is a percentage from the signal date, never a dollar price. Part of that is our data licence. The larger part is that the move is simply the better unit for judging a setup.',
    body:`<p>Look anywhere on this site and you will find moves rather than money. Every name on the board, every row in the Track Record, every figure in these posts is a percentage measured from its signal date. You will not find a dollar price.</p>
    <p>There are two reasons for that, and they are worth separating, because only one of them is about us.</p>
    <h2>The first reason is the licence</h2>
    <p>Our market data licence covers using prices to compute our research. It does not cover republishing them. One sentence, and that is the whole of it.</p>
    <h2>The second reason is that the move is the better unit anyway</h2>
    <p>This is the part that would still be true if the licence said something entirely different, and it is the part worth your attention.</p>
    <p>A $700 stock and a $25 stock cannot be compared in dollars. A two dollar move is a rounding error in one and a serious event in the other. Put them in the same table in dollars and the table tells you nothing. Put them in percentages and they sit side by side honestly, which is exactly what the Track Record has to do across every name we have ever flagged.</p>
    <p>Two figures from posts already in this journal make the point. Sandisk (<a class="tklink" data-post="hold-the-dip-sndk">SNDK</a>) reached roughly <b class="up">+30%</b> at its peak. Capri (<a class="tklink" data-post="earnings-risk-cpri">CPRI</a>) sat about <b class="down">16%</b> below its signal four weeks in. Those two numbers can be set against each other directly, and you learn something from the comparison. The two share prices could not be compared at all.</p>
    <p>A dollar figure also pulls the eye toward the wrong thing. Knowing a stock is trading at 412 tells you nothing about whether the setup is doing what it was flagged for. Knowing it sits 6% above its signal, having dipped 3% along the way, tells you precisely that. <span style="color:var(--primary);text-decoration:underline;text-decoration-color:var(--primary);text-underline-offset:3px;font-weight:600">The setup was never about the price. It was always about the move.</span></p>
    <h2>Which is really a psychology point in disguise</h2>
    <p>Our <a data-nav="psychology" style="color:var(--primary); font-weight:600">Trading Psychology</a> page makes a related argument at length: a $100 loss on a $1,000 position and a $10,000 loss on a $100,000 position are identical in percentage terms and feel nothing alike. The dollar figure is what rattles people out of sound positions. The percentage is what tells them whether anything has actually gone wrong.</p>
    <p>Reading the board in percentages is a small, daily rehearsal of that discipline. It keeps your attention on the size of the move relative to what you committed, which is the only version of the number that carries information.</p>
    <h2>Nothing here is being withheld</h2>
    <p>The price of any name on any date is about ten seconds away. Your brokerage account has it, with the date, on a chart, for free. Any charting site has it. We publish the ticker and the signal date, which is everything you need to look it up yourself, and we would rather you did look, because checking our work is a good habit and we have no interest in discouraging it.</p>
    <p>There is a different set of numbers we will never publish, in any unit, and that is deliberate: an entry price, an exit, a price target, a position size. Those are not data, they are instructions, and instructions would make this personalised advice rather than research. We are not registered to give advice and have no intention of drifting into it. We show you where conditions look ripe and how the move has behaved since. What you do about it stays yours.</p>
    <p>Figures cited above are from a paper tracked, hypothetical record as of this post's date, and the site's live numbers will move on from them. They are levels a price reached, not returns anyone earned. Educational research, not advice.</p>`
  },
  {
    slug:'earnings-both-ways-zs', cat:{label:'Case Study', cls:'case'}, icon:'🛡️', sample:false,
    author:'GJ Singh', date:'Sep 14, 2026', read:'4 min read',
    title:'When earnings went the other way (ZS)',
    excerpt:'Zscaler was flagged three separate times around one earnings report. One signal sailed through it, one was rescued by it, and one came after it and ran. Same name, same setup, three different stories.',
    body:`<p>A few weeks ago we wrote up Capri (<a class="tklink" data-post="earnings-risk-cpri">CPRI</a>), a setup that was working right up until the company reported earnings and gave the whole move back. This is that story with the sign reversed, and the two are worth reading side by side.</p>
    <p>Zscaler (<a class="tklink" data-nav="board">ZS</a>) has appeared on our board three separate times since July, and its quarterly report on <strong>September 3</strong> sits in the middle of those three signals. What separated them had very little to do with how the setups looked and almost everything to do with that one date on the calendar.</p>
    <div class="journeycard">
      <div class="jchips"><span class="jchip watch">◆ Watch</span><span class="jchip">Phoenix setup</span><span class="jchip">GREEN regime at add</span><span class="jchip earn">📅 Earnings Sep 3</span></div>
      <div class="jwrap" data-journey="zs"></div>
      <div class="jcap">Flagged five sessions after the report, a shallow dip, then about <b class="up">+17%</b> at its peak inside the first week. Still open.</div>
    </div>
    <h2>Three signals, one report</h2>
    <p>The <strong>July 20</strong> signal was the easy one. It was flagged well before the report, went about 5% underwater at its worst, and by the four week mark had reached roughly <b>+25%</b>, with a peak near <b>+32%</b>. Nothing about the September report was knowable when it was flagged. It simply never got in the way.</p>
    <p>The <strong>August 14</strong> signal was the painful one. It was added while the market dial read <strong>Extended</strong>, and it fell about <b class="down">16%</b> below the signal price over the following three weeks. Anyone still holding it went into the September 3 report deeply underwater. The report was strong, the stock gapped higher, and four weeks after the signal it sat at roughly breakeven. Earnings did not make that signal a winner. It rescued it from being a loser.</p>
    <p>The <strong>September 8</strong> signal came five sessions after the report, once the initial pop had faded back. It has dipped only about 4% at its worst and has since reached about <b>+17%</b> at its peak. It is still open, so those figures can and will move.</p>
    <h2>What a setup can and cannot see</h2>
    <p>None of the three signals predicted the earnings report. They cannot. A price based setup reads what the market has already done with a stock. It has no view on what a company is about to say, and no view at all on how the market will choose to react to what it says. That holds whether the outcome is pleasant, as it was here, or ugly, as it was with Capri (<a class="tklink" data-post="earnings-risk-cpri">CPRI</a>).</p>
    <p>What the record does show is that conditions kept reading as ripe across eight weeks, at three different prices, on both sides of a quarterly report. That persistence is context worth having. It is not a forecast of the number.</p>
    <h2>Where the confidence actually comes from</h2>
    <p>If a setup cannot see the report, the only thing that helps anyone sit through one is what they believe about the business underneath. That is the job of the quality gate: it asks whether the company is sound enough that a bad quarter is a setback rather than a broken thesis. Worth naming honestly, though, is that Zscaler cleared that gate only at the ◆ Watch level, a notch below the 💎 names. The gate is not why this one worked.</p>
    <p>And here is the part that stops this from being a tidy lesson. A good share of the September move came from a sector wide rally in cybersecurity that had nothing to do with the company results and nothing to do with the setup. We flagged a name, and then a catalyst nobody on our side saw coming arrived four days later. <span style="color:var(--primary);text-decoration:underline;text-decoration-color:var(--primary);text-underline-offset:3px;font-weight:600">A winner you could not have predicted is still a winner you could not have predicted.</span> One good outcome is a data point, not a method.</p>
    <p>So the takeaway is the same one Capri (<a class="tklink" data-post="earnings-risk-cpri">CPRI</a>) handed us, seen from the comfortable side. Know when the names you are watching report. Decide in advance whether you are holding a business for the coming weeks or taking a position on a binary event, because those are two different games with two different risk budgets, and the damage usually comes from mixing them. Earnings dates are public, and they remain the one thing on the calendar that can make or break an otherwise good setup in a single session.</p>
    <p>Paper and hypothetical throughout, as always. These are levels a tracked signal reached, not returns anyone earned, and the September signal is still open. Educational only, and not advice.</p>`
  },
  {
    slug:'welcome', cat:{label:'Start Here', cls:'start'}, icon:'📖', sample:false,
    author:'GJ Singh', date:'Aug 20, 2026', read:'3 min read',
    title:'Welcome to the The Slow Swing Journal — and how to read it',
    excerpt:'What this space is for, what it is not, and the one rule that governs everything published here.',
    body:`<p>This journal is the teaching side of The Slow Swing. The board shows you <em>what</em> the model flagged tonight; the journal is where we slow down and study <em>how</em> these setups actually behave once they arrive — a clean winner, a painful loser, a turnaround — so that over time you read the board with more judgment and less guesswork.</p>
    <p>Every piece here is written <em>after the fact</em>, in the past tense, about a paper-tracked record. You will never find an entry price, an exit, a target, or the words "buy this" — not because we are being coy, but because the moment research becomes a personal instruction it stops being research. What you do with any of it is your decision.</p>
    <blockquote>We scout the fat pitches. The swing is yours.</blockquote>
    <p>When we walk through a name we use the same language as the board — the <strong>signal date</strong>, the <strong>quality gate</strong> (💎 High-Quality / ◆ Watch / △ Higher-risk), the <strong>market regime</strong> at entry, and the <strong>Setup Scorecard</strong>'s peak and worst dip. If any of that is unfamiliar, the <a data-nav="how" style="color:var(--primary); font-weight:600">How it works</a> page is the place to start. All figures are paper / hypothetical during this live validation — a level the price reached, not a return anyone earned.</p>`
  },
  {
    slug:'how-to-use-this', cat:{label:'Start Here', cls:'start'}, icon:'🧭', sample:false,
    author:'GJ Singh', date:'Sep 12, 2026', read:'8 min read',
    title:'How to actually use this board — a first-month playbook',
    excerpt:'Not a system to follow, but a way to build confidence in one. Start smaller than feels interesting, take fewer setups than you want to, and let the first few finish before you scale.',
    body:`<p>The board tells you where conditions look ripe. It cannot tell you how much to risk, when to sell, or whether you'll hold your nerve when a name goes red — and those three things will decide your results far more than which name you picked.</p>
    <p>So this piece isn't a system to copy. It's about the first month: <strong>how to build genuine confidence in an unfamiliar approach without paying tuition you can't afford.</strong> Everything below is a principle or a question for you to answer. None of it is a recommendation, and there isn't a number in here you should treat as one.</p>

    <h2>1. Start smaller than feels interesting</h2>
    <p>The most common way people fail with a new approach isn't picking wrong. It's sizing so large that the first ordinary drawdown makes a calm decision impossible. At the right size you can watch a position go against you and think clearly. At the wrong size you can't, and you'll sell at the worst moment — not because the setup failed, but because the position was too big to hold.</p>
    <p>The test worth applying before your first position: <strong>if this went to zero, would it change anything about my month?</strong> If the answer is yes, it's too big. A first position should be boring enough that being wrong is a lesson rather than an event.</p>
    <blockquote>Your first goal isn't a return. It's a sample of your own behaviour that you can trust.</blockquote>
    <p>There's a second reason to start small that has nothing to do with money. You're gathering evidence about <em>yourself</em> — whether you can sit through a dip, whether you actually check the board nightly, whether this style suits your temperament. That evidence is only useful if collected at a size where you behave normally.</p>

    <h2>2. You almost never need to rush</h2>
    <p>New subscribers often feel that a name appearing on the board is a starting gun — that hesitating means missing it. The retired book says otherwise. Across the completed setups, <strong>about 95% traded more than 1% below their signal level at some point</strong> before doing anything good. Nearly every setup, including the ones that went on to work well, gave you a stretch where it looked worse than the day it appeared.</p>
    <p>That fact is worth sitting with, because it cuts two ways. It means <strong>chasing a name the moment it appears is rarely necessary</strong> — the board isn't a countdown. And it means that a position showing red in its first week is behaving completely normally, not failing. Both halves are the same statistic, and both are easier to believe before you're in the trade than after.</p>

    <h2>3. Take fewer setups than you want to</h2>
    <p>On a busy night the board may show dozens of names. The instinct is to treat that as a shopping list. It isn't — it's the full set of conditions the model flagged, and no one is expected to act on all of them.</p>
    <p>While you're learning, there's a case for narrowing hard rather than spreading wide. The cohort with the most evidence behind it is <strong>Phoenix setups that also cleared the 💎 quality gate</strong> — that's where the strongest live numbers sit, and more usefully, it's where you have the most reason to stay calm when a position goes against you. The quality gate exists precisely to separate a sound business having a rough month from a broken one. Conviction is much easier to hold when you know which you're holding.</p>
    <p>Two or three positions you actually understand will teach you more in a month than twelve you're only half-watching.</p>

    <h2>4. Decide your exit before you enter — and make it yours</h2>
    <p>We don't publish exits, and that isn't coyness. <a data-nav="blog" style="color:var(--primary); font-weight:600">The numbers make the case plainly</a>: nearly nine in ten Phoenix setups reached +5% at some point, but far fewer were still up when their four weeks were done. The gap between those two figures isn't entry quality — every one of those was a winner at some moment. It's the exit.</p>
    <p>What we can give you is the shape of the data so you can choose your own rule. Across retired setups, <strong>Cruise setups reached a median peak near +11% in about 12 days; Phoenix setups near +19% in about 18 days</strong>. Those are hypothetical peaks, not returns anyone captured — but they tell you roughly where these moves tend to run out, and that the two profiles run out in different places.</p>
    <p>The questions only you can answer: at what point does an unrealised gain become real to you? Are you willing to give back some of a peak in exchange for the chance at more? Would you rather be right often and small, or occasionally large? <strong>Write your answer down before you're in the position</strong>, because you will not think clearly about it once you are.</p>

    <h2>5. Let the market backdrop set your pace</h2>
    <p>The market-context read at the top of the board isn't a trade trigger, but it is a reasonable input into how aggressive to be while you're learning. Leaning in hardest when the backdrop looks most stretched is a way to collect an unrepresentative first impression — of the approach, and of yourself.</p>

    <h2>6. Repeat before you scale</h2>
    <p>Take two or three positions. Let them finish, whatever finishing means under the rule you wrote down. Then look at what actually happened — not just the outcome, but your behaviour. Did you hold through the dip? Did you sell early out of discomfort and then watch it run? Did you follow your own rule, or improvise?</p>
    <p>That review is the entire point of the first month. Size up only after you've seen yourself behave well at least a few times — not because a few wins prove the approach works, but because they prove <em>you can execute it.</em> Those are different things, and the second is the one that's actually in your control.</p>

    <h2>The part we don't do</h2>
    <p>We publish research. We don't execute anything. Once you've identified a name here, the trade happens in your own brokerage account, on your own judgement, with your own money — we never see it, never touch it, and never know whether you acted. That separation is deliberate and permanent.</p>
    <p>Which means the honest summary of this whole piece is short: <strong>we scout the fat pitches, and the swing is yours.</strong> The board can put a good pitch in front of you. Whether you swing, how hard, and when you stop running — that was always going to be the part that decides your results.</p>
    <p style="color:#64748b; font-size:13px; margin-top:18px"><em>The Slow Swing is educational research, not investment advice, and nothing above is a recommendation to buy or sell any security or a suggestion about how much to risk. We are not a broker-dealer or investment adviser. All figures are from a paper-tracked, hypothetical record — levels a price reached, not returns anyone earned. Do your own research, and consider speaking with a licensed professional about your own circumstances.</em></p>`
  },
  {
    slug:'exits-play-a-role', cat:{label:'Lesson', cls:'lesson'}, icon:'🚪', sample:false,
    author:'GJ Singh', date:'Sep 6, 2026', read:'6 min read',
    title:'Exits play a role: an entry only pays if the exit is good',
    excerpt:'Across 157 completed paper setups, the vast majority reached a real gain at some point. Whether that gain became anything depended on the half of the trade the model never touches — the exit. That part is yours.',
    body:`<p>We spend most of this journal on the entry — which names the model flags, why a setup looks ripe, what the quality gate is doing. That is only half of a trade. A setup can hand you a genuine opportunity and you can still walk away with nothing, because <strong>an entry only makes money if the exit is good</strong>. Both are required. This piece is about the half we deliberately do not decide for you.</p>
    <p>Start with what the completed paper book actually shows. Across <strong>157 retired setups</strong> — every name we tracked to completion, winners and losers alike — here is how often the price reached a real gain at <em>some</em> point after the signal:</p>
    <div style="overflow-x:auto;margin:18px 0">
      <table style="border-collapse:collapse;width:100%;font-size:14px;min-width:440px">
        <thead>
          <tr style="background:var(--primary);color:#fff">
            <th style="text-align:left;padding:9px 12px;border:1px solid #0e6b63">Cohort</th>
            <th style="text-align:center;padding:9px 12px;border:1px solid #0e6b63">Touched&nbsp;+5%</th>
            <th style="text-align:center;padding:9px 12px;border:1px solid #0e6b63">Touched&nbsp;+10%</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td style="padding:9px 12px;border:1px solid #e2e8f0"><b style="color:var(--phoenix)">Phoenix</b> <span style="color:#64748b">(n=120)</span></td>
            <td style="text-align:center;padding:9px 12px;border:1px solid #e2e8f0"><b class="up">89%</b></td>
            <td style="text-align:center;padding:9px 12px;border:1px solid #e2e8f0"><b class="up">76%</b></td>
          </tr>
          <tr style="background:#f8fafc">
            <td style="padding:9px 12px;border:1px solid #e2e8f0"><b style="color:var(--cruise)">Cruise</b> <span style="color:#64748b">(n=37)</span></td>
            <td style="text-align:center;padding:9px 12px;border:1px solid #e2e8f0"><b class="up">84%</b></td>
            <td style="text-align:center;padding:9px 12px;border:1px solid #e2e8f0">51%</td>
          </tr>
          <tr>
            <td style="padding:9px 12px;border:1px solid #e2e8f0"><b>Combined</b> <span style="color:#64748b">(n=157)</span></td>
            <td style="text-align:center;padding:9px 12px;border:1px solid #e2e8f0"><b class="up">88%</b></td>
            <td style="text-align:center;padding:9px 12px;border:1px solid #e2e8f0"><b class="up">70%</b></td>
          </tr>
        </tbody>
      </table>
    </div>
    <p>Read the top row slowly, because it is remarkable. Nearly <strong>nine in ten Phoenix setups reached at least +5%</strong> at some point, and about three in four reached +10%. The setups, on this evidence, are doing their job: they put you in front of names that go on to trade higher far more often than not. If the entry were the whole game, this would be a solved problem.</p>
    <h2>The gap the table hides</h2>
    <p>Now the uncomfortable half. "Touched +5%" means the price <em>reached</em> that level at some point — it is the peak, the MFE, the best the trade ever looked. It is not what you were sitting on at the four-week mark. When we line those two up for the Phoenix names, the gap appears: about <strong>89% touched +5%, but only roughly seven in ten were still above the signal at the four-week close.</strong> Same setups. The difference between those two numbers is not entry quality — every one of those trades was, at some moment, a winner. The difference is <strong>what happened between the peak and the finish line</strong>. That gap is the exit.</p>
    <blockquote>The model can find the pitch. It cannot take the swing for you — and it cannot decide when to stop running.</blockquote>
    <p>This is the entire point. A setup that touches +12% and a setup that touches +12% and then rounds all the way back to flat show up <em>identically</em> in the "touched +10%" column. To the entry, they are the same trade. To your account, they are night and day. The variable that separates them is the one thing a price-based setup never sees: the decision to do something with a gain while it is there.</p>
    <h2>Cruise makes the same point in a different accent</h2>
    <p>Look at the Cruise row. These are quality names taking a breather inside an existing uptrend, and they behave exactly as that description suggests: <strong>84% touched +5%, but only about half reached +10%.</strong> Cruise setups tend to pop a modest amount and then stall — a clean, smaller move rather than a long run. <span style="color:var(--primary);text-decoration:underline;text-decoration-color:var(--primary);text-underline-offset:3px;font-weight:600">That is not a flaw; it is the character of the setup.</span> But it changes the exit problem completely. On a name that historically gives you a brisk +6% and then goes sideways, the cost of waiting for a Phoenix-sized move is watching the gain you already had drain away. Different setup, different rhythm, different exit temperament — and the board tells you which one you are holding.</p>
    <h2>Why we will not hand you the exit</h2>
    <p>You will notice we have not given you a rule — no "take profits at +8%," no trailing stop, no time limit. <span style="color:var(--primary);text-decoration:underline;text-decoration-color:var(--primary);text-underline-offset:3px;font-weight:600">That is deliberate, and it is not evasion.</span> The moment we print a specific exit, this stops being research and becomes a personal instruction, which we are not in the business of giving. But it is also true on the merits: <strong>the right exit is a function of your goals, your position size, your temperament, and how much of a round-trip you can stomach</strong> — none of which we know. A retiree protecting capital and a 30-year-old building it should not run the same exit, even on the identical signal.</p>
    <p><span style="color:var(--primary);text-decoration:underline;text-decoration-color:var(--primary);text-underline-offset:3px;font-weight:600">So think of the exit as your homework, and take it as seriously as you take the entry.</span> Some questions worth settling <em>before</em> you are in a trade, when you can think clearly: Do you want a smooth Phoenix-style runner or a quick Cruise-style pop, and does your exit match? At what point does an unrealized gain become real to you? What size lets you sit through the ordinary dip without flinching? There are no universal answers, and that is the honest reason we do not publish one. What we can tell you is that the data settles the question of <em>whether</em> the exit matters. It plainly does — it is the difference between the peak and the paycheck.</p>
    <p>The setups are meaningful. They earn their keep on the entry side, and the numbers above are the receipt. But a good entry with a careless exit is just a story about a gain you used to have. Get both halves right. We will keep surfacing the pitches — the swing, and knowing when to stop running, stays yours.</p>
    <p style="color:#64748b;font-size:13px;margin-top:18px"><em>All figures are from a paper-tracked, hypothetical record during live validation — a level the price reached, not a return anyone earned, and not advice.</em></p>`
  },
  {
    slug:'clean-winner-nflx', cat:{label:'Case Study', cls:'case'}, icon:'🎬', sample:false,
    author:'GJ Singh', date:'Aug 29, 2026', read:'4 min read',
    title:'What a clean winner looks like (NFLX)',
    excerpt:'Netflix is the shape you hope for — a quality setup that simply worked, with barely a dip to sit through.',
    body:`<p>Not every setup is a nail-biter. Some just work. Netflix is a clean example of the shape you are hoping for when a signal appears, so it is worth studying what "boring and right" looks like before we get to the messier lessons.</p>
    <p>When the signal printed, Netflix was a <strong>Phoenix</strong> setup — a quality name that had pulled back and was steadying — and it cleared the fundamental quality gate with a 💎. The market backdrop was healthy (a <strong>GREEN</strong> regime) the day it was added. Nothing exotic; the checklist simply lined up.</p>
    <div class="journeycard">
      <div class="jchips"><span class="jchip pass">💎 High-Quality</span><span class="jchip">Phoenix setup</span><span class="jchip">GREEN regime at add</span></div>
      <div class="jwrap" data-journey="nflx"></div>
      <div class="jcap">A shallow ~2% dip, then a steady climb — about <b class="up">+13%</b> four weeks after the signal.</div>
    </div>
    <p>What happened next was almost uneventful, in the best way. The setup drifted higher, never dipping more than about 2% below where it started, and four weeks later sat around +13%, having peaked near +14%. No gut-check, no deep drawdown to endure — just a steady grind.</p>
    <h2>Why show a boring winner?</h2>
    <p>Because it calibrates expectations. This is what it looks like when a quality setup works in a supportive regime and nothing interrupts it. It will not always be this smooth — the Sandisk (<a class="tklink" data-post="hold-the-dip-sndk">SNDK</a>) and Capri (<a class="tklink" data-post="earnings-risk-cpri">CPRI</a>) stories are proof — but a shallow-dip, steady-climb name like this is exactly the template the framework is built to surface. And notice: that "peak" is a high the price <em>touched</em>, not a return anyone pocketed. What you do with a move like this is always yours.</p>`
  },
  {
    slug:'hold-the-dip-sndk', cat:{label:'Case Study', cls:'case'}, icon:'💾', sample:false,
    author:'GJ Singh', date:'Aug 27, 2026', read:'5 min read',
    title:'The dip was the toll, not the verdict (SNDK)',
    excerpt:'Sandisk fell about 29% before it did anything right — then finished up about 27%. Why the quality gate is what let you hold.',
    body:`<p>Sandisk did the frightening thing first. After the setup appeared it did not glide higher — it fell, and kept falling, down about <strong>29%</strong> at its worst and still deep in the red (about −9%) a full two weeks in. This is the trade that tests you. Every instinct says cut it.</p>
    <div class="journeycard">
      <div class="jchips"><span class="jchip pass">💎 High-Quality</span><span class="jchip">Phoenix setup</span><span class="jchip">GREEN regime at add</span></div>
      <div class="jwrap" data-journey="sndk"></div>
      <div class="jcap">Down about <b class="down">29%</b> before it turned — and finished about <b class="up">+27%</b> four weeks after the signal.</div>
    </div>
    <p>Here is why the framework said you could sit still: Sandisk had cleared the fundamental quality gate with a 💎. The whole point of that gate is to separate a sound business having a rough month from a broken one — and it is precisely the sound ones you can hold through a drawdown, because the odds favor a recovery.</p>
    <p>And recover it did. By the four-week mark Sandisk was not merely back to even — it was up about +27%, having peaked near +30%. The 29% dip was the toll, not the verdict.</p>
    <h2>The honest caveat</h2>
    <p>Not every dip comes back — the Capri (<a class="tklink" data-post="earnings-risk-cpri">CPRI</a>) story is a setup that fell and <em>stayed</em> down. The quality gate tilts the odds in your favor; it is not a guarantee, and this is a paper-tracked, hypothetical record. But Sandisk is the cleanest illustration of the idea the whole system is built around: in a genuinely sound business, the drawdown is usually the price of admission, not a reason to fold.</p>`
  },
  {
    slug:'earnings-risk-cpri', cat:{label:'Case Study', cls:'case'}, icon:'👜', sample:false,
    author:'GJ Singh', date:'Aug 25, 2026', read:'5 min read',
    title:'A good setup ran straight into earnings (CPRI)',
    excerpt:'Capri climbed +7% — in a healthy regime — then reported earnings and gave it all back. The one risk a price setup cannot see.',
    body:`<p>This one stings in an instructive way, because the setup was not wrong — at least not at first. Capri Holdings was flagged as a <strong>Phoenix</strong> setup on July 30, in a healthy <strong>GREEN</strong> regime, and over its first four sessions it did exactly what you would hope: it climbed about <strong>+7%</strong>.</p>
    <p>Then it reported earnings.</p>
    <div class="journeycard">
      <div class="jchips"><span class="jchip watch">◆ Watch</span><span class="jchip">Phoenix setup</span><span class="jchip">GREEN regime at add</span><span class="jchip earn">📅 Earnings Aug 5</span></div>
      <div class="jwrap" data-journey="cpri"></div>
      <div class="jcap">Up into earnings, then gapped down — about <b class="down">−16%</b> four weeks after the signal.</div>
    </div>
    <p>Capri released quarterly results on <strong>August 5, 2026</strong> — right at the setup's peak — and the stock gapped down hard. Four weeks after the signal it sat about −16%, having round-tripped the gain and then some.</p>
    <h2>What actually went wrong — and what didn't</h2>
    <p>Notice what we can rule out. The market regime was GREEN when Capri was added, so this was not a case of leaning into a weak tape — the broad market was fine. And the setup itself worked in the short run; the name rose before it fell. The single variable that broke the trade was a <strong>scheduled earnings report</strong> landing in the middle of the hold.</p>
    <p>That is the lesson worth internalizing: a healthy regime shields you from market-wide weakness, but it does nothing about single-name <em>event</em> risk. Earnings is binary — a company can beat or miss no matter how clean the chart looks — and it is the one risk a price-based setup simply cannot see. It is also worth noting Capri cleared the quality gate only at the ◆ Watch level, a notch below the 💎 names in the Netflix (<a class="tklink" data-post="clean-winner-nflx">NFLX</a>) and Sandisk (<a class="tklink" data-post="hold-the-dip-sndk">SNDK</a>) stories.</p>
    <p>And earnings are genuinely unpredictable — not just the number, but the <em>reaction</em> to it. A company can beat on both revenue and profit and still fall, because guidance disappointed, or the good news was already priced in, or the market simply decided to sell the news. A strong report is not a green light; the reaction to it is its own coin flip.</p>
    <p>Which points to the real boundary this story is about: <strong>if you hold through an earnings report, you are trading earnings — and that is a different game from investing.</strong> These setups are built for the swing and position timeframe: own a sound business while its price is temporarily out of favor and give it weeks to recover. Sitting through an earnings print is a short, binary event bet. Both can be legitimate on their own terms, but they are not the same discipline — and the way people get hurt is by mixing them: taking an investing-sized position and then subjecting it to trading-sized event risk. If you are going to play the earnings, play it <em>as a trade</em>, with a trade's size and rules — and decide which game you are in <em>before</em> the report, not after.</p>
    <p>We do not tell anyone to sell before a report — that would be advice, and timing is yours. The takeaway is simpler, and it is homework rather than a signal: know when the names you are watching report, and decide, in advance, whether you are investing or trading the event. Earnings dates are public.</p>`
  },
  {
    slug:'patience-flat-swks', cat:{label:'Case Study', cls:'case'}, icon:'⏳', sample:false,
    author:'GJ Singh', date:'Aug 22, 2026', read:'4 min read',
    title:'When nothing happens for two weeks (SWKS)',
    excerpt:'Skyworks went sideways for two weeks — a dud, if you watched it daily — then moved to about +18%. The setup can tell you a name is ripe; it cannot tell you when.',
    body:`<p>Some setups reward you immediately. This one made you wait. Skyworks was flagged on July 20 — a <strong>Phoenix</strong> setup that cleared the quality gate with a 💎, in a healthy <strong>GREEN</strong> regime — and then it did almost nothing. For two full weeks it drifted sideways, never more than a few percent either side of where it started. If you were checking the ticker every day, it would have felt like a dud.</p>
    <div class="journeycard">
      <div class="jchips"><span class="jchip pass">💎 High-Quality</span><span class="jchip">Phoenix setup</span><span class="jchip">GREEN regime at add</span></div>
      <div class="jwrap" data-journey="swks"></div>
      <div class="jcap">Two weeks of going nowhere, then a sharp move — about <b class="up">+13%</b> by the four-week mark.</div>
    </div>
    <p>Then, in the third week, it moved — and quickly. By August 10 it had reached about <b>+18%</b>, and four weeks after the signal it still sat around +13%. The patience <em>was</em> the trade.</p>
    <h2>The setup says "ripe." It does not say "today."</h2>
    <p>This is the honest limit of any setup, ours included: it can flag that a name's conditions look ripe, but it cannot tell you <em>when</em> the move will start. Sometimes it is the next session. Sometimes it is two or three weeks of flat, boring, sideways action first — the stretch that quietly shakes out impatient holders right before the move they were waiting for.</p>
    <p>It is also why the framework holds for weeks and deliberately avoids tight, time-based exits. Cutting a "boring" name at the two-week mark because nothing has happened yet is one of the most reliable ways to miss the move that was about to start. Flat is not the same as failed. (The <a data-nav="psychology" style="color:var(--primary); font-weight:600">Trading Psychology</a> page goes deeper on the discipline of sitting still.)</p>
    <p>The honest caveat, as always: not every flat name eventually pops — some just stay flat, or fade, and those show up in the record too. Waiting tilts the odds when the quality gate says the business underneath is sound; it is not a promise. Paper / hypothetical — a level the price reached, not a return anyone earned, and not advice.</p>`
  },
  {
    slug:'swing-score', cat:{label:'Lesson', cls:'lesson'}, icon:'🎯', sample:false,
    author:'GJ Singh', date:'Sep 5, 2026', read:'4 min read',
    title:'Why a high AI Score can be a warning',
    excerpt:'The AI Score is a machine-learning conviction reading — but higher is not always better. A low score can be the entry; a high one, on an extended name, can be the trap.',
    body:`<p>Every name on the board carries a single number — its <strong>AI Score</strong>. It's the closest thing we have to a one-glance conviction reading, and it's easy to misread, so here is how we actually think about it.</p>
    <h2>Where the number comes from</h2>
    <p>The AI Score is produced by a <strong>machine-learning model trained on years of U.S. market data</strong>. In plain terms, it measures how closely a stock's current behavior resembles the conditions that have historically preceded strong swing moves — a higher score means a stronger match to that profile. We keep the ingredients proprietary, but the output is deliberately simple: one number you can rank and compare across tonight's list.</p>
    <h2>How we use it — and how we don't</h2>
    <p>The score is a way to <strong>prioritize attention, not a buy button</strong>. It tells you which names most resemble the pattern right now, so you know where to look first. It does not tell you to act — and, the part most people miss, a higher number is not automatically a better trade.</p>
    <h2>Why a lower score can be the better entry</h2>
    <p>Our whole approach is to be interested in a quality name <em>while it is still out of favor and just beginning to steady</em> — not after it has already run. At that early stage, before the move is obvious, the score is often moderate rather than sky-high. That is frequently the best moment to be paying attention: you're early, the name is still near where it based, and the risk is easier to define. A calm, middling score on a fresh setup is not a weakness — it is often the opportunity.</p>
    <h2>Why a high score can become a barrier</h2>
    <p>Here is the counterintuitive part. A score tends to <em>climb as a move matures</em> — the more a stock has already done, the more it looks like a winner in progress, and the higher it reads. But by the time the number is very high, much of the move may already be behind it. On a name that has <strong>already extended</strong> well past where the setup first appeared, a high score is less a green light than a caution: it is telling you the move has largely happened, and chasing an extended name is a different — and usually worse — trade than being early near the line.</p>
    <p>That is exactly why the board splits names into <strong>Active</strong> (still near the setup, where the score is most useful) and <strong>Out of Range</strong> (already ran, shown for the record — not to chase). The score is one input; always read it together with where price sits, never on its own.</p>
    <h2>The takeaway</h2>
    <p>Treat the AI Score as a <strong>ranking, not a verdict</strong>. Highest is not the goal — the setup you want is a strong-enough score on a name that is <em>still near its setup</em>, in a supportive market. A modest score early can be an opportunity; a very high score late, on a stretched name, can be a trap. As always, this is educational context for your own judgment — not a recommendation, and not a promise about any outcome.</p>`
  },
  {
    slug:'why-winners-dip', cat:{label:'Lesson', cls:'lesson'}, icon:'🧭', sample:false,
    author:'GJ Singh', date:'Aug 12, 2026', read:'4 min read',
    title:'Why almost every winner dips first',
    excerpt:'Across the completed paper book, setups that eventually ran barely ever went straight up. The number, and what it should do to your nerves.',
    body:`<p>If you take one statistical idea from this journal, make it this one: <strong>almost nothing goes straight up.</strong> Across the completed paper book, only a literal handful of setups reached a meaningful gain without ever trading below the signal price first. The normal path to a good outcome runs <em>through</em> some red.</p>
    <p>But — and this is the encouraging half — the red is usually modest. Of the setups that reached +5% at their peak, about two-thirds got there having dipped less than 5% along the way, and roughly a fifth got there with barely a scratch. A small, tolerable dip on the way up is not a warning sign. It is the toll.</p>
    <blockquote>The setups don't ask you to be right immediately. They ask you to still be there when the move arrives.</blockquote>
    <h2>What that means for your nerves</h2>
    <p>This is really a psychology point wearing a statistics costume. If you expect a clean line up, the first ordinary dip feels like being wrong, and you bail — often days before the setup would have rewarded you. If you expect a dip, the same move feels like the toll you already agreed to pay, and you hold. The <a data-nav="track" style="color:var(--primary); font-weight:600">Track Record</a> shows the fuller picture; <a data-nav="psychology" style="color:var(--primary); font-weight:600">Trading Psychology</a> goes deeper on sizing calm and starting small.</p>
    <p>The point here is narrow: a dip is the rule, not the exception, and knowing that in advance is half the discipline. See Sandisk (<a class="tklink" data-post="hold-the-dip-sndk">SNDK</a>) for what holding one looks like, and Capri (<a class="tklink" data-post="earnings-risk-cpri">CPRI</a>) for the kind of dip that does <em>not</em> come back.</p>`
  }
];
