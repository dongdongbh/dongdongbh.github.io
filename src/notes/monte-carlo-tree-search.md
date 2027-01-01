---
title: "Monte Carlo tree search"
permalink: /notes/monte-carlo-tree-search/
description: "The UCT formula behind Monte Carlo tree search and how it balances exploration with exploitation."
topic: Machine learning
date: 2019-01-28T00:00:00-05:00
last_modified_at: 2027-01-01T12:00:00-05:00
math: true
---

**Monte Carlo tree search** (MCTS) chooses a move by simulating many games and spending more simulations on promising moves. AlphaGo and AlphaZero build on it.

## Choose the next node with UCT

**UCT** stands for Upper Confidence Bound applied to trees. At each node, the search moves to the child with the highest score:

$$
\mathrm{UCT}(v_i, v) = \frac{Q(v_i)}{N(v_i)} + c \sqrt{\frac{\log N(v)}{N(v_i)}}
$$

- $v_i$ is a child of node $v$.
- $Q(v_i)$ is the total simulation reward of that child.
- $N(v)$ is the number of visits to a node.
- $c$ sets the balance between the two terms.

The first term is the win ratio. It favors moves that have worked well, which is **exploitation**. The second term grows for moves with few visits, which is **exploration**.

## References

- [Monte Carlo tree search: beginner's guide](https://int8.io/monte-carlo-tree-search-beginners-guide/)
- [Search: games, minimax and alpha-beta](https://ocw.mit.edu/courses/6-034-artificial-intelligence-fall-2010/resources/lecture-6-search-games-minimax-and-alpha-beta/), a lecture by Patrick H. Winston
