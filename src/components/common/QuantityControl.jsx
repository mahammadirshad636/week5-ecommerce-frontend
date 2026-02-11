import React from 'react';

const QuantityControl = ({ quantity, onDecrease, onIncrease }) => {
  return (
    <div className="d-flex align-items-center gap-2">
      <button className="btn btn-sm btn-outline-light" onClick={onDecrease}>
        -
      </button>
      <span>{quantity}</span>
      <button className="btn btn-sm btn-outline-light" onClick={onIncrease}>
        +
      </button>
    </div>
  );
};

export default QuantityControl;
