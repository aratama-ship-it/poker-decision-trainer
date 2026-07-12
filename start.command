#!/bin/bash
cd "$(dirname "$0")"

PORT=8451

if lsof -i :"$PORT" -sTCP:LISTEN -t >/dev/null 2>&1; then
  echo "すでに起動しています。ブラウザを開きます。"
  open "http://localhost:$PORT"
else
  echo "Poker Decision Trainer を起動しています (http://localhost:$PORT)"
  echo "終了するには、このウィンドウを閉じるか Ctrl+C を押してください。"
  ( sleep 1 && open "http://localhost:$PORT" ) &
  python3 -m http.server "$PORT"
fi
