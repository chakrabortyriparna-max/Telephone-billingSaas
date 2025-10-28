import React, { useState, useRef, useContext, useEffect } from "react";
import NumberPad from "../components/NumberPad";
import CallDisplay from "../components/CallDisplay";
import { CallsContext } from "../context/CallsContext";
import { useToast } from "../context/ToastContext";
import { v4 as uuidv4 } from "uuid";

export default function DialPhone() {
  const [number, setNumber] = useState("");
  const [isCalling, setIsCalling] = useState(false);
  const [duration, setDuration] = useState(0);
  const startAtRef = useRef(null);
  const timerRef = useRef(null);
  const { addCall } = useContext(CallsContext);
  const { addToast } = useToast();

  function handlePress(d) {
    if (isCalling) return;
    setNumber((n) => (n + d).slice(0, 30));
  }

  function handleBackspace() {
    if (isCalling) return;
    setNumber((n) => n.slice(0, -1));
  }

  function handleClear() {
    if (isCalling) return;
    setNumber("");
  }

  function startCall() {
    if (!number) return alert("Enter a number to call");
    setIsCalling(true);
    setDuration(0);
    startAtRef.current = Date.now();
    timerRef.current = setInterval(() => setDuration((s) => s + 1), 1000);
  }

  async function endCall() {
    if (!isCalling) return;
    clearInterval(timerRef.current);
    const endAt = Date.now();
    const startAt = startAtRef.current || Date.now();
    const dur = Math.round((endAt - startAt) / 1000);
    const chargePerMin = 0.05;
    const charge = ((dur / 60) * chargePerMin).toFixed(2);

    const call = {
      id: uuidv4(),
      number,
      startAt: new Date(startAt).toISOString(),
      endAt: new Date(endAt).toISOString(),
      durationSeconds: dur,
      charge: parseFloat(charge)
    };

    const res = await addCall(call);
    if (!res || !res.ok) {
      addToast('Call saved locally and will be retried when the server is available.', 'info');
    } else {
      addToast('Call saved to server.', 'info');
    }
    setIsCalling(false);
    setDuration(0);
    startAtRef.current = null;
    setNumber("");
  }

  useEffect(() => () => clearInterval(timerRef.current), []);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div>
        <CallDisplay number={number} isCalling={isCalling} durationSeconds={duration} />
        <div className="mt-4 flex gap-3">
          {!isCalling ? (
            <button onClick={startCall} className="px-4 py-2 bg-green-600 text-white rounded" disabled={!number}>Call</button>
          ) : (
            <button onClick={endCall} className="px-4 py-2 bg-red-600 text-white rounded">End Call</button>
          )}
          <button onClick={handleClear} className="px-4 py-2 bg-gray-200 rounded">Clear</button>
        </div>
      </div>

      <div>
        <div className="mb-2 text-sm text-gray-600">Dial Pad</div>
        <NumberPad onPress={handlePress} onBackspace={handleBackspace} onClear={handleClear} />
      </div>
    </div>
  );
}
