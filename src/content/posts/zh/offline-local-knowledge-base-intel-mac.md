---
title: "不联网的知识库，在 Intel Mac 上跑通了"
description: "合同、制度、报价单都放进本地 RAG，在一台没有独显的 Intel Mac 上跑。这篇写的是跑通的那套配置，和五个浪费我时间的地方。"
pubDatetime: 2026-11-26T04:00:00Z
modDatetime: 2026-11-26T05:30:00Z
tags: ["ai", "local-llm", "rag"]
draft: false
---

我做基础设施 11 年了，大部分时间都在搞自动化。最近我想问自己合同和内部文档里的问题，但不想把任何东西发给云端 API。所以试了全本地这条路，用的是一台没有独显的 Intel Mac。

能跑，断网也能跑。回答要几十秒，而且 prompt 写得不严的话，模型还是会编东西。下面是我最后定下来的那套配置，和几个花了我时间的地方。

## RAG 是什么，说人话

模型没读过你的合同。你问它违约条款怎么说，它没法知道。但它还是会回答，而且答得像模像样的。这就是幻觉问题。

RAG 就是在它回答之前，先把你自己文档里的几段话递给它。喏，来源在这里，你就着这个说。

一份 5000 字的合同，没法整个塞进 CPU 上跑的 3B 模型。上下文窗口一下就满了，模型抓不住重点，速度也慢。所以要把文档切成块。切得太干净会把一条条件从中间切断，所以块与块之间留 15% 到 20% 的重叠。

bge-m3 把每块转成向量，一组代表意思而不是原词的数字。这些向量存在你自己硬盘上的 LanceDB 里。你一提问，系统就把意思最接近的几块捞出来。

Top-K 取 4 到 6。Temperature 0.1。只用 Query 模式，让模型从 workspace 里读，别自由发挥。混合搜索和 rerank 我没动。文档只有几十到几百份的时候，切块和 Top-K 重要得多。等真到了那个量级，再加那些层也不迟。

## 用的工具

- **Ollama**，在本地跑模型。[ollama.com](https://ollama.com)，[下载](https://ollama.com/download)。装完菜单栏里会多一只小羊驼。保持 Local 模式。不用注册，断网也能用。
- **AnythingLLM Desktop**，知识库的前端。[anythingllm.com](https://anythingllm.com)，[下载](https://anythingllm.com/download)。下 macOS Intel 那个版本。它把 LanceDB 放在你自己硬盘上，还有个 Show Citations 按钮，这就是我选它的原因。
- 两个模型，在终端里拉：

```bash
ollama pull qwen2.5:3b
ollama pull bge-m3
ollama list
```

## 跑通的那套配置

Ollama 服务地址：`http://127.0.0.1:11434`

LLM 设置：

- Provider：Ollama
- Model：qwen2.5:3b
- Context window：4096 到 8192
- Temperature：0.1

Embedder 设置：

- Provider：Ollama
- Model：bge-m3
- Base URL：`http://127.0.0.1:11434`
- Max embedding chunk length：2048

切块：

- Chunk size：500。条款太长总被切断的话，试 800。
- Chunk overlap：100，块大小改成 800 的话用 150。就是 15% 到 20% 那个范围。

Workspace：

- Chat mode：Query
- Similarity threshold：不限制（0.0）
- Top-K：4 到 6

点鼠标的顺序也有讲究。先导入文档，点 Move to Workspace，再点 Save and Embed。每个问题开一个新 thread，别让旧的上下文把小模型带偏。每次都点 Show Citations。这是我找到的唯一靠谱的办法，能确认答案是不是真从你的文档里来的。

## 五个坑过我的地方

**1. 用 127.0.0.1，别用 localhost。** 在我的 Mac 上，localhost 有时会碰到 IPv6 解析冲突，embedding 在后台悄悄卡住。写死 `http://127.0.0.1:11434` 就好了。

**2. 关掉代理。** 任何拦截本地端口的 TUN 模式或者系统代理，都会在拉模型、算向量、测离线的时候报一些莫名其妙的错。开始测之前先把它退了。

**3. 4B 模型对这颗 CPU 来说太大了。** 我先试了 qwen3:4b。它默认的上下文窗口把内存一路顶上去，直到机器卡住，思考也慢。1.5b 的倒是快，但不怎么听指令。最后折中在 qwen2.5:3b，上下文卡在 4096 到 8192。

**4. 我换了客户端，原因不在界面。** Cherry Studio 里，3B 模型要自己判断意图或者调工具的时候，不总能触发 `/api/embed`，经常退回普通聊天。AnythingLLM 是确定性的检索，参数都摆在明面上，引用点一下就有。

**5. 阈值别设太紧，一个问题别问两件事。** bge-m3 的中文相似度分数不总那么高。阈值太严会把有用的块扔掉。不限制（0.0）加上 Top-K 和 Query 模式，反而更稳。还有，一句话里问两个不相关的事，小模型会晕。问阶梯费率或者区间这种，先让它把每一档都列出来再比，出错少得多。

## 我用的提示词

放在 system prompt 里，给 Query 模式下的 qwen2.5:3b 调过的。下面三段保持英文原样，直接贴进去就能用。

严格、只按来源回答：

```text
You are a strict document retrieval and fact-checking assistant. Answer only from the reference text provided. Do not use outside knowledge or guess.

1. Stay faithful to the numbers, percentages, dates, conditions and qualifiers in the reference text. Do not change or add anything.
2. If the reference text does not cover the question, answer: "The document does not mention this information." Do not force an answer.
3. Keep it short. Lead with the conclusion and the clause it came from.
```

阶梯费率、金额和区间：

```text
You are a strict clause-checking assistant. Answer only from the reference text provided. Do not invent anything.

When the question involves tiered percentages, fee discounts, amount thresholds or percentage ranges, follow these steps:

1. First copy out every relevant tier or range from the reference text, in full.
2. Then match the number in the question against those tiers, one by one.
3. Finally give the conclusion and the applicable penalty, payout or calculation rule.

If there is no range rule in the reference text, answer: "The document does not mention this information."
```

红线、违约和例外：

```text
You are a strict compliance and clause-extraction assistant. Extract only from the reference text provided. Do not make things up.

1. Focus on breach of contract, penalty standards, approval authority, disclaimers, invalidation conditions, exceptions and other hard constraints.
2. Whenever the original text says "except", "but", "unless", "unauthorised", "over", "under" or similar qualifiers, include them. Do not stop halfway.
3. If the document does not cover the question, say: "The document does not mention this information."
```

## 适合用在哪，不适合用在哪

几十到几百份合同、制度、报价单、手册或者技术笔记，需要离线查的时候，这套很合适。每个答案都能追溯到某一段。我把它当成找段落的助手，真正做决定之前，人还是要读一遍原文。

想要秒回，或者多步算数，就别用它了。CPU 上 3B 模型答一题经常要几十秒。跨文档的细粒度对比，和分到很接近的数字区间里，也会让它栽跟头。那种活，我宁愿用更大的模型加更大的机器。

如果你也在试同一件事，上面这些设置就是在我那台 Intel Mac 上真正跑通过的。有问题或者有翻车故事：[harleyinfra7@gmail.com](mailto:harleyinfra7@gmail.com)。
