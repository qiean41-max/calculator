import { useState, useEffect, useCallback } from "react";
import React from "react";
import Screen from "@/components/calculator/Screen";
import Keypad from "@/components/calculator/Keypad";
import History from "@/components/calculator/History";

export default function Calculator() {
  const [calc, setCalc] = useState("");
  const [calculated, setCalculated] = useState(false);
  const [history, setHistory] = useState([]);
  const [showHistory, setShowHistory] = useState(false);
  const [currentExpression, setCurrentExpression] = useState("");
  const operations = ["/", "*", "+", "-", "."];
  const numbers = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0"];
  const ref = React.createRef();

  // 从 localStorage 加载历史记录
  useEffect(() => {
    const savedHistory = localStorage.getItem("calculator-history");
    if (savedHistory) {
      try {
        setHistory(JSON.parse(savedHistory));
      } catch (e) {
        console.error("Failed to parse history:", e);
      }
    }
  }, []);

  // 保存历史记录到 localStorage
  useEffect(() => {
    localStorage.setItem("calculator-history", JSON.stringify(history));
  }, [history]);

  const addToHistory = useCallback((expression, result) => {
    const newHistoryItem = {
      expression: expression,
      result: result,
      timestamp: new Date().toISOString(),
    };
    setHistory((prevHistory) => [newHistoryItem, ...prevHistory].slice(0, 50)); // 最多保留50条记录
  }, []);

  const updateCalc = (value) => {
    // 当开始新的输入时，清除之前的表达式显示
    setCurrentExpression("");
    
    const displayValue = ref.current;
    //************* BEFORE CALCULATION *************//
    if (value === "0" && calc === "0") {
      return clear();
    } else if (
      (operations.includes(value) && calc === "") ||
      (operations.includes(value) && operations.includes(calc.slice(-1)))
    ) {
      return;
    } else if (!operations.includes(value) && !calculated) {
      if (calc.length > 7) {
        displayValue.style.fontSize = "2.5rem";
      }
      if (calc.length === 11 && !operations.includes(value)) {
        displayValue.style.width = "fit-content";
        displayValue.style.overflow = "hidden";
        return setCalc(calc.toString());
      }
    }

    //************* AFTER CALCULATION *************//
    //When you did calculation but continue operation with the result number
    if (calculated === true && operations.includes(value)) {
      setCalculated(false);
    }
    //When you did calculation but start with a new number instead of operation
    else if (calculated === true && !operations.includes(value)) {
      setCalculated(false);
      return setCalc(value);
    } else if (calculated === true && value === "0") {
      setCalculated(false);
      return setCalc("");
    }
    setCalc(calc + value);
  };

  const calculate = () => {
    if (!calc || calc === "") {
      return;
    }
    try {
      const result = eval(calc).toString();
      setCalculated(true);
      addToHistory(calc, result);
      // 计算完成后，设置表达式以便显示
      setCurrentExpression(calc);
      setCalc(result);
    } catch (e) {
      console.error("Calculation error:", e);
    }
  };

  const clear = () => {
    setCalculated(false);
    setCalc("");
    setCurrentExpression(""); // 清除表达式显示
    const displayValue = ref.current;
    if (displayValue) {
      displayValue.style.fontSize = "3.3rem";
      displayValue.style.width = "auto";
      displayValue.style.overflow = "visible";
    }
  };

  const del = () => {
    if (calc === "") {
      return;
    }
    setCurrentExpression(""); // 删除时清除表达式显示
    const displayValue = ref.current;
    if (calc.length < 8) {
      displayValue.style.fontSize = "3.3rem";
    }

    const value = calc.slice(0, -1);
    setCalc(value);
  };

  // 处理历史记录点击 - 同时显示表达式和结果
  const handleHistoryClick = (item) => {
    setCurrentExpression(item.expression);
    setCalc(item.result);
    setCalculated(true);
  };

  // 单独删除某条历史记录
  const handleDeleteHistory = (index) => {
    setHistory((prevHistory) => {
      const newHistory = prevHistory.filter((_, i) => i !== index);
      localStorage.setItem("calculator-history", JSON.stringify(newHistory));
      return newHistory;
    });
  };

  // 清除所有历史记录
  const handleClearHistory = () => {
    setHistory([]);
    localStorage.removeItem("calculator-history");
  };

  // 切换历史记录显示
  const toggleHistory = () => {
    setShowHistory(!showHistory);
  };

  const onKeyDown = (e) => {
    if (operations.includes(e.key) || numbers.includes(e.key)) {
      updateCalc(e.key);
    } else if (e.key === "Enter" || e.key === "=") {
      calculate();
    } else if (e.key === "Backspace") del();
    else if (e.key === "Escape") clear();
  };

  useEffect(() => {
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
    };
  });

  return (
    <main>
      <article className="calculator">
        <Screen ref={ref} calc={calc} expression={currentExpression} />
        <Keypad
          updateCalc={updateCalc}
          calculate={calculate}
          del={del}
          clear={clear}
          onKeyDown={onKeyDown}
          toggleHistory={toggleHistory}
          showHistory={showHistory}
        />
        <History
          history={history}
          onHistoryClick={handleHistoryClick}
          onClearHistory={handleClearHistory}
          onDeleteHistory={handleDeleteHistory}
          isVisible={showHistory}
        />
      </article>
    </main>
  );
}
