# nanommo.github.io

[![Pages](https://github.com/nanoMMO/nanommo.github.io/actions/workflows/pages.yml/badge.svg)](https://github.com/nanoMMO/nanommo.github.io/actions/workflows/pages.yml)
[![CI](https://github.com/nanoMMO/nanoMMO/actions/workflows/ci.yml/badge.svg)](https://github.com/nanoMMO/nanoMMO/actions/workflows/ci.yml)
[![Stars](https://img.shields.io/github/stars/nanoMMO/nanoMMO?style=flat&logo=github&label=stars)](https://github.com/nanoMMO/nanoMMO)

This is the built website of nanoMMO, an MMO being built from scratch in C++ in a YouTube devlog. It
is deployed to [nanommo.github.io](https://nanommo.github.io), and each deploy replaces what's here.

| Branch | What it has | Where it comes from |
|---|---|---|
| `docs` | the home page and the docs | [`docs/`](https://github.com/nanoMMO/nanoMMO/tree/main/docs) in nanoMMO/nanoMMO, pushed by the CI there |
| `coverage` | the test coverage report | the tests in nanoMMO/nanoMMO, pushed by the CI there |
| `main` | the episodes, the catalogue and the game in the browser | the repository the videos are made in |

A push to one of them runs `.github/workflows/pages.yml`, where `.github/compose.py` joins them. It
stops when an address in `.github/addresses.txt` has no page, since the videos link to those.

To change the home page or the docs, open a pull request in
[nanoMMO/nanoMMO](https://github.com/nanoMMO/nanoMMO). The episodes are also in
[the playlist on YouTube](https://www.youtube.com/playlist?list=PLJcOiy0pkaG4).
