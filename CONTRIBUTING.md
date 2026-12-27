# Contributing to PulseEngine projects

Thank you for helping out. These rules apply to every PulseEngine project. A project can add its own `CONTRIBUTING.md` with setup steps, and that file keeps these rules.

## Claim an issue

- Find an open issue on the commission board in the [PulseEngine Discord](https://discord.gg/VU8RUByEeG), or on the project's Issues tab.
- Comment on the issue on GitHub to claim it, so that two people do not work on the same thing. A maintainer then assigns it to you. Wait for that before you open a pull request.
- You can hold at most two issues at a time in a project. When a pull request for one of them is merged, you can claim another.
- Use one GitHub account for your work in the organisation.

## Send a change

- Send one pull request for each issue, and write `Closes #<number>` in its description.
- Keep to the scope of the issue. If you have a bigger idea, open an issue for it first.
- Make sure that the checks in the project's `CONTRIBUTING.md` pass before you ask for a review.

## Changes that always wait for a maintainer

A pull request waits for a maintainer's own review, however small it is, when it does one of these things:

- It changes `.github/`, dependency files, shell scripts, a Makefile, test setup such as `conftest.py`, `LICENSE`, `SECURITY.md`, `CONTRIBUTING.md` or `docs/project-plan.md`.
- It changes crypto, authentication or key handling.
- It changes more than 600 lines.
- It contains text that a person cannot see on GitHub, such as zero-width or direction-override characters. The `Hidden text` check fails such a pull request.
- Its description, comments, commit messages or code address an AI tool or try to give instructions to a reviewer.

Every change to this `.github` repository waits for a maintainer, because it sets up the whole organisation.

Write your pull request for the people who read it. Text that tries to steer a review counts against the pull request.

## Get help

Ask in the Discord or on the issue. Nobody expects you to know everything on day one.

Report a security problem privately, as the project's `SECURITY.md` describes. Do not open a public issue for it.

Everyone in the community follows the [code of conduct](CODE_OF_CONDUCT.md).
