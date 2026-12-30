# 127 is one byte. 128 is two.

A varint keeps seven bits in each byte. The high bit says whether another byte follows.

| Value | Bytes |
| --- | --- |
| `127` | `7f` |
| `128` | `80 01` |

`128` does not fit in the seven payload bits of one byte, so the first byte is `80` and the leftover `1` sits in the next byte.

An `int8` of `127` is accepted. `128` and `-129` are refused. The stored zigzag of `127` is `254`, which is `127 * 2`.

This file does not call `setassetdata`.
