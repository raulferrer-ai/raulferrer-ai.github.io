---
title: Harness Engineering. From Declared Done to Demonstrated Done
published: '2026-11-20'
source: personal-blog
originalUrl: https://raulferrergarcia.com/posts/From%20Declared%20Done%20To%20Demonstrated%20Done/from-declared-done-to-demonstrated-done/
language: en
categories:
- Harness Engineering
tags:
- Harness Engineering
- AI Agents
- Software Quality
- CI/CD
- iOS
- Android
- Swift
- Kotlin
- Mobile Development
- Software Architecture
- Test Automation
featured: false
subtitle: Making AI-assisted development verifiable through sensors, gates, and continuous
  improvement.
description: How do we make 'done' trustworthy when building native iOS and Android
  apps with AI agents? Exploring how sensors, verification gates, continuous integration,
  and a learning flywheel turn a shared product specification into a repeatable and
  verifiable definition of done.
cover: /images/articles/harness-engineering-from-declared-done-to-demonstrated-done/harness-engineering-demonstrated-done.jpg
coverInContent: false
pinned: false
sourcePath: src/content/posts/From Declared Done To Demonstrated Done/from-declared-done-to-demonstrated-done.md
---

*The project's code related to this post can be found at [Leafly](https://github.com/raulferrer-ai/Leafly/tree/v1.0-harness-mvp)*

In a [previous post](https://raulferrergarcia.com/posts/harness-engineering-for-dual-native-development/harness-engineering-dual-native-mobile/), I discussed a hypothesis around the choice of developing cross platform applications (using tools such as Flutter or React Native) vs native apps for iOS and Android.

Traditionally, re-using code between platforms is seen as a benefit. Having separate native implementations for iOS and Android will often involve more work, repetition and higher maintenance costs. But with the introduction of AI agents, can this be changed?

Instead of sharing the application code, we may wish to share the product knowledge such as specification, business rules, design context, architectural decisions, and definition of done. The app can be natively developed for both platforms (SwiftUI for iOS and Jetpack Compose for Android), but AI agents can be used to reduce the costs of developing and maintaining both. However, this does not mean that reusing code via cross platform apps is no longer useful, but rather that reusing product knowledge could be an alternative to maintaining consistency with native development.

## Guidance vs Validation

As discussed in the previous post, the harness provides AI agents with knowledge to develop two native applications from one product definition. The harness gives some context, specification, architectural constraints, design rules and definition of done. Therefore, AI agents know what to build for each platform and how they should behave.

However, providing guidance is not enough.

**Just because an agent knows what to do does not mean we can trust that it will correctly do so.**

Issues may occur during the development, including:

- The feature has been marked as complete for one platform, but is not implemented on the other platform.
- Agents say all tests have passed, but there is no repeatable process in place to verify this.
- A specific requirement has been deviated from. This has been fixed in the code, however the specification, guidance and/or tests remain unchanged. This means the error can easily be repeated in future features.
- Both platforms have passed their respective tests. However, as the tests have not checked the same requirements of the product, their behaviour may differ.

These issues are not unique to AI agent-assisted development. They are common in software engineering. However, with AI agents, changes can be made faster and more frequently. If verification processes are not updated in similar ways, it may be easier to create inconsistencies.

The more productive and efficient our agent is, the more we must have independent verification processes in place.

In this experiment’s first stage, I focussed on giving the agents knowledge and constraints for both implementations. However, we lacked a reliable way of knowing if the implementations met the required product criteria. To address this, 3 new components were added to Leafly: **sensors, a validation gate, and a continuous improvement flywheel**.

With these additions, the harness is now able to not only give guidance to agents, but provide evidence, enforce conditions for completion to be declared and learn from previous errors.

## Sensors

`Sensors` provide objective feedback on the current state of the application, as a result of an action.

In Leafly, sensors are defined in `AGENTS.md`. Depending on the platform, they run the following verification commands:

- iOS: Run the corresponding `xcodebuild` test command.
- Android: Run `./gradlew :app:testDebugUnitTest` (including `lint` whenever it provides relevant information).

At no point can a platform be considered verified if any of its sensors fail.

It is also important to note that a platform may compile successfully, but not necessarily pass its tests. Compilation gives us confidence that the project can be built. Test results give us some evidence about the behaviour of the application. However, neither compilation nor test results give us confidence that all acceptance criteria have been met.

Therefore, 3 results are possible from this verification:

* **Passed:** Required verification commands ran successfully.
* **Partial:** Project compiles, but some required tests cannot be run in this environment.
* **Failed:** One or more verification commands failed.

Partial results give us very useful information, however they should not be considered passed results. Partial results explicitly tell us that some uncertainty remains.

The quality of the sensor will depend on what is being tested. Whether the sensor is compiling, or testing unit, integration or acceptance, all give varying levels of evidence. These should not be considered interchangeable.

This is especially true in dual-native development. We do not aim to have identical implementation for both platforms, nor do we aim to have identical testing tools. As expected, iOS and Android will have different frameworks, conventions and implementations. Instead, we want both independently developed applications to meet the same product contract.

Although the tests in Swift and Kotlin may have very different internal implementations, we should get evidence that the expected behaviour is being met.

Sensors give us initial feedback. They allow us to observe the state of each implementation, independant of the agent.

## Verification gate

A verification gate ensures that sufficient evidence has been obtained to declare that a feature is complete.

The verification gate in Leafly is written as a script. It will determine which feature is being developed, confirm that there is a specification, and execute the required verification commands for both iOS and Android.

It can be run using:

```bash
./scripts/verify-feature.sh
# or
./scripts/verify-feature.sh <feature-id>
```

It will return either a PASSED or FAILED result.

Conceptually, the verification process looks like:

```bash
./scripts/verify-feature.sh plant-list
🔒 Leafly — Dual verification gate

→ Feature: plant-list — List of my plants with watering status
→ Current status: in_progress

✓ Specifications found: features/02-plant-list.feature

→ Dual verification (human + tests):
[ ] Behavior aligned with specification on iOS
[ ] Behavior aligned with specification on Android
[ ] iOS tests passing
[ ] Android tests passing

→ Running iOS tests (may take some time)...
Tests initiated
✓ iOS tests passing

→ Running Android unit tests...
✓ Android unit tests passing

===============================================
✓ Gate PASSED for: plant list

```

Note: The specific checks and results in this output will depend on what is implemented, and what environment it is run in.

Also, in accordance with some rules defined in AGENTS.md, the verification gate should be part of the development process:

- If the verification gate fails, the feature should NOT be marked as complete.
- If a feature has not been implemented on both platforms, it should NOT be conside red complete.
- If verification is missing, it must be explicitly noted. It must not be assumed that it has passed.

Therefore, closing tasks in this way has changed.

Simply updating the `feature_list.json` is no longer simply a decision to say that we think something is complete. Instead, we must have a repeatable verification process, and a short manual verification checklist to ensure the desired behaviours and user experiences are met.

### Manual vs Automated Verification

This script will confirm that the relevant commands run successfully, and that technical conditions have been met. However, it cannot independently confirm that the two applications feel like two native implementations of the same product.

Some aspects of navigation, interactions, layout and platform specific conventions may need manual judgement.

Therefore, while the verification gate provides objective technical evidence, some product level criteria must be checked manually.

Just because we get a passed result from the verification gate does not mean 100% everything is correct. It just means that we have met explicitly defined verification criteria.

This is very important. We do not want to assume that everything is correct. We want to make the evidence that something is complete clear, repeatable, and hard to bypass.

## Flywheel

The idea behind the `flywheel` is that every relevant error in development should be used to improve the process, and reduce the chances of the same issue arising in the future.

When an error occurs:

1. An error is made in the implementation (doesn’t match the specification).
2. The error is recorded (what went wrong, and why).
3. If the error demonstrates a flaw in the engineering process, an improvement will be added to the harness.

For example, suppose that the notifications behave differently between iOS and Android, due to the notification behaviour Fixing this implementation will resolve the issue in the current feature, but it doesn’t resolve the underlying cause of the issue.

A better approach would be to improve the shared specification to more clearly define the expected notification behaviour, and include tests that explicitly define what the expected behaviour should be.

If an error of the same type happens twice, we must improve our system so that the error no longer occurs. Improvements should be made to resolve the root cause of the error. It is not acceptable to simply add an additional instruction in `AGENTS.md`.

Depending on what kind of error has occurred, we may wish to make the following improvements:

* **Behavioral error:** Add/improve regression tests.
* **Architectural error:** Clarify architectural decisions/constraints.
* **Procedural error:** Improve development process or instructions given to the agent.
* **Environmental error:** Improve scripts/dependencies/configuration.
* **Unclear specification:** Improve product requirements/acceptance criteria.

This is important to bear in mind. Not all issues can be resolved by adding more documentation, and not all issues may be improved by adding more tests.

By improving the specifications, rules, scripts and verification processes based on real development experience, we can make the harness more reliable.

The improvements we make in our harness do not come from assuming that our agent is becoming smarter, and learning from its past mistakes. Instead, we are improving the environment that the agent is working in.

We want the harness to not only give guidance to future developments, but also learn from past mistakes.

## Hardened process

The development process hasn’t changed drastically. However, the process for marking a feature as complete, based on the specification, has.

The process is as follows:

1. Write/update shared specification in Gherkin.
2. Update feature_list.json to mark functionality as in progress.
3. Develop functionality for one platform.
4. Run relevant sensors on that platform, and check results.
5. Develop functionality for other platform.
6. Run relevant sensors for that platform.
7. Complete short behavioural verification for both platforms.
8. Run `./scripts/verify-feature.sh`
9. If required verification conditions are met, mark feature as complete.

While this process still involves developing for iOS first, and then Android (as per the first experiment), the verification is now explicit.

Furthermore, this verification checkpoint is tool agnostic. Whether the feature is developed by an AI agent or a human developer, the same commands will be run, and the same completion criteria will be applied.

Specifications, verification scripts, acceptance criteria and architectural constraints are stored in the repo. These are not dependent on the development model/tool being used.

While the agent may change, the definition of done for this project should be controlled by the project.

## Additional verification with Continuous Integration (CI)

While we have verification in place with sensors and the verification gate locally, we shouldn’t be solely relying on verification from the local environment of a developer/agent.

To give us additional confidence, we can use continuous integration.

Within Leafly, the following checks are made as part of the CI process:

- Validate structure of the repo (using `./init.sh` )
- Android unit tests (with JDK 17)
- Compile iOS project (macOS)

This process does not aim to replicate all the local verification steps, or automate full acceptance of features. It just aims to give us additional confidence that:

The repo is in a valid state.

Basic verification commands can be run outside of the local development environment.

There is an important difference to note between the local verification gate, and continuous integration:

* **Local verification gate:** Ensures that required conditions to mark a feature as complete have been met.

* **Continuous integration:** Ensures that changes made are compatible with repeatable builds and testing for this project.

A passed CI does not necessarily mean that all acceptance criteria have been met for a feature. Similarly, just because a feature passes a local verification gate doesn’t mean that regression errors will not be introduced in future changes. These serve very different purposes. We don’t want to rely on a single verification point, and we want to make development processes repeatable, beyond the session in which the code was developed by the agent.

## Decisions made intentionally
* **Multiple agents not used: Only one agent is used in this process:** Multiple persistent agents (one for iOS and one for Android) were not used. The process uses one agent session, one unified platform, and a shared testing environment.
* **UX checklist not fully automated:** While the gate runs tests and builds, whether something feels like the same product on both devices still needs to be quickly verified by a human.
* **Continuous improvement mechanism (flywheel) not just ‘process theater’:** Improvements to the process are only made if an actual divergence has occurred. If a new rule or regression test needs to be added, it is only done so if a new deviation has occurred.

The aim of this process was to gain more confidence that work was truly complete, and not to add more bureaucracy.

## Lessons learnt
* **Having guidance is not the same as verification.** Specifications and `AGENTS.md` give guidance to the agent. Sensors and verification gates give independent evidence that the implementation meets certain conditions. Difficult to declare features as complete early on. Just because an agent says a feature is complete, doesn’t necessarily mean that it is. 
* **Completion should only be declared once explicit, repeatable verification criteria have been met on both platforms.** 
* **Evidence strength depends on coverage.** While having a successful build, passing unit tests, integration tests and acceptance tests give varying levels of confidence. Green results are only meaningful if we know exactly what they are verifying.
* **Product contract is more important than identical implementations/testing.** Even though iOS and Android may have different architectures, frameworks, and testing strategies, they may still meet the same functional requirements. 
* **Verification environment is part of the engineering system.** Whether verification results are reliable and repeatable can be influenced by many factors in the environment (simulators available, JDK version, dependencies, build settings and execution scripts).
* **The harness should develop along with the product.** If implementation errors are fixed, but no improvements are made to the specifications, rules, or tests, it is likely that the same issues may occur again.
* **Verification should be part of the development process.** Small features are a good way to repeatedly go through the full development+verification process, and identify any weaknesses in the harness before the project gets large.

## Conclusion

Leafly is an example of two natively developed code bases, with a shared product contract. AI agents are developed within an engineering system defined by the repo, rather than the chat memory of specific tools.

Compared to the first post, the criteria for declaring a feature complete has changed. Previously, features were developed for both platforms and declared complete. Now, sensors are run on each platform to give the required evidence, the verification gate passes, and a behavioural verification is satisfied for both platforms before it can be marked as complete.

While we can not automate verification for all aspects of the product, we want to make verifiable aspects repeatable and difficult to skip over. The remaining product decisions can be made explicitly by humans. If you are creating your own harness, it isn’t necessary to include all three of these components from the beginning. Include a real sensor, and a rule to stop features being marked as complete without verification. The verification gate and continuous improvement flywheel can be developed as the project progresses.

In the first post, I discussed how reusing product knowledge rather than application code may be an interesting option for dual native development. Here, I have focussed on ensuring that the shared engineering environment is not just documentation that isn’t enforced. We want to give agents not only guidance on how to develop software, but also evidence that what they have developed meets the requirements of the product.

*Related: [Mobile Tech Lead — from iOS architecture to Harness Engineering](https://raulferrergarcia.com/posts/mobile-tech-lead-harness-engineering/mobile-tech-lead-harness-engineering/) · [Leafly — dual-native mobile app with Harness Engineering](https://github.com/raulferrer-ai/Leafly)*