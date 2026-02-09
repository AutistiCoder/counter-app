"use client";
import { useEffect, useRef } from "react";
export default function Home() {
  const counterRef = useRef<HTMLDivElement | null>(null)
  const renderCountRef = useRef(1);
  // add 1 to render count after each render
  useEffect(()=>{
    renderCountRef.current = renderCountRef.current + 1
});
  ;
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <div>Component was rendered {renderCountRef.current} times </div>
      <div ref={counterRef}>
        0
      </div>
      <button onClick={(event)=>{
        // add 1 to the counter value
        if (counterRef.current !== null)
        {
          const currentValue = parseInt(counterRef.current.innerText);
          const newValue = currentValue + 1;
          counterRef.current.innerText = newValue.toString();
        }
      }}>Add 1</button>
    </div>
  );
}
