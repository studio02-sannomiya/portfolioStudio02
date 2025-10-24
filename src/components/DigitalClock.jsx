// DigitalClock.jsx
// 現在時刻を表示するコンポーネント
// propsで色を変えられるようにしています（propsの練習）

import { useState, useEffect } from "react";

export default function DigitalClock({ color = "black" }) {
  // 現在時刻をstateで管理
  const [time, setTime] = useState(new Date());

  // 1秒ごとに時刻を更新
  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);

    // コンポーネントが消えるときにタイマーを止める
    return () => clearInterval(timer);
  }, []);

  // 時刻を「HH:MM:SS」の形式に整える
  const formattedTime = time.toLocaleTimeString();

  return (
    <div style={{ fontSize: "1.5rem", color: color }}>
      {formattedTime}
    </div>
  );
}
