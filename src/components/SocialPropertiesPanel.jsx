// components/SocialPropertiesPanel.jsx
import React from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

export default function SocialPropertiesPanel({
  element,
  updateElement,
  deleteElement,
}) {
  if (!element) return null;

  // ✅ Merge safely
  const handleStyleChange = (key, value) => {
    updateElement(element.id, {
      styles: {
        ...element.styles,
        [key]: value,
      },
    });
  };

  // ✅ Add a new platform
  const addPlatform = () => {
    const newIcon = {
      id: Date.now(),
      platform: "facebook",
      url: "",
    };
    updateElement(element.id, {
      icons: [...(element.icons || []), newIcon],
    });
  };

  // ✅ Update platform field
  const updatePlatform = (id, field, value) => {
    const updatedIcons = element.icons.map((icon) =>
      icon.id === id ? { ...icon, [field]: value } : icon
    );
    updateElement(element.id, { icons: updatedIcons });
  };

  // ✅ Remove a platform
  const removePlatform = (id) => {
    updateElement(element.id, {
      icons: element.icons.filter((icon) => icon.id !== id),
    });
  };

  return (
    <div className="mt-4 p-3 border rounded-md bg-gray-50 flex flex-col gap-4">
      <h4 className="font-semibold">Social Links Properties</h4>

      {/* Icon Color */}
      <div className="flex flex-col">
        <Label>Icon Color</Label>
        <Input
          type="color"
          value={element.styles?.iconColor || "#666666"}
          onChange={(e) => handleStyleChange("iconColor", e.target.value)}
        />
      </div>

      {/* Alignment */}
      <div className="flex flex-col">
        <Label>Alignment</Label>
        <select
          value={element.styles?.textAlign || "center"}
          onChange={(e) => handleStyleChange("textAlign", e.target.value)}
          className="w-full border px-2 py-1 rounded"
        >
          <option value="left">Left</option>
          <option value="center">Center</option>
          <option value="right">Right</option>
        </select>
      </div>

      {/* Spacing */}
      <div className="flex flex-col">
        <Label>Spacing (gap px)</Label>
        <Input
          type="number"
          value={parseInt(element.styles?.gap) || 8}
          onChange={(e) => handleStyleChange("gap", `${e.target.value}px`)}
        />
      </div>

      {/* Manage Platforms */}
      <div className="flex flex-col gap-3 border-t pt-3">
        <h5 className="font-semibold text-sm">Platforms</h5>
         <p className="text-sm text-gray-500">
    Links and social icons are fully functional in the *Preview* and *Export* views!
  </p>
       
        {(element.icons || []).map((icon) => (
          <div
            key={icon.id}
            className="p-2 border rounded flex flex-col gap-2 bg-white"
          >
            <div>
              <Label className="text-xs">Platform</Label>
              <select
                value={icon.platform}
                onChange={(e) =>
                  updatePlatform(icon.id, "platform", e.target.value)
                }
                className="w-full border px-2 py-1 rounded"
              >
                <option value="facebook">Facebook</option>
                <option value="youtube">YouTube</option>
                <option value="instagram">Instagram</option>
                <option value="tiktok">TikTok</option>
                <option value="whatsapp">WhatsApp</option>
                <option value="telegram">Telegram</option>
                <option value="wechat">WeChat</option>
                <option value="twitter">X / Twitter</option>
                <option value="snapchat">Snapchat</option>
                <option value="reddit">Reddit</option>
                <option value="linkedin">LinkedIn</option>
                <option value="pinterest">Pinterest</option>
                <option value="threads">Threads</option>
                <option value="discord">Discord</option>
                <option value="quora">Quora</option>
              </select>
            </div>
            <div>
              <Label className="text-xs">URL</Label>
              <Input
                type="url"
                value={icon.url || ""}
                onChange={(e) =>
                  updatePlatform(icon.id, "url", e.target.value)
                }
                placeholder="https://..."
              />
            </div>
            <Button
              variant="destructive"
              onClick={() => removePlatform(icon.id)}
              className="w-full"
            >
              Remove
            </Button>
          </div>
        ))}

        <Button onClick={addPlatform} className="w-full">
          + Add Platform
        </Button>
      </div>

      {/* Delete entire element */}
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
