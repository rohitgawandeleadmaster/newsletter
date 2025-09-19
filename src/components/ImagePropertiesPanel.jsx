import React, { useRef } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function ImagePropertiesPanel({
  element,
  updateElement,
  handleImageUpload,
  deleteElement
}) {
  if (!element) return null;

  const fileInputRef = useRef(null);
  const isImagePresent =
    element.content && element.content.startsWith("data:image");

  // ✅ Corrected handler to manage all border properties together
  const handleStyleChange = (key, value) => {
    const updatedStyles = {
      ...element.styles,
      [key]: value,
    };

    // Ensure border style is always set to 'solid' when border is active
    if (key === "borderWidth" && parseInt(value) > 0) {
      updatedStyles.borderStyle = updatedStyles.borderStyle || 'solid';
      updatedStyles.borderColor = updatedStyles.borderColor || '#000000';
    }
    
    // If the color changes and a width is not set, default it to 1px
    if (key === "borderColor" && !updatedStyles.borderWidth) {
      updatedStyles.borderWidth = '1px';
      updatedStyles.borderStyle = updatedStyles.borderStyle || 'solid';
    }

    updateElement(element.id, { styles: updatedStyles });
  };
  
  // ✅ Update image URL
  const handleURLChange = (e) => {
    updateElement(element.id, { content: e.target.value });
  };
  
  // ✅ Handles bringing the element to the front or back
  const handleLayerChange = (direction) => {
    if (direction === "front") {
      // Set a very high zIndex to bring the element to the front
      handleStyleChange("zIndex", 1000);
    } else if (direction === "back") {
      // Set a low zIndex to send the element to the back
      handleStyleChange("zIndex", 1);
    }
  };

  return (
    <div className="mt-6 border-t pt-4 space-y-4">
      <h4 className="font-semibold">Image Properties</h4>

      {/* --- Image Upload / URL --- */}
      <div>
        <Label>Image Source</Label>
        <div className="flex flex-col gap-2">
          {isImagePresent && (
            <img
              src={element.content}
              alt="Current"
              className="w-full rounded mb-2"
            />
          )}
          <button
            type="button"
            onClick={() => fileInputRef.current.click()}
            className="w-full py-2 border rounded-md hover:bg-gray-100 transition-colors text-sm"
          >
            {isImagePresent ? "Change Image" : "Upload Image"}
          </button>
          <input
            type="file"
            accept="image/*"
            ref={fileInputRef}
            className="hidden"
            onChange={(e) => {
              const file = e.target.files[0];
              if (file) handleImageUpload(element.id, file);
            }}
          />
          <Label className="text-center text-xs text-gray-500">OR</Label>
          <Input
            type="url"
            value={element.content && !isImagePresent ? element.content : ""}
            onChange={handleURLChange}
            placeholder="Paste image URL here"
          />
        </div>
      </div>
      
      {/* --- Border --- */}
      <div className="pt-4 border-t mt-4">
        <h4 className="font-semibold">Border</h4>
        <div className="space-y-2">
          <div>
            <Label>Width (px)</Label>
            <Input
              type="number"
              value={parseInt(element.styles?.borderWidth) || 0}
              onChange={(e) => handleStyleChange("borderWidth", `${e.target.value}px`)}
              className="w-20"
            />
          </div>
          <div>
            <Label>Color</Label>
            <Input
              type="color"
              value={element.styles?.borderColor || '#000000'}
              onChange={(e) => handleStyleChange("borderColor", e.target.value)}
              className="h-10 w-10 p-0 cursor-pointer"
            />
          </div>
          <div>
            <Label>Style</Label>
            <select
              value={element.styles?.borderStyle || 'solid'}
              onChange={(e) => handleStyleChange("borderStyle", e.target.value)}
              className="w-full border px-2 py-1 rounded"
            >
              <option value="none">None</option>
              <option value="solid">Solid</option>
              <option value="dashed">Dashed</option>
              <option value="dotted">Dotted</option>
            </select>
          </div>
        </div>
      </div>

      {/* --- Layering (Z-Index) --- */}
      <div className="pt-4 border-t mt-4">
        <h4 className="font-semibold">Layering (Z-Index)</h4>
        <div className="flex space-x-2 mt-2">
          <button
            onClick={() => handleLayerChange("front")}
            className="w-full py-2 border rounded-md hover:bg-blue-100 transition-colors text-sm text-blue-600"
          >
            Bring to Front
          </button>
          <button
            onClick={() => handleLayerChange("back")}
            className="w-full py-2 border rounded-md hover:bg-blue-100 transition-colors text-sm text-blue-600"
          >
            Bring to Back
          </button>
        </div>
      </div>

      {/* --- Size --- */}
      <div>
        <Label>Width (px)</Label>
        <Input
          type="number"
          value={parseInt(element.styles?.width) || 300}
          onChange={(e) => handleStyleChange("width", `${e.target.value}px`)}
          className="w-28"
        />
      </div>
      <div>
        <Label>Height (px)</Label>
        <Input
          type="number"
          value={parseInt(element.styles?.height) || 200}
          onChange={(e) => handleStyleChange("height", `${e.target.value}px`)}
          className="w-28"
        />
      </div>

      {/* --- Crop (object-fit) --- */}
      <div>
        <Label>Crop / Fit</Label>
        <select
          value={element.styles?.objectFit || "contain"}
          onChange={(e) => handleStyleChange("objectFit", e.target.value)}
          className="w-full border px-2 py-1 rounded"
        >
          <option value="contain">Contain</option>
          <option value="cover">Cover</option>
          <option value="fill">Fill</option>
          <option value="none">None</option>
        </select>
      </div>

      {/* --- Border Radius --- */}
      <div>
        <Label>Border Radius (px)</Label>
        <Input
          type="number"
          value={parseInt(element.styles?.borderRadius) || 0}
          onChange={(e) => handleStyleChange("borderRadius", `${e.target.value}px`)}
          className="w-28"
        />
      </div>

      {/* --- Transparency --- */}
      <div>
        <Label>Transparency</Label>
        <input
          type="range"
          min={0}
          max={1}
          step={0.05}
          value={
            element.styles?.opacity !== undefined
              ? parseFloat(element.styles.opacity)
              : 1
          }
          onChange={(e) => handleStyleChange("opacity", e.target.value)}
          className="w-full"
        />
      </div>

      {/* --- Shadow --- */}
      <div>
        <Label>Shadow</Label>
        <input
          type="checkbox"
          checked={
            element.styles?.boxShadow && element.styles.boxShadow !== "none"
          }
          onChange={(e) =>
            handleStyleChange(
              "boxShadow",
              e.target.checked
                ? "2px 2px 8px rgba(0,0,0,0.3)"
                : "none"
            )
          }
        />{" "}
        Enable Drop Shadow
      </div>

      {/* --- Alignment --- */}
      <div>
        <Label>Alignment</Label>
        <select
          value={element.styles?.textAlign || "left"}
          onChange={(e) => handleStyleChange("textAlign", e.target.value)}
          className="w-full border px-2 py-1 rounded"
        >
          <option value="left">Left</option>
          <option value="center">Center</option>
          <option value="right">Right</option>
        </select>
      </div>

      {/* --- Rotation --- */}
      <div>
        <Label>Rotate (deg)</Label>
        <Input
          type="number"
          value={
            parseInt(element.styles?.transform?.match(/-?\d+/)?.[0]) || 0
          }
          onChange={(e) =>
            handleStyleChange("transform", `rotate(${e.target.value}deg)`)
          }
          className="w-24"
        />
      </div>

      {/* --- Delete --- */}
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