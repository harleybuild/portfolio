---
title: "After 10+ years in the internet industry, I decided to leave"
description: "Why I'm going independent, and what I'm building now."
pubDatetime: 2026-11-17T00:00:00Z
modDatetime: 2026-12-06T17:33:00Z
tags: ["career", "entrepreneurship"]
draft: false
---

## First, some context

I've spent 10+ years in the internet industry: container deployment tooling at IBM, backend architecture at a major internet company, and then the IaaS platform team at a leading cloud vendor, where I was tech lead for years. We owned 600K+ physical servers, 5 million-plus VMs and containers, and nearly a thousand internal services. We pulled off more than a thousand private-cloud site upgrades without a major incident.

People sometimes ask what that scale feels like. After a while you stop trusting anything you have to do by hand. With 600,000 machines, a manual step will eventually land on the wrong host. So we automated it. Then we automated the automation, because the first version broke in ways we hadn't expected.

## Things I learned the hard way

**The systems that lasted were dull.** Predictable behavior beat clever design. If an upgrade needed someone standing by to fix it, we treated that as a bug in the automation, not as part of the job.

**A script that works on your laptop is not ready for production.** I spent years on the production side of that gap. Real traffic and real failing hardware turn up cases nobody wrote down in the design doc.

**Most outages I saw came from a change, not from load.** So I cared a lot about rollouts, rollbacks, and keeping every deployment reversible.

**Locating the fault is a skill of its own.** Most of the time the hard part isn't fixing it, it's knowing where to look. A few cases that stayed with me:

- One night, a batch of upgrades started failing at the same step, on machines that had nothing in common except their age. The logs all pointed at the new package. It wasn't the package. It was a firmware version that only shipped on one hardware batch from two years earlier, and the new package happened to be the first thing to touch that code path. The fix took ten minutes. Finding it took a night, because the obvious suspect was innocent.
- Another time, a service looked healthy on every dashboard and still dropped requests. Metrics were fine, logs were quiet. The problem was a slow leak in a connection pool that only showed up under one specific traffic shape, late at night when a batch job ran. We found it by graphing the one metric nobody watched. Not because the tooling was missing, but because nobody had thought that number mattered.
- And the one that taught me the most: an upgrade failed, rolled back cleanly, and then failed again in the exact same way on retry. Every signal said the rollback worked. It hadn't. A config file the rollback was supposed to restore had been written by a newer version of the tool, and the older version didn't know how to read it. The rollback looked complete and wasn't. After that, I stopped treating "rollback succeeded" as a signal and started verifying the actual state of the machine.

- And one more: a consumer-facing service built on an open-source component. Fine at normal traffic. But once traffic crossed a certain threshold, the component hit a bug and the service went down. Dozens of identical nodes shared the load, so when one died the rest took more pressure and died too, one after another, like a snowball. We fixed it by shedding traffic, stopping the service, and swapping the component out.

The pattern across all four: the monitoring told the truth, but only if you asked the right question. Locating a fault is mostly about narrowing the suspect list — what changed, what's different about the machines that fail versus the ones that don't, and what the system looked like five minutes before it broke. The fix is usually the easy part.

## Why I left

Two reasons, mostly.

I wanted to build things I own. At a big company your work serves the company's goals. That's fine, but the things I built disappeared into a system I didn't control, and after a while I couldn't tell what was actually mine. I wanted to see the line between what I build and who uses it, and to keep the things I make in my own hands long enough to watch them get better.

And I want to spend my time on things I actually care about. The internet industry taught me a lot, but the work that stayed with me was never the biggest system or the busiest quarter. It was the moments when something I built solved a real problem for a real person. I want more of that, and I want to do it at a pace where I can think properly instead of just keeping up.

I also want to write down what I've learned, properly, so it doesn't just live in my head. Ten years of production experience is only useful if someone else can use it.

## What I'm doing now

A few things, all pulling in the same direction:

- Building websites. Shopify, WordPress, and custom Go backends when a project needs something the platforms can't do.
- Helping teams deploy and run AI models on their own Kubernetes clusters.
- Making videos. Whiteboard walkthroughs of AI deployment and application: the tooling, the pitfalls, the principles underneath. One video, five platforms, plus a written version here.
- Building toward a SaaS product: an operations platform for AI applications, so small teams can run agents in production without babysitting them.

The thread running through all of it is the same: take things that are complicated and fragile in production, and make them boring and reliable.

I'll write here about the work. When something breaks, I'll write that up too.

Questions or want to talk shop: [harleyinfra7@gmail.com](mailto:harleyinfra7@gmail.com).
