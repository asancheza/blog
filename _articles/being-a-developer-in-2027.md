---
title: "Being a developer in 2027: what's still worth getting good at?"
description: "A practical approach to reading, testing, learning, and taking responsibility for software when AI writes part of it."
---

An agent finishes a change in a few minutes. The tests pass. You open the diff and realize you can't explain how part of it works.

You can ask for an explanation, of course. But now the tool that wrote the code is also explaining why you should accept it. Somewhere in that process, you still need an independent reason to believe the change is right.

That's the part of working with AI worth preparing for. Not guessing which job titles will exist next year, or trying to learn every new tool before everyone else does.

This is being written in December 2026. It isn't a forecast of the 2027 job market. There isn't a set of technical habits that can guarantee employment, and pretending otherwise would make the advice less useful.

## Get comfortable reading code you didn't write

You don't need to memorize every implementation detail. You should be able to follow a request from its input to its side effects.

Where is it validated? Which identity authorizes the operation? What gets stored? What happens if the database commits but the response never reaches the client?

Those questions give a code review somewhere to start. "Looks reasonable" doesn't.

For an unfamiliar change, sketch the path before asking the agent to explain it. Then compare its explanation with the code. If they disagree, follow the implementation and check the relevant library behavior rather than choosing the more convincing paragraph.

This also gives you better questions to ask. "Explain this file" is broad. "Can two requests both pass this existence check before either inserts the row?" identifies something you can test.

## Write the test the implementation would prefer you didn't

Generated tests can be useful. They can also repeat the implementation's assumptions so faithfully that both are wrong in the same way.

Consider a generated change that retries an order request after a timeout. A test proving that it retries twice isn't enough. What if the first request succeeded and only its response was lost?

Before reading the proposed tests, write down the behavior you expect. Include a case where the response is uncertain, not just one where the operation clearly fails.

For this example, check whether a retry can create a second order. If the design uses an idempotency key, verify what happens when two requests with that key arrive concurrently. Don't settle for the presence of a header with the right name.

You can use AI to help build the test harness. The important part is that the expected outcome comes from the requirement, not merely from the code it already generated.

## Learn the parts outside the diff

A patch can be locally correct and still be a bad deployment.

A schema migration may lock a large table. A new endpoint may use permissions that were only suitable for a local prototype. A background job may be cheap once and expensive when retried across thousands of accounts.

You don't have to become an expert in every layer. Pick one application and learn how it is built, configured, deployed, observed, and recovered. Follow a change past the merge button.

When reviewing generated code, ask what has to be true in the environment for it to work. Put those assumptions somewhere the next person can find them.

## Make the task small enough to disagree with

"Build the whole service" makes it difficult to separate a wrong requirement from a wrong implementation.

A smaller task can have a concrete boundary: validate this input, change this response, preserve these existing cases. Review that change before asking for the next one.

There will still be work where generating a larger prototype is helpful. Treat it as exploration. Don't let the amount of code produced decide how much of it belongs in the maintained system.

Sometimes the next useful action isn't another prompt. It is asking the person who requested the feature what should happen when two users edit the same record.

## Keep some practice where you have to do the thinking

If you're learning a topic, decide what you want to practice before opening the assistant.

For a debugging exercise, write your hypothesis and a way to check it first. Ask for a hint if you're stuck. Afterward, explain the cause without copying the assistant's answer.

For a library you've never used, implementing one small path yourself can expose questions that a generated example skips. Later, use the tool for the repetitive parts.

This isn't a rule that unaided work is morally better. You can finish a task with help and still need more practice before you understand it well enough to maintain it. Those are different outcomes.

## Try this on the next generated change

Before approving it, close the assistant conversation and write a short review note:

1. What behavior changed, and what stayed the same?
2. Which input, dependency failure, or concurrent action could break it?
3. What check would reveal that failure?
4. What evidence did you actually observe, and what remains untested?
5. If the change is already deployed, how would you detect trouble and recover?

Then run the most useful missing check. Ask a colleague to challenge an assumption if you can. Reopening the assistant is fine too; you now have a specific question rather than a request for reassurance.

If you can't answer one of those questions, reduce the scope or spend more time with that part of the system. The deadline may force a tradeoff, but it doesn't turn an unknown into a verified result.

For 2027, that's a more concrete learning plan than chasing a new tool every week: choose a system, understand one more part of it, and practice checking changes you didn't write. It won't settle the uncertainty around the industry. It will give you a better basis for the next decision you have to make.
