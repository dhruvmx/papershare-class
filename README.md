# PaperShare
[Try the classroom planner](https://dhruvmx.github.io/papershare-class/)

A school paper drive can collect a large stack and still leave several children without a pad. PaperShare helps volunteers decide how to divide it before cutting anything.

Open the example. There are 175 A5 equivalents for 24 students. At eight per pad the last three students miss out. Choose seven and everyone gets one. Volunteers cut 65 A4 sheets and save three full sheets and one half sheet. Print the batch instructions for the sorting table.

## Method
Maximize complete pads up to class size. Use small sheets first and cut just enough A4 sheets to cover the remaining need. Offcuts stay in inventory. The model assumes intact standard sheets and enough clips. Counts stay in browser storage. No student records are needed.

Run node check.cjs to reproduce 276,768 small inventory cases covering conservation, nonnegative stock, maximal coverage and minimum cutting.

## Pilot
For four weekly drives record donated sheets, usable sheets, pads handed out, remaining stock and pads still used after seven days. Compare with the previous four weeks. Count avoided purchases only if a teacher actually cancels an order. No school trial has been conducted.

## Sources and credits
The [US EPA paper material data](https://www.epa.gov/facts-and-figures-about-materials-waste-and-recycling/paper-and-paperboard-material-specific-data) reports paper and paperboard accounted for 23.1% of US municipal solid waste generated in 2018. This is background only. All classroom counts are invented examples.

Built during unihacks for Waste and Recycling. OpenAI Codex developed the idea, implemented the HTML, CSS, JavaScript and original SVG, wrote and ran the checks, and drafted documentation and submission text. No third-party runtime libraries or external datasets.

## Working example

| Eight sheets per pad | Seven sheets per pad |
|---|---|
| ![Initial count covering 21 students](before.jpg) | ![Equal allocation covering 24 students](after.jpg) |
