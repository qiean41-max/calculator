import React from "react";

const History = ({ history, onHistoryClick, onClearHistory, isVisible }) => {
  if (!isVisible) return null;

  return (
    <section className="history-panel">
      <div className="history-header">
        <h3>计算历史</h3>
        {history.length > 0 && (
          <button className="clear-history-btn" onClick={onClearHistory}>
            清除
          </button>
        )}
      </div>
      <div className="history-list">
        {history.length === 0 ? (
          <p className="empty-history">暂无计算记录</p>
        ) : (
          history.map((item, index) => (
            <div
              key={index}
              className="history-item"
              onClick={() => onHistoryClick(item)}
            >
              <div className="history-expression">{item.expression}</div>
              <div className="history-result">= {item.result}</div>
            </div>
          ))
        )}
      </div>
    </section>
  );
};

export default History;
