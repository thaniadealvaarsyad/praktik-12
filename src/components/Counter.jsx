import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { increment, decrement, reset, incrementByAmount } from '../features/counterSlice';

const Counter = () => {
    // Membaca state global dari Redux store
    const count = useSelector((state) => state.counter.value);
    
    // Untuk mengirim action ke reducer
    const dispatch = useDispatch();

    // State lokal untuk input amount
    const [amount, setAmount] = useState(5);

    return (
        <>
            <div style={{ marginBottom: 16 }}>
                <span style={{ fontSize: 24, fontWeight: 'bold' }}>
                    Count: {count}
                </span>
            </div>
            <div style={{ marginBottom: 8 }}>
                <button onClick={() => dispatch(increment())}>Increment</button>
                <button onClick={() => dispatch(decrement())} style={{ marginLeft: 8 }}>Decrement</button>
                <button onClick={() => dispatch(reset())} style={{ marginLeft: 8 }}>Reset</button>
            </div>
            
            <div style={{ marginBottom: 8 }}>
                <input
                    type="number"
                    value={amount}
                    onChange={(e) => setAmount(Number(e.target.value))}
                />
                <button onClick={() => dispatch(incrementByAmount(amount))} style={{ marginLeft: 8 }}>Add Amount</button>
            </div>

            <small>Note: You can add a specific amount to the counter using the input above.</small>
        </>
    )
}

export default Counter;