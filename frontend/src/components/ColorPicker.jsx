import { HexColorPicker } from 'react-colorful';
import { useState } from 'react';

export default function ColorPicker({ color, onChange }) {
  const [showPicker, setShowPicker] = useState(false);

  return (
    <div className="relative">
      <div
        className="w-full h-10 rounded-lg border-2 border-gray-300 cursor-pointer flex items-center gap-3 px-3"
        onClick={() => setShowPicker(!showPicker)}
      >
        <div
          className="w-8 h-8 rounded border border-gray-300"
          style={{ backgroundColor: color }}
        />
        <span className="font-mono text-sm">{color}</span>
      </div>
      {showPicker && (
        <div className="absolute z-10 mt-2">
          <div
            className="fixed inset-0"
            onClick={() => setShowPicker(false)}
          />
          <div className="relative bg-white p-4 rounded-lg shadow-xl">
            <HexColorPicker color={color} onChange={onChange} />
          </div>
        </div>
      )}
    </div>
  );
}
