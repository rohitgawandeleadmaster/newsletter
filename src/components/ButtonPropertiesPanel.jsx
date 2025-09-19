import React from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function ButtonPropertiesPanel({
  element,
  updateElement,
  deleteElement,
}) {
  if (!element) return null;

  // ✅ Merge styles safely
  const handleStyleChange = (key, value) => {
    updateElement(element.id, {
      styles: {
        ...element.styles,
        [key]: value,
      },
    });
  };

  // ✅ Update non-style props
  const handleUpdate = (key, value) => {
    updateElement(element.id, {
      [key]: value,
    });
  };

  return (
    <div className="mt-4 p-3 border rounded-md bg-gray-50 flex flex-col gap-4">
      <h4 className="font-semibold">Button Properties</h4>
       <p className="text-sm text-gray-500">
    Links fully functional in the *Preview* and *Export* views!
  </p>

      {/* Text */}
      <div className="flex flex-col">
        <Label>Text</Label>
        <Input
          value={element.content || ""}
          onChange={(e) => handleUpdate("content", e.target.value)}
        />
      </div>

      {/* Link */}
      <div className="flex flex-col">
        <Label>Link</Label>
        <Input
          type="url"
          value={element.link || ""}
          onChange={(e) => handleUpdate("link", e.target.value)}
        />
      </div>

   
    {/* Font Size */}
      <div className="flex flex-col">
        <Label>Font Size</Label>
        <Input
          type="number"
          min="8"
          value={parseInt(element.styles?.fontSize) || 14}
          onChange={(e) => handleStyleChange("fontSize", `${e.target.value}px`)}
        />
      </div>

      {/* Text Color */}
 
      <div className="flex flex-col">
        <Label>Text Color</Label>
        <Input
          type="color"
          value={element.styles?.color ||
"#ffffff"}
          onChange={(e) => handleStyleChange("color", e.target.value)}
        />
      </div>

      {/* Background Color */}
      <div className="flex flex-col">
        <Label>Background Color</Label>
        <Input
          type="color"
          value={element.styles?.backgroundColor ||
"#007bff"}
          onChange={(e) => handleStyleChange("backgroundColor", e.target.value)}
        />
      </div>

      {/* Border Radius */}
      <div className="flex flex-col">
        <Label>Border Radius (px)</Label>
        <Input
          type="number"
          value={parseInt(element.styles?.borderRadius) ||
4}
          onChange={(e) =>
            handleStyleChange("borderRadius", `${e.target.value}px`)
          }
        />
      </div>

      {/* Padding */}
      <div className="flex flex-col gap-2 p-2 border rounded">
        <h5 className="font-semibold text-sm">Padding (px)</h5>
        <div className="grid grid-cols-2 gap-2">
          
 {["Top", "Right", "Bottom", "Left"].map((side) => {
            const key = `padding${side}`;
            return (
              <div key={key}>
                <Label className="text-xs">{side}</Label>
                <Input
                  type="number"
 
                  value={parseInt(element.styles?.[key]) || 0}
                  onChange={(e) =>
                    handleStyleChange(key, `${e.target.value}px`)
                  }
                />
       
        </div>
            );
          })}
        </div>
      </div>

      {/* Margin */}
      <div className="flex flex-col gap-2 p-2 border rounded">
        <h5 className="font-semibold text-sm">Margin (px)</h5>
        <div className="grid grid-cols-2 gap-2">
          {["Top", "Right", "Bottom", "Left"].map((side) => 
 {
            const key = `margin${side}`;
 return (
              <div key={key}>
                <Label className="text-xs">{side}</Label>
                <Input
                  type="number"
                  value={parseInt(element.styles?.[key]) || 0}
             
      onChange={(e) =>
                    handleStyleChange(key, `${e.target.value}px`)
                  }
                />
              </div>
            );
 })}
        </div>
      </div>

      {/* Alignment */}
      <div className="flex flex-col">
        <Label>Alignment</Label>
        <select
          value={element.styles?.textAlign ||
"center"}
          onChange={(e) => handleStyleChange("textAlign", e.target.value)}
          className="w-full border px-2 py-1 rounded"
        >
          <option value="left">Left</option>
          <option value="center">Center</option>
          <option value="right">Right</option>
        </select>
      </div>

      {/* Delete */}
      <div className="pt-4 border-t mt-4">
 
        <button
          onClick={() => deleteElement(element.id)}
          className="w-full bg-red-500 text-white py-2 rounded-md hover:bg-red-600 transition-colors"
        >
          Delete Element
        </button>
      </div>
    </div>
  );
}