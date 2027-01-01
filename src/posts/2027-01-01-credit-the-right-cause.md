---
permalink: /blog/credit-the-right-cause/
date: 2027-01-01T00:00:00-05:00
title: "Six Easy Ways to Credit a Gain to the Wrong Cause"
categories:
  - Blog
tags:
  - research
  - machine learning
  - reproducibility
description: "We reran the released code of 30 machine learning papers. Most headline numbers reproduced, but the credited cause often held only in part. Six checks help."
---

We reran the released code of 30 machine learning papers, drawn at random from papers at three large conferences whose released code looked cheap to rerun, and then tested whether each paper's gain came from the cause the paper named. Among the 20 papers whose code ran within our budget, the headline number reproduced for 15, yet the credited cause held in full for only 9.

This post explains the six patterns behind that gap. None of them needs bad intent. They are easy mistakes, and our own audit made mistakes of the same kind. Each pattern has a cheap check.

---

## What "the cause of a gain" means

A paper makes two claims. The first is a number: "our method scores 84% and the baseline scores 80%." A **baseline** is the older method the paper compares against. The second claim is a reason: "the gain comes from our new component."

Rerunning the code tests the first claim. The second needs two more tests. An **ablation** removes only the credited component and keeps everything else the same. A **control** is a run that should show no effect, such as a run with shuffled labels.

Here is a made-up example. A paper adds a new data augmentation and reports 84% against a baseline's 80%, but the new runs also trained twice as long. Suppose a baseline trained for the same time reaches 83%. Then the augmentation earns 1 point, and the longer training earns 3. The number is correct. The story about the number is mostly wrong.

## How we checked

We drew papers in a fixed random order and kept those whose code, weights and public data looked able to rerun one headline result in 6 GPU-hours or less. For each paper, we first ran the released code exactly as shipped. Only then did we run an ablation and a control, within 10 GPU-hours per paper.

With 30 papers, every rate is rough. A **95% interval** gives the range of true rates that fits our data. For example, "cause holds in full in 9 of 20" has an interval of about 26% to 66%.

| What we measured | Count | Share |
|---|---|---|
| Released code ran as shipped | 19 of 30 | 63% |
| Headline number reproduced (20 papers ran within budget: 19 as shipped, 1 after a one-line fix) | 15 of 20 | 75% |
| Credited cause held in full | 9 of 20 | 45% |
| Credited cause held in part | 8 of 20 | 40% |
| Credited cause did not hold | 3 of 20 | 15% |
| Passed every check we ran | 7 of 20 | 35% |

The good news: most code ran, most numbers reproduced, and 7 of the 20 passed every check.

## Pattern 1: settings in the code differ from the paper

This was the most common pattern, in 20 of all 30 papers. Some of these are releases that could not run at all because method code or configuration files were missing.

**What it looks like.** In one paper, the code sampled its inputs differently from the paper's description. With the setting the paper described, accuracy roughly halved. In another, a released scoring script marked some correct answers as wrong. In a third, an evaluation script expected answers in one format while the prompt asked for another, so it parsed none of the replies. The last two examples come from papers outside the random sample.

**Why it happens.** Code keeps changing after the paper text freezes, and nobody updates the text.

**How to check.** Diff the config you ran against the paper's setup table. Run the released scoring script end to end before you trust it.

## Pattern 2: choosing the result on test data

Separately from the other patterns, 5 of 30 papers picked their reported number using test data or stopped a process using the true answers. We verified 3 of these in the released code. The other 2 papers state it in their own text.

**What it looks like.** One script reported the best test accuracy over many training epochs. Another method ran an iterative process and stopped when its error against the true answer stopped improving.

**Why it happens.** The test set is the most convenient data during development, and it slowly becomes a validation set.

**How to check.** For every choice (epoch, checkpoint, threshold, stopping rule), write down which data made the choice. If the answer is "the test set", move that choice to held-out training data.

## Pattern 3: a single run asked to carry a small effect

This appeared in 6 of the 20 papers that ran. A **seed** is the number that fixes the random choices in a run.

**What it looks like.** In one paper, three evaluations of the same saved model gave roughly 4.5, 12 and 5, against a claimed gain under 3 points. The evaluation code drew new random values on every pass without a fixed seed. In another paper, three seeds spread over about 4 points, while the claimed gain was about 1 point.

**Why it happens.** Training is expensive, so one run feels like enough. People assume evaluation code gives the same answer every time, and nobody tests it.

**How to check.** Evaluate one checkpoint twice. If the two numbers differ, fix that first. Then run at least three seeds of the method and the baseline, and compare the gain with the spread.

## Pattern 4: the baseline got less tuning than the method

An **equal-budget search** gives the method and the baseline the same grid of settings (learning rates, weight decay and so on), picks each one's best on the same held-out data, and then retrains both on fresh seeds. We ran this search in 6 papers, and in 2 of them the method's advantage did not survive.

**What it looks like.** In one fine-tuning paper outside the random sample, the method beat the baseline by about 4 points with the released settings. When we tuned the baseline's learning rate, the baseline scored about 10 points above the method's released result. Under an equal search, our best estimate was that about 15% of the original gain remained. The interval ran from below zero to about two thirds, so we cannot say how much truly survives.

In another paper outside the random sample, the baseline's own search tried three learning rates, and its best choice sat at the top edge of that range in 5 of 6 settings. After an equal search, a little over half of that gain remained, and the real share may be lower.

**Why it happens.** Authors spend weeks tuning their own method and reuse the baseline's published defaults, which feels fair.

**How to check.** Give both the same grid and the same selection data. Report where each selected value sits in the grid. If it sits on an edge, widen the grid.

## Pattern 5: one simple cue answers the test

This appeared in 2 of the 20 papers that ran. We also found it in benchmarks outside the random sample.

**What it looks like.** In one paper, a metric inside the headline score was almost a pure function of length (correlation above 0.99). It about doubled the combined score. In a benchmark outside the sample, a rule that looked only at the length of each option scored far above chance. The model under test did learn some real skill there, but much less than the headline showed.

**Why it happens.** Wrong answers are often made by editing right ones, and the edits leave a trace, such as extra words.

**How to check.** Before running any model, score the benchmark with simple rules: pick the shortest option, the longest, the most common answer, or use the text without the image. Choose the rule on part of the data and score it on the rest. Report it next to your model.

## Pattern 6: answer habits read as skill, or as no skill

This appeared in 2 of all 30 papers. It cuts both ways.

**What it looks like.** In one paper, a model still scored well on one task when we gave it the wrong context, so it was answering from memory. In the other direction, a vision-language model outside the sample scored near chance on a two-choice test. It picked the second option on about 99% of items. Its internal scores still ranked the answers well. A simple **calibration**, which shifts scores so that no option gets a free advantage, raised its accuracy from about 51% to about 70% without using any labels.

**Why it happens.** Accuracy hides which answers a model gives. A model that always says "B" looks like a model that guesses.

**How to check.** Report how often the model gives its most common answer. Run a wrong-input control. For near-chance models, try a label-free calibration before concluding that the skill is absent.

## We made mistakes of the same kind

We fixed our rules before the first audit, and still amended them 11 times. Ten of those changes came after we had recorded results. We logged each change with its date and what we had seen when we made it.

We checked a shuffled-label control for spread before running it, but not for its center. Slightly unbalanced classes moved its center away from zero, so we could not read the result and dropped it. In another case, we picked a baseline's checkpoint by lowest validation loss, and the rule picked the last epoch of a warm-up phase. We make no claims from those runs. We also fixed two decision thresholds after reading results. The lesson for us was to simulate every control before running it, and to check its center as well as its spread.

## What reviewers can and cannot see

We also compared our findings with the public reviews of these papers. Of the 24 problems in the random sample that only the released code reveals, reviewers named none. These 24 problems sat in 20 papers. For some, a reviewer raised a related concern without naming the cause. Reviewers rarely run code, so this shows the limit of text-only review. It says nothing about reviewer effort.

## A checklist

| Check | For authors | For reviewers |
|---|---|---|
| Settings | Diff the released config against the paper text | Ask whether the released config matches the setup table |
| Selection | Name the data behind every epoch, threshold and stopping choice | Ask which split chose the checkpoint |
| Noise | Evaluate one checkpoint twice; report 3 or more seeds | Compare the gain with the reported spread |
| Baselines | Same grid and same selection data for both; report grid edges | Ask how the baseline was tuned |
| Shortcuts | Score simple one-cue rules before any model | Ask for a blind or one-cue row |
| Answer habits | Report the most common answer's share; run a wrong-input control | Ask what a constant answer scores |
| Cause | Remove only the credited part and keep the rest | Ask for that ablation |

## Limits of our study

Thirty papers give wide intervals. Our rates cover only papers whose code looked cheap to rerun, under one in six accepted papers at each conference. Large pretraining runs fall outside this range. Our GPUs and library versions differ from the authors', which can move borderline results. The examples marked "outside the random sample" come from papers we chose on purpose. They show how a pattern works, and they tell you nothing about how often it happens.

---

Every check in this post was possible only because the authors released their code. Nine of twenty credited causes held in full, and authors can run each check above before they submit.
