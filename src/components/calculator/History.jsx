import React from "react";

const History = ({ history, onHistoryClick, onClearHistory, onDeleteHistory, isVisible }) => {
  if (!isVisible) return null;

  return (
    <section className="history-panel">
      <div className="history-header">
        <h3>计算历史</h3>
        {history.length > 0 && (
          <button className="clear-history-btn" onClick={onClearHistory}>
            全部清除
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
            >
              <div 
                className="history-content"
                onClick={() => onHistoryClick(item)}
              >
                <div className="history-expression">{item.expression}</div>
                <div className="history-result">= {item.result}</div>
              </div>
              <button
                className="history-delete-btn"
                onClick={(e) => {
                  e.stopPropagation();
                  onDeleteHistory(index);
                }}
                title="删除此条记录"
              >
                ✕
              </button>
            </div>
          ))
        )}
      </div>
    </section>
  );
};

export default History;
