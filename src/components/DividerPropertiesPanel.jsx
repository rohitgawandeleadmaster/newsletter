import React from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
export default function DividerPropertiesPanel({ element, updateElement, deleteElement }) {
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

  // ✅ Update non-style properties
  const handleUpdate = (key, value) => {
    updateElement(element.id, {
      [key]: value,
    });
  };

  return (
    <div className="mt-4 p-3 border rounded-md bg-gray-50 flex flex-col gap-4">
      <h4 className="font-semibold">Divider Properties</h4>

      {/* Divider Text (Optional) */}
      <div className="flex flex-col">
        <Label>Divider Text</Label>
        <Input
          value={element.content || ""}
          onChange={(e) => handleUpdate("content", e.target.value)}
          placeholder="Optional text inside divider"
     
    />
      </div>

      {/* Thickness */}
      <div className="flex flex-col">
        <Label>Thickness (px)</Label>
        <Input
          type="number"
          value={parseInt(element.styles?.height) || 2}
          onChange={(e) => handleStyleChange("height", `${e.target.value}px`)}
        />
      </div>


{/* Border Width */}
<div className="flex flex-col">
  <Label>Border Width 
 (px)</Label>
  <Input
    type="number"
    value={parseInt(element.styles?.borderBottomWidth) || 2}
    onChange={(e) =>
      handleStyleChange("borderBottomWidth", `${e.target.value}px`)
    }
  />
</div>
      {/* Border Style */}
      <div className="flex flex-col">
        <Label>Style</Label>
        <Select
          value={element.styles?.borderBottomStyle ||
"solid"}
          onValueChange={(value) =>
            handleStyleChange("borderBottomStyle", value)
          }
        >
          <SelectTrigger>
            <SelectValue placeholder="Select style" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem 
 value="solid">Solid</SelectItem>
            <SelectItem value="dotted">Dotted</SelectItem>
            <SelectItem value="dashed">Dashed</SelectItem>
            <SelectItem value="double">Double</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Color */}
      <div className="flex flex-col">
        <Label>Color</Label>
        <Input
     
      type="color"
          value={element.styles?.backgroundColor ||
"#d1d5db"}
          onChange={(e) => handleStyleChange("backgroundColor", e.target.value)}
        />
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

      {/* Margin */}
      <div className="flex flex-col gap-2 
 p-2 border rounded">
        <h5 className="font-semibold text-sm">Margin (px)</h5>
        <div className="grid grid-cols-2 gap-2">
          {["Top", "Right", "Bottom", "Left"].map((side) => {
            const key = `margin${side}`;
            return (
              <div key={key}>
                <Label className="text-xs">{side}</Label>
 
                <Input
                  type="number"
                  value={parseInt(element.styles?.[key]) || 0}
                  onChange={(e) => handleStyleChange(key, `${e.target.value}px`)}
                />
          
     </div>
            );
 })}
        </div>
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