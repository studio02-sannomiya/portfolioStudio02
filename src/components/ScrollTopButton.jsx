import { useEffect, useState } from "react";

export default function ScrollTopButton() {
  // ボタンの表示・非表示を管理するstate
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // スクロール量を監視
    const handleScroll = () => {
      if (window.scrollY > 200) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // ページの一番上に戻る
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth", // スムーススクロール
    });
  };

  // ボタンのスタイル
  const buttonStyle = {
    width:"70px",
    aspectRatio:1,
    position: "fixed",
    right: "20px",
    bottom: "20px",
    padding: "8px 16px",
    backgroundColor: "#333",
    color: "#fff",
    border: "none",
    borderRadius: "50%",
    cursor: "pointer",
    opacity: isVisible ? 1 : 0,
    pointerEvents: isVisible ? "auto" : "none",
    transition: "opacity 0.3s ease",
  };

  return (
    <button onClick={scrollToTop} style={buttonStyle}>
      ↑ TOP
    </button>
  );
}
