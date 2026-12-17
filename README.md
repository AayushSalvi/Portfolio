<h1 align="center">Aayush Salvi · Research Portfolio</h1>

<p align="center">
  AI agents, game generation, and efficient reasoning at UC San Diego
</p>

<p align="center">
  <strong><a href="https://aayushsalvi.github.io/Portfolio/">Open portfolio ↗</a></strong>
  &nbsp; · &nbsp; <a href="https://aayushsalvi.github.io/Portfolio/#projects">Projects</a>
  &nbsp; · &nbsp; <a href="https://scholar.google.com/citations?user=ZRk0ebIAAAAJ">Google Scholar</a>
  &nbsp; · &nbsp; <a href="https://huggingface.co/dCoder30">Hugging Face</a>
  &nbsp; · &nbsp; <a href="https://aayushsalvi.github.io/Portfolio/assets/Aayush-Salvi.pdf">Résumé</a>
</p>

[![Dark desktop and light mobile previews of Aayush Salvi’s portfolio](docs/preview.jpg)](https://aayushsalvi.github.io/Portfolio/)

## Research playlist

I study how AI agents keep track of long tasks, recover from mistakes, and improve the games they build. On the [publications page](https://aayushsalvi.github.io/Portfolio/#publications), press **Play** for a short narrated introduction to each paper, or select a cover to see the authors and open the PDF.

| Track | Paper | Research question | Audio |
| :---: | --- | --- | ---: |
| 01 | [StructAgent](https://arxiv.org/abs/2607.11388) | How can an agent recover from a mistake without restarting a long task? | [0:23](https://aayushsalvi.github.io/Portfolio/assets/structagent.wav) |
| 02 | [RSIGame](https://arxiv.org/abs/2609.39045) · **ICLR 2027** | How can an agent keep improving a game after it becomes playable? | [0:23](https://aayushsalvi.github.io/Portfolio/assets/rsigame.wav) |
| 03 | [GameAnything](https://arxiv.org/abs/2611.29238) | Can a coding agent turn a visual reference into a playable game extension? | [0:19](https://aayushsalvi.github.io/Portfolio/assets/gameanything.wav) |

## Explore the projects

- [SnapKV](https://github.com/AayushSalvi/SnapKV-analysis) measures how compressing a language model’s memory affects speed and answer quality on long inputs.
- [OptionVerify](https://github.com/AayushSalvi/option-verify) tests whether models report the right contract terms when given official options memos.
- [LLM Finance Projects](https://github.com/AayushSalvi/llm-finance-projects) collects six experiments spanning language model training, alignment, retrieval, and deployment.

Press <kbd>/</kbd> on the site to search papers, projects, experience, and education. Try **Minecraft**, **QLoRA**, or **UC San Diego**.

## Run locally

Open [index.html](index.html) in a browser, or run the following command from the repository root and visit [localhost:8000](http://localhost:8000).

```sh
python -m http.server 8000 --bind 127.0.0.1
```

The site uses plain HTML, CSS, and JavaScript. GitHub Pages publishes the root of `main` without a build step.

| File | What to edit |
| --- | --- |
| [index.html](index.html) | Profile, contact links, and page layout |
| [app.js](app.js) | Papers, projects, experience, education, search, and audio controls |
| [style.css](style.css) | Themes, responsive layouts, and portrait framing |
| [assets/](assets/) | Portrait, publication covers, résumé, and text-to-speech summaries |

Design inspired by [Minghao Fu’s academic website](https://github.com/MinghaoFu/MinghaoFu.github.io) and Spotify’s web player.
