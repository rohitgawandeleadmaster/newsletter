// src/components/TextPropertiesPanel.jsx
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

export default function TextPropertiesPanel({
  element,
  updateElement,
  updateElementStyle,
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

  const fontOptions = [
    "Arial",
    "Times New Roman",
    "Helvetica",
    "Roboto",
    "Open Sans",
    "Lato",
    "Montserrat",
    "Calibri",
    "Georgia",
    "Verdana",
    "Garamond",
    "Courier New",
    "Tahoma",
    "Playfair Display",
    "Merriweather",
    "Baskerville",
    "Futura",
    "Gill Sans",
    "Oswald",
    "Poppins",
    "Raleway",
    "Inter",
    "Avenir",
    "Palatino",
    "Bodoni",
    "Franklin Gothic",
    "Didot",
  ];

  return (
    <div className="mt-4 p-3 border rounded-md bg-gray-50 flex flex-col gap-4">
      <h4 className="font-semibold">Text Properties</h4>

      {/* Font Family */}
      <div className="flex flex-col">
        <Label>Font</Label>
        <Select
          value={element.styles?.fontFamily || "Arial"}
          onValueChange={(value) => handleStyleChange("fontFamily", value)}
        >
          <SelectTrigger>
            <SelectValue placeholder="Select a font" />
          </SelectTrigger>
          <SelectContent>
            {fontOptions.map((font) => (
              <SelectItem key={font} value={font}>
                {font}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Font Size */}
      <div className="flex flex-col">
        <Label>Font Size</Label>
        <Input
          type="number"
          min="8"
          value={parseInt(element.styles?.fontSize) || 16}
          onChange={(e) => handleStyleChange("fontSize", `${e.target.value}px`)}
        />
      </div>

      {/* Font Weight */}
      <div className="flex flex-col">
        <Label>Font Weight</Label>
        <Select
          value={element.styles?.fontWeight || "normal"}
          onValueChange={(value) => handleStyleChange("fontWeight", value)}
        >
          <SelectTrigger>
            <SelectValue placeholder="Select weight" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="normal">Normal</SelectItem>
            <SelectItem value="bold">Bold</SelectItem>
            <SelectItem value="bolder">Bolder</SelectItem>
            <SelectItem value="lighter">Lighter</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Font Color */}
      <div className="flex flex-col">
        <Label>Color</Label>
        <Input
          type="color"
          value={element.styles?.color || "#000000"}
          onChange={(e) => handleStyleChange("color", e.target.value)}
        />
      </div>

      {/* Background Color */}
      <div className="flex flex-col">
        <Label>Background Color</Label>
        <Input
          type="color"
          value={element.styles?.backgroundColor || "#ffffff"}
          onChange={(e) =>
            handleStyleChange("backgroundColor", e.target.value)
          }
        />
      </div>

      {/* Line Spacing */}
      <div className="flex flex-col">
        <Label>Line Spacing</Label>
        <Input
          type="number"
          min="0.5"
          step="0.1"
          value={parseFloat(element.styles?.lineHeight) || 1.5}
          onChange={(e) => handleStyleChange("lineHeight", e.target.value)}
        />
      </div>

      {/* Alignment */}
      <div className="flex flex-col">
        <Label>Alignment</Label>
        <Select
          value={element.styles?.textAlign || "left"}
          onValueChange={(value) => handleStyleChange("textAlign", value)}
        >
          <SelectTrigger>
            <SelectValue placeholder="Select alignment" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="left">Left</SelectItem>
            <SelectItem value="center">Center</SelectItem>
            <SelectItem value="right">Right</SelectItem>
            <SelectItem value="justify">Justify</SelectItem>
          </SelectContent>
        </Select>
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
          {["Top", "Right", "Bottom", "Left"].map((side) => {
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

      {/* Delete button */}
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
