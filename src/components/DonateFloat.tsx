"use client";

import { useState } from "react";
import Image from "next/image";

export default function DonateFloat() {
  const [open, setOpen] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) {
    return (
      <button
        onClick={() => setDismissed(false)}
        className="fixed bottom-4 right-4 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-zinc-700 bg-zinc-900 text-lg shadow-lg transition-colors hover:border-emerald-500"
        aria-label="打开打赏"
        title="自愿打赏支持共建"
      >
        ☕
      </button>
    );
  }

  return (
    <div className="fixed bottom-4 right-4 z-20">
      {open ? (
        <div className="w-64 rounded-xl border border-zinc-700 bg-zinc-900 p-4 shadow-2xl">
          <div className="mb-2 flex items-center justify-between">
            <h3 className="text-sm font-semibold text-zinc-100">
              🙌 自愿打赏支持共建
            </h3>
            <button
              onClick={() => setDismissed(true)}
              className="text-zinc-500 hover:text-zinc-200"
              aria-label="收起打赏窗口"
            >
              ✕
            </button>
          </div>
          <Image
            src="/wechat-pay.png"
            alt="微信收款码"
            width={260}
            height={260}
            className="mx-auto w-full max-w-[220px] rounded-lg bg-white p-2"
          />
          <p className="mt-3 text-xs leading-relaxed text-zinc-400">
            平台不设交易佣金，收入全部来自自愿打赏，
            逐笔登记进组织公共账本，按贡献回馈共建者。
          </p>
          <a
            href="https://github.com/bounty-wall/bounty-task-wall/blob/main/LEDGER.md"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-block text-xs text-emerald-400 hover:text-emerald-300"
          >
            查看公共账本 →
          </a>
        </div>
      ) : (
        <button
          onClick={() => setOpen(true)}
          className="flex items-center gap-1.5 rounded-full border border-emerald-500/40 bg-zinc-900 px-4 py-2 text-sm font-medium text-emerald-400 shadow-lg transition-colors hover:bg-emerald-500/10"
        >
          ☕ 打赏支持
        </button>
      )}
    </div>
  );
}
