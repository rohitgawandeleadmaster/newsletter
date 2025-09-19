// components/EditorSidebar.jsx
import React, { useState } from "react";
import {
  Settings,
  LayoutTemplate,
  Type,
  Image,
  Link,
  Minus,
  Globe,
  Blocks,
} from "lucide-react";

// Property Panels
import TextPropertiesPanel from "./TextPropertiesPanel";
import ImagePropertiesPanel from "./ImagePropertiesPanel";
import ButtonPropertiesPanel from "./ButtonPropertiesPanel";
import DividerPropertiesPanel from "./DividerPropertiesPanel";
import SocialPropertiesPanel from "./SocialPropertiesPanel";

export default function EditorSidebar({
  globalSettings,
  setGlobalSettings,
  elements,
  addElement,
  selectedElement,
  updateElement,
  updateElementStyle,
  handleImageUpload,
  deleteElement,
}) {
  const [activeTab, setActiveTab] = useState("elements");

  // ------------------
  // Elements tab
  // ------------------
  const renderElementsTab = () => (
    <div className="flex flex-col space-y-2 p-4">
      <h4 className="font-semibold mb-2">Drag & Drop Elements</h4>

      {/* Text */}
      <div
        className="flex items-center gap-2 p-3 border rounded-md bg-gray-50 hover:bg-gray-100 cursor-grab"
        draggable
        onDragStart={(e) => e.dataTransfer.setData("type", "text")}
      >
        <Type size={18} />
        <span className="text-sm">Text Block</span>
      </div>

      {/* Header */}
      <div
        className="flex items-center gap-2 p-3 border rounded-md bg-gray-50 hover:bg-gray-100 cursor-grab"
        draggable
        onDragStart={(e) => e.dataTransfer.setData("type", "header")}
      >
        <Type size={18} className="font-bold" />
        <span className="text-sm">Header Block</span>
      </div>

      {/* Image */}
      <div
        className="flex items-center gap-2 p-3 border rounded-md bg-gray-50 hover:bg-gray-100 cursor-grab"
        draggable
        onDragStart={(e) => e.dataTransfer.setData("type", "image")}
      >
        <Image size={18} />
        <span className="text-sm">Image Block</span>
      </div>

      {/* Button */}
      <div
        className="flex items-center gap-2 p-3 border rounded-md bg-gray-50 hover:bg-gray-100 cursor-grab"
        draggable
        onDragStart={(e) => e.dataTransfer.setData("type", "button")}
      >
        <Link size={18} />
        <span className="text-sm">Button Block</span>
      </div>

      {/* Divider */}
      <div
        className="flex items-center gap-2 p-3 border rounded-md bg-gray-50 hover:bg-gray-100 cursor-grab"
        draggable
        onDragStart={(e) => e.dataTransfer.setData("type", "divider")}
      >
        <Minus size={18} />
        <span className="text-sm">Divider</span>
      </div>

      {/* Social */}
      <div
        className="flex items-center gap-2 p-3 border rounded-md bg-gray-50 hover:bg-gray-100 cursor-grab"
        draggable
        onDragStart={(e) => e.dataTransfer.setData("type", "social")}
      >
        <Globe size={18} />
        <span className="text-sm">Social Links</span>
      </div>

      {/* -------- Properties -------- */}
      {selectedElement && (
        <div className="mt-6 border-t pt-4">
          <h4 className="font-semibold mb-2">Selected Element Properties</h4>

          {(selectedElement.type === "text" ||
            selectedElement.type === "header") && (
            <TextPropertiesPanel
              element={selectedElement}
              updateElement={updateElement}
              updateElementStyle={updateElementStyle}
              deleteElement={deleteElement}
              handleImageUpload={handleImageUpload}
            />
          )}

          {selectedElement.type === "image" && (
            <ImagePropertiesPanel
              element={selectedElement}
              updateElement={updateElement}
              updateElementStyle={updateElementStyle}
              deleteElement={deleteElement}
              handleImageUpload={handleImageUpload}
            />
          )}

          {selectedElement.type === "button" && (
            <ButtonPropertiesPanel
              element={selectedElement}
              updateElement={updateElement}
              updateElementStyle={updateElementStyle}
              deleteElement={deleteElement}
            />
          )}

          {selectedElement.type === "divider" && (
            <DividerPropertiesPanel
              element={selectedElement}
              updateElement={updateElement}
              updateElementStyle={updateElementStyle}
              deleteElement={deleteElement}
            />
          )}

          {selectedElement.type === "social" && (
            <SocialPropertiesPanel
              element={selectedElement}
              updateElement={updateElement}
              updateElementStyle={updateElementStyle}
              deleteElement={deleteElement}
            />
          )}
        </div>
      )}
    </div>
  );

  // ------------------
  // Sections tab
  // ------------------
  const sectionsList = [
    // ------------------
    // BASIC COMBINATIONS
    // ------------------
    {
      id: "header-text",
      name: "Header + Text",
      type: "header-text",
      preview: (
        <div className="p-3 bg-gray-100 border rounded text-center space-y-2">
          <div className="h-6 bg-gray-300 w-3/4 mx-auto rounded flex items-center justify-center text-[10px] text-gray-600">
            Header
          </div>
          <div className="h-12 bg-gray-400 w-full rounded flex items-center justify-center text-[10px] text-gray-600">
            Text
          </div>
        </div>
      ),
    },
    {
      id: "header-text-divider",
      name: "Header + Text + Divider",
      type: "header-text-divider",
      preview: (
        <div className="p-3 bg-gray-100 border rounded text-center space-y-2">
          <div className="h-6 bg-gray-300 w-3/4 mx-auto rounded flex items-center justify-center text-[10px] text-gray-600">
            Header
          </div>
          <div className="h-12 bg-gray-400 w-full rounded flex items-center justify-center text-[10px] text-gray-600">
            Text
          </div>
          <div className="border-t border-gray-500 w-full text-[10px] text-gray-600">
            Divider
          </div>
        </div>
      ),
    },
    {
      id: "header-text-button",
      name: "Header + Text + Button",
      type: "header-text-button",
      preview: (
        <div className="p-3 bg-gray-100 border rounded text-center space-y-2">
          <div className="h-6 bg-gray-300 w-3/4 mx-auto rounded flex items-center justify-center text-[10px] text-gray-600">
            Header
          </div>
          <div className="h-12 bg-gray-400 w-full rounded flex items-center justify-center text-[10px] text-gray-600">
            Text
          </div>
          <div className="h-8 w-24 bg-blue-400 rounded mx-auto flex items-center justify-center text-[10px] text-white">
            Button
          </div>
        </div>
      ),
    },
    {
      id: "image-text",
      name: "Image + Text",
      type: "image-text",
      preview: (
        <div className="p-3 bg-gray-100 border rounded flex flex-col gap-2">
          <div className="h-24 bg-gray-300 w-full rounded flex items-center justify-center text-[10px] text-gray-600">
            Image
          </div>
          <div className="h-12 bg-gray-400 w-full rounded flex items-center justify-center text-[10px] text-gray-600">
            Text
          </div>
        </div>
      ),
    },
    {
      id: "image-header-text",
      name: "Image + Text + Header",
      type: "image-header-text",
      preview: (
        <div className="p-3 bg-gray-100 border rounded flex flex-col gap-2">
          <div className="h-24 bg-gray-300 w-full rounded flex items-center justify-center text-[10px] text-gray-600">
            Image
          </div>
          <div className="h-6 bg-gray-300 w-3/4 mx-auto rounded flex items-center justify-center text-[10px] text-gray-600">
            Header
          </div>
          <div className="h-12 bg-gray-400 w-full rounded flex items-center justify-center text-[10px] text-gray-600">
            Text
          </div>
        </div>
      ),
    },

    // ------------------
    // INTERMEDIATE COMBINATIONS
    // ------------------
    {
      id: "header-divider-text-image",
      name: "Header + Divider + Text + Image",
      type: "header-divider-text-image",
      preview: (
        <div className="p-3 bg-gray-100 border rounded flex flex-col gap-2">
          <div className="h-6 bg-gray-300 w-3/4 mx-auto rounded flex items-center justify-center text-[10px] text-gray-600">
            Header
          </div>
          <div className="border-t border-gray-500 w-full text-[10px] text-gray-600">
            Divider
          </div>
          <div className="h-12 bg-gray-400 w-full rounded flex items-center justify-center text-[10px] text-gray-600">
            Text
          </div>
          <div className="h-24 bg-gray-300 w-full rounded flex items-center justify-center text-[10px] text-gray-600">
            Image
          </div>
        </div>
      ),
    },
    {
      id: "image-header-text-button",
      name: "Image + Header + Text + Button",
      type: "image-header-text-button",
      preview: (
        <div className="p-3 bg-gray-100 border rounded flex flex-col gap-2">
          <div className="h-24 bg-gray-300 w-full rounded flex items-center justify-center text-[10px] text-gray-600">
            Image
          </div>
          <div className="h-6 bg-gray-300 w-3/4 mx-auto rounded flex items-center justify-center text-[10px] text-gray-600">
            Header
          </div>
          <div className="h-12 bg-gray-400 w-full rounded flex items-center justify-center text-[10px] text-gray-600">
            Text
          </div>
          <div className="h-8 w-24 bg-blue-400 rounded mx-auto flex items-center justify-center text-[10px] text-white">
            Button
          </div>
        </div>
      ),
    },
    {
      id: "header-text-image-button",
      name: "Header + Text + Image + Button",
      type: "header-text-image-button",
      preview: (
        <div className="p-3 bg-gray-100 border rounded flex flex-col gap-2">
          <div className="h-6 bg-gray-300 w-3/4 mx-auto rounded flex items-center justify-center text-[10px] text-gray-600">
            Header
          </div>
          <div className="h-12 bg-gray-400 w-full rounded flex items-center justify-center text-[10px] text-gray-600">
            Text
          </div>
          <div className="h-24 bg-gray-300 w-full rounded flex items-center justify-center text-[10px] text-gray-600">
            Image
          </div>
          <div className="h-8 w-24 bg-blue-400 rounded mx-auto flex items-center justify-center text-[10px] text-white">
            Button
          </div>
        </div>
      ),
    },
    {
      id: "header-image-text-social",
      name: "Header + Image + Text + Social Links",
      type: "header-image-text-social",
      preview: (
        <div className="p-3 bg-gray-100 border rounded flex flex-col gap-2">
          <div className="h-6 bg-gray-300 w-3/4 mx-auto rounded flex items-center justify-center text-[10px] text-gray-600">
            Header
          </div>
          <div className="h-24 bg-gray-300 w-full rounded flex items-center justify-center text-[10px] text-gray-600">
            Image
          </div>
          <div className="h-12 bg-gray-400 w-full rounded flex items-center justify-center text-[10px] text-gray-600">
            Text
          </div>
          <div className="flex justify-center gap-2 mt-1">
            <div className="h-6 w-6 bg-gray-500 rounded flex items-center justify-center text-[9px] text-white">S</div>
            <div className="h-6 w-6 bg-gray-500 rounded flex items-center justify-center text-[9px] text-white">S</div>
            <div className="h-6 w-6 bg-gray-500 rounded flex items-center justify-center text-[9px] text-white">S</div>
          </div>
        </div>
      ),
    },
    {
      id: "image-header-divider-text",
      name: "Image + Header + Divider + Text",
      type: "image-header-divider-text",
      preview: (
        <div className="p-3 bg-gray-100 border rounded flex flex-col gap-2">
          <div className="h-24 bg-gray-300 w-full rounded flex items-center justify-center text-[10px] text-gray-600">
            Image
          </div>
          <div className="h-6 bg-gray-300 w-3/4 mx-auto rounded flex items-center justify-center text-[10px] text-gray-600">
            Header
          </div>
          <div className="border-t border-gray-500 w-full text-[10px] text-gray-600">
            Divider
          </div>
          <div className="h-12 bg-gray-400 w-full rounded flex items-center justify-center text-[10px] text-gray-600">
            Text
          </div>
        </div>
      ),
    },

    // ------------------
    // ADVANCED COMBINATIONS
    // ------------------
    {
      id: "header-text-divider-image-button",
      name: "Header + Text + Divider + Image + Button",
      type: "header-text-divider-image-button",
      preview: (
        <div className="p-3 bg-gray-100 border rounded flex flex-col gap-2">
          <div className="h-6 bg-gray-300 w-3/4 mx-auto rounded flex items-center justify-center text-[10px] text-gray-600">
            Header
          </div>
          <div className="h-12 bg-gray-400 w-full rounded flex items-center justify-center text-[10px] text-gray-600">
            Text
          </div>
          <div className="border-t border-gray-500 w-full text-[10px] text-gray-600">
            Divider
          </div>
          <div className="h-24 bg-gray-300 w-full rounded flex items-center justify-center text-[10px] text-gray-600">
            Image
          </div>
          <div className="h-8 w-24 bg-blue-400 rounded mx-auto flex items-center justify-center text-[10px] text-white">
            Button
          </div>
        </div>
      ),
    },
    {
      id: "header-text-social-button",
      name: "Header + Text + Social Links + Button",
      type: "header-text-social-button",
      preview: (
        <div className="p-3 bg-gray-100 border rounded flex flex-col gap-2">
          <div className="h-6 bg-gray-300 w-3/4 mx-auto rounded flex items-center justify-center text-[10px] text-gray-600">
            Header
          </div>
          <div className="h-12 bg-gray-400 w-full rounded flex items-center justify-center text-[10px] text-gray-600">
            Text
          </div>
          <div className="flex justify-center gap-2 mt-1">
            <div className="h-6 w-6 bg-gray-500 rounded flex items-center justify-center text-[9px] text-white">S</div>
            <div className="h-6 w-6 bg-gray-500 rounded flex items-center justify-center text-[9px] text-white">S</div>
            <div className="h-6 w-6 bg-gray-500 rounded flex items-center justify-center text-[9px] text-white">S</div>
          </div>
          <div className="h-8 w-24 bg-blue-400 rounded mx-auto flex items-center justify-center text-[10px] text-white">
            Button
          </div>
        </div>
      ),
    },
    {
      id: "image-image-header-text",
      name: "Image + Image + Header + Text",
      type: "image-image-header-text",
      preview: (
        <div className="p-3 bg-gray-100 border rounded flex flex-col gap-2">
          <div className="flex gap-2">
            <div className="h-24 bg-gray-300 w-1/2 rounded flex items-center justify-center text-[10px] text-gray-600">
              Image
            </div>
            <div className="h-24 bg-gray-300 w-1/2 rounded flex items-center justify-center text-[10px] text-gray-600">
              Image
            </div>
          </div>
          <div className="h-6 bg-gray-300 w-3/4 mx-auto rounded flex items-center justify-center text-[10px] text-gray-600">
            Header
          </div>
          <div className="h-12 bg-gray-400 w-full rounded flex items-center justify-center text-[10px] text-gray-600">
            Text
          </div>
        </div>
      ),
    },
    {
      id: "header-divider-image-text-button-social",
      name: "Header + Divider + Image + Text + Button + Social",
      type: "header-divider-image-text-button-social",
      preview: (
        <div className="p-3 bg-gray-100 border rounded flex flex-col gap-2">
          <div className="h-6 bg-gray-300 w-3/4 mx-auto rounded flex items-center justify-center text-[10px] text-gray-600">
            Header
          </div>
          <div className="border-t border-gray-500 w-full text-[10px] text-gray-600">
            Divider
          </div>
          <div className="h-24 bg-gray-300 w-full rounded flex items-center justify-center text-[10px] text-gray-600">
            Image
          </div>
          <div className="h-12 bg-gray-400 w-full rounded flex items-center justify-center text-[10px] text-gray-600">
            Text
          </div>
          <div className="h-8 w-24 bg-blue-400 rounded mx-auto flex items-center justify-center text-[10px] text-white">
            Button
          </div>
          <div className="flex justify-center gap-2 mt-1">
            <div className="h-6 w-6 bg-gray-500 rounded flex items-center justify-center text-[9px] text-white">S</div>
            <div className="h-6 w-6 bg-gray-500 rounded flex items-center justify-center text-[9px] text-white">S</div>
            <div className="h-6 w-6 bg-gray-500 rounded flex items-center justify-center text-[9px] text-white">S</div>
          </div>
        </div>
      ),
    },
    {
      id: "header-text-image-image-divider-button",
      name: "Header + Text + Image + Image + Divider + Button",
      type: "header-text-image-image-divider-button",
      preview: (
        <div className="p-3 bg-gray-100 border rounded flex flex-col gap-2">
          <div className="h-6 bg-gray-300 w-3/4 mx-auto rounded flex items-center justify-center text-[10px] text-gray-600">
            Header
          </div>
          <div className="h-12 bg-gray-400 w-full rounded flex items-center justify-center text-[10px] text-gray-600">
            Text
          </div>
          <div className="flex gap-2">
            <div className="h-24 bg-gray-300 w-1/2 rounded flex items-center justify-center text-[10px] text-gray-600">
              Image
            </div>
            <div className="h-24 bg-gray-300 w-1/2 rounded flex items-center justify-center text-[10px] text-gray-600">
              Image
            </div>
          </div>
          <div className="border-t border-gray-500 w-full text-[10px] text-gray-600">
            Divider
          </div>
          <div className="h-8 w-24 bg-blue-400 rounded mx-auto flex items-center justify-center text-[10px] text-white">
            Button
          </div>
        </div>
      ),
    },
    {
      id: "header-image-divider-text-social-button",
      name: "Header + Image + Divider + Text + Social Links + Button",
      type: "header-image-divider-text-social-button",
      preview: (
        <div className="p-3 bg-gray-100 border rounded flex flex-col gap-2">
          <div className="h-6 bg-gray-300 w-3/4 mx-auto rounded flex items-center justify-center text-[10px] text-gray-600">
            Header
          </div>
          <div className="h-24 bg-gray-300 w-full rounded flex items-center justify-center text-[10px] text-gray-600">
            Image
          </div>
          <div className="border-t border-gray-500 w-full text-[10px] text-gray-600">
            Divider
          </div>
          <div className="h-12 bg-gray-400 w-full rounded flex items-center justify-center text-[10px] text-gray-600">
            Text
          </div>
          <div className="flex justify-center gap-2 mt-1">
            <div className="h-6 w-6 bg-gray-500 rounded flex items-center justify-center text-[9px] text-white">S</div>
            <div className="h-6 w-6 bg-gray-500 rounded flex items-center justify-center text-[9px] text-white">S</div>
            <div className="h-6 w-6 bg-gray-500 rounded flex items-center justify-center text-[9px] text-white">S</div>
          </div>
          <div className="h-8 w-24 bg-blue-400 rounded mx-auto flex items-center justify-center text-[10px] text-white">
            Button
          </div>
        </div>
      ),
    },
  ];

  const renderSectionsTab = () => (
    <div className="p-4 flex flex-col gap-3">
      <h3 className="font-semibold mb-4">Sections</h3>
      {sectionsList.map((section) => (
        <div
          key={section.id}
          className="cursor-grab hover:bg-gray-200 p-2 rounded border bg-gray-50"
          draggable
          onDragStart={(e) =>
            // Change the data key to 'sectionDropType'
            e.dataTransfer.setData("sectionDropType", section.type)
          }
          title={`Drag ${section.name} to canvas`}
        >
          {section.preview}
        </div>
      ))}
    </div>
  );

  // ------------------
  // Settings tab
  // ------------------
  const renderSettingsTab = () => (
    <div className="space-y-4 p-4">
      <h3 className="font-semibold mb-4">Global Settings</h3>
      {/* Canvas Background Color */}
      <div>
        <label className="block text-sm mb-1">Canvas Background Color</label>
        <input
          type="color"
          value={globalSettings.backgroundColor || "#ffffff"}
          onChange={(e) =>
            setGlobalSettings({
              ...globalSettings,
              backgroundColor: e.target.value,
            })
          }
          className="w-full h-10"
        />
      </div>
      {/* Newsletter Color */}
      <div>
        <label className="block text-sm mb-1">Newsletter Color</label>
        <input
          type="color"
          value={globalSettings.newsletterColor || "#ffffff"}
          onChange={(e) =>
            setGlobalSettings({
              ...globalSettings,
              newsletterColor: e.target.value,
            })
          }
          className="w-full h-10"
        />
      </div>
      {/* Max Width Input */}
      <div>
        <label className="block text-sm mb-1">Max Width (px)</label>
        <input
          type="number"
          value={parseInt(globalSettings.maxWidth) || 0}
          onChange={(e) =>
            setGlobalSettings({
              ...globalSettings,
              maxWidth: `${e.target.value}px`,
            })
          }
          className="w-full border px-2 py-1 rounded"
        />
      </div>
      {/* Min Height Input */}
      <div>
        <label className="block text-sm mb-1">Minimum Height (px)</label>
        <input
          type="number"
          value={parseInt(globalSettings.minHeight) || 800}
          onChange={(e) =>
            setGlobalSettings({
              ...globalSettings,
              minHeight: `${e.target.value}px`,
            })
          }
          className="w-full border px-2 py-1 rounded"
        />
      </div>
      <div className="mt-6 border-t pt-4">
        <h4 className="font-semibold mb-2">Stats</h4>
        <p>Total Elements: {elements.length}</p>
      </div>
    </div>
  );

  return (
    <div className="flex h-full">
      {/* Tab Navigation */}
      <div className="flex flex-col bg-gray-100 border-r w-16">
        <button
          onClick={() => setActiveTab("elements")}
          className={`flex flex-col items-center justify-center p-3 ${
            activeTab === "elements"
              ? "bg-white border-r-2 border-blue-500 text-blue-500"
              : "text-gray-600 hover:bg-gray-200"
          }`}
          title="Elements"
        >
          <Blocks size={20} />
          <span className="text-xs mt-1">Elements</span>
        </button>
        <button
          onClick={() => setActiveTab("sections")}
          className={`flex flex-col items-center justify-center p-3 ${
            activeTab === "sections"
              ? "bg-white border-r-2 border-blue-500 text-blue-500"
              : "text-gray-600 hover:bg-gray-200"
          }`}
          title="Sections"
        >
          <LayoutTemplate size={20} />
          <span className="text-xs mt-1">Sections</span>
        </button>
        <button
          onClick={() => setActiveTab("settings")}
          className={`flex flex-col items-center justify-center p-3 ${
            activeTab === "settings"
              ? "bg-white border-r-2 border-blue-500 text-blue-500"
              : "text-gray-600 hover:bg-gray-200"
          }`}
          title="Settings"
        >
          <Settings size={20} />
          <span className="text-xs mt-1">Settings</span>
        </button>
      </div>

      {/* Content Pane */}
      <div className="flex-1 bg-white overflow-y-auto w-80">
        {activeTab === "elements" && renderElementsTab()}
        {activeTab === "settings" && renderSettingsTab()}
        {activeTab === "sections" && renderSectionsTab()}
      </div>
    </div>
  );
}