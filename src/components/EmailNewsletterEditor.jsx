import React, { useState, useRef, useEffect } from "react";
import EditorSidebar from "./EditorSidebar";
import EditorCanvas from "./EditorCanvas";
import { MousePointer, Eye, Save, Send, Download, Share2 } from "lucide-react";
import domToImage from "dom-to-image-more";
import jsPDF from "jspdf";

// 📌 Add your Cloudinary details here
const CLOUD_NAME = "dhlex64es";
const UPLOAD_PRESET = "newsletter";

export default function EmailNewsletterEditor() {
  const [elements, setElements] = useState([
    {
      id: "header-1",
      type: "header",
      content: "Welcome to Our Newsletter",
      styles: {
        fontSize: "32px",
        fontWeight: "bold",
        color: "#1a1a1a",
        textAlign: "center",
        padding: "20px",
        backgroundColor: "transparent",
        width: "100%",
        position: "static",
      },
    },
    {
      id: "text-1",
      type: "text",
      content: "This is a sample paragraph in your newsletter. You can edit this text and customize it directly inside the canvas.",
      styles: {
        fontSize: "16px",
        color: "#333333",
        lineHeight: "1.6",
        padding: "15px 20px",
        width: "100%",
        position: "static",
      },
    },
  ]);

  const [selectedElementId, setSelectedElementId] = useState(null);
  const [globalSettings, setGlobalSettings] = useState({
    backgroundColor: "#f5f5f5",
    maxWidth: "600px",
    fontFamily: "Arial, sans-serif",
    newsletterColor: "#FFFFFF",
    minHeight: "800px",
  });
  const [newsletterName, setNewsletterName] = useState("Untitled Newsletter");
  const [showSaveAlert, setShowSaveAlert] = useState(false);
  const [activeView, setActiveView] = useState("editor");
  const [isExporting, setIsExporting] = useState(false);
  const [message, setMessage] = useState("");
  const [shareDisabled, setShareDisabled] = useState(false);
  const [isSharedDataLoaded, setIsSharedDataLoaded] = useState(false);

  const dragItem = useRef(null);
  const canvasRef = useRef(null);

  // Check for encoded data in the URL on initial load
 // Corrected useEffect Hook
useEffect(() => {
  const urlParams = new URLSearchParams(window.location.search);
  const encodedData = urlParams.get("data");

  if (encodedData) {
    try {
      const decoded = decodeURIComponent(atob(encodedData));
      const parsedData = JSON.parse(decoded);

      // This is all that is needed. React will re-render automatically.
      setElements(parsedData.elements);
      setGlobalSettings(parsedData.globalSettings);
      setNewsletterName(parsedData.name || "Untitled Newsletter");
      setShareDisabled(true);
      setIsSharedDataLoaded(true);

      showMessage("Loaded from a shared link!");
    } catch (e) {
      console.error("Error decoding shared link:", e);
      showMessage("Invalid shared link.");
    }
  }
}, []);
  const showMessage = (text) => {
    setMessage(text);
    setTimeout(() => setMessage(""), 3000);
  };

  const getDefaultContent = (type) => {
    switch (type) {
      case "text": return "Enter your text here...";
      case "header": return "New Header";
      case "image": return "";
      case "button": return "Click Me";
      case "divider": return "";
      case "social": return "";
      default: return "";
    }
  };

  const getDefaultStyles = (type) => {
    const base = {
      padding: "15px 20px",
      position: "absolute",
      width: type === "button" ? "auto" : "300px",
    };

    switch (type) {
      case "text":
        return {
          ...base,
          fontSize: "16px",
          color: "#333",
          lineHeight: "1.6",
          height: "auto",
        };
      case "header":
        return {
          ...base,
          fontSize: "28px",
          fontWeight: "bold",
          textAlign: "center",
          color: "#1a1a1a",
          height: "auto",
        };
      case "image":
        return {
          ...base,
          textAlign: "center",
          height: "200px",
          width: "300px",
        };
      case "button":
        return {
          ...base,
          backgroundColor: "#007bff",
          color: "#fff",
          textAlign: "center",
          borderRadius: "6px",
          display: "inline-block",
          width: "150px",
          height: "50px",
        };
      case "divider":
        return {
          ...base,
          height: "20px",
          backgroundColor: "#D1D5DB",
          borderBottomWidth: "2px",
          borderBottomStyle: "solid",
          width: "100%",
        };
      case "social":
        return {
          ...base,
          textAlign: "center",
          fontSize: "14px",
          color: "#666",
          height: "60px",
        };
      case "section":
        return {
          position: "absolute",
          width: "100%",
          padding: "20px",
          margin: "20px 0",
          backgroundColor: "#f9f9f9",
          border: "1px solid #e5e5e5",
          borderRadius: "8px",
        };
      default:
        return base;
    }
  };

  const addElement = (type, options = {}) => {
    const elementId = `${type}-${Date.now()}`;
    const defaultStyles = getDefaultStyles(type);

    const newElement = {
      id: elementId,
      type,
      content: getDefaultContent(type),
      styles: {
        ...defaultStyles,
        left: options.left || "50px",
        top: options.top || "50px",
        ...options.styles,
      },
      link: type === "button" ? (options.link || "#") : undefined,
      icons: type === "social" ? (options.icons || [
        { id: 1, platform: "facebook", url: "https://facebook.com" },
        { id: 2, platform: "twitter", url: "https://twitter.com" },
        { id: 3, platform: "instagram", url: "https://instagram.com" },
      ]) : undefined,
      children: options.children || undefined,
    };

    if (type === "section" && options.children) {
      newElement.children = options.children;
      newElement.styles = {
        ...defaultStyles,
        ...options.styles,
      };
    }

    setElements((prev) => [...prev, newElement]);
    setSelectedElementId(elementId);
  };

  const updateElement = (id, updates) => {
    setElements((prev) =>
      prev.map((el) => {
        if (el.id === id) {
          return {
            ...el,
            ...updates,
            styles: {
              ...el.styles,
              ...(updates.styles || {}),
            },
          };
        }
        return el;
      })
    );
  };

  const updateElementStyle = (id, styleUpdates) => {
    updateElement(id, { styles: styleUpdates });
  };

  // -----------------------------
  // 📌 Cloudinary image upload
  // -----------------------------
  const handleImageUpload = async (id, file) => {
    if (!file || !file.type.startsWith("image/")) return;

    const formData = new FormData();
    formData.append("file", file);
    formData.append("upload_preset", "newsletter");

    try {
      const response = await fetch(
        `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`,
        { method: "POST", body: formData }
      );

      const data = await response.json();
      if (data.secure_url) {
        updateElement(id, { content: data.secure_url });
      } else {
        console.error("Upload failed:", data);
      }
    } catch (error) {
      console.error("Cloudinary upload error:", error);
    }
  };

  const deleteElement = (id) => {
    setElements((prev) => prev.filter((el) => el.id !== id));
    if (selectedElementId === id) setSelectedElementId(null);
  };

  const duplicateElement = (id) => {
    setElements((prev) => {
      const index = prev.findIndex((p) => p.id === id);
      if (index === -1) return prev;
      const original = prev[index];
      const copy = {
        ...original,
        id: `${original.type}-${Date.now()}`,
        styles: {
          ...original.styles,
          left: `${parseFloat(original.styles?.left || '0') + 20}px`,
          top: `${parseFloat(original.styles?.top || '0') + 20}px`,
        }
      };
      return [...prev.slice(0, index + 1), copy, ...prev.slice(index + 1)];
    });
  };

  const handleDragStart = (e, id) => {
    const index = elements.findIndex((el) => el.id === id);
    if (index === -1) return;
    dragItem.current = index;
    e.dataTransfer.effectAllowed = "move";
  };

  const handleDragEnter = (e, id) => {
    const newIndex = elements.findIndex((el) => el.id === id);
    if (dragItem.current === null || dragItem.current === newIndex) return;
    setElements((prev) => {
      const newList = [...prev];
      const draggedItem = newList[dragItem.current];
      newList.splice(dragItem.current, 1);
      newList.splice(newIndex, 0, draggedItem);
      dragItem.current = newIndex;
      return newList;
    });
  };

  const handleDragEnd = () => {
    dragItem.current = null;
  };

  const saveNewsletter = () => {
    const data = {
      name: newsletterName,
      elements,
      globalSettings,
      lastSaved: new Date().toISOString(),
    };
    console.log("Saving:", data);
    setShowSaveAlert(true);
    setTimeout(() => setShowSaveAlert(false), 2000);
  };

  const copyShareLink = () => {
    try {
      const dataToShare = {
        name: newsletterName,
        elements,
        globalSettings,
      };
      const json = JSON.stringify(dataToShare);
      const encoded = btoa(encodeURIComponent(json));
      const url = `${window.location.origin}${window.location.pathname}?data=${encoded}`;
      navigator.clipboard.writeText(url);
      showMessage("Share link copied to clipboard!");
    } catch {
      showMessage("Error creating share link.");
    }
  };

  const prepareForExport = () => {
    if (!canvasRef.current) {
      console.error("Canvas element not found.");
      return null;
    }

    const exportContainer = document.createElement('div');
    exportContainer.style.cssText = `
      width: ${globalSettings.maxWidth || '600px'};
      min-height: ${globalSettings.minHeight || '800px'};
      background-color: ${globalSettings.newsletterColor || '#ffffff'};
      font-family: ${globalSettings.fontFamily || 'Arial, sans-serif'};
      padding: 0;
      margin: 0;
      box-sizing: border-box;
      position: relative;
      overflow: visible;
    `;

    elements.forEach((element) => {
      const elementDiv = createExportElement(element);
      if (elementDiv) {
        if (element.styles?.position === 'absolute') {
          elementDiv.style.position = 'absolute';
          elementDiv.style.left = element.styles.left || '0px';
          elementDiv.style.top = element.styles.top || '0px';
          elementDiv.style.width = element.styles.width || 'auto';
          elementDiv.style.height = element.styles.height || 'auto';
        }
        exportContainer.appendChild(elementDiv);
      }
    });

    return exportContainer;
  };

  // ✅ UPDATED createExportElement function
  const createExportElement = (element) => {
  const div = document.createElement('div');
  const styles = element.styles || {};

  // This helper function correctly builds the border style
  const getBorderStyles = (elementStyles) => {
    if (elementStyles?.borderWidth && elementStyles?.borderColor && elementStyles?.borderStyle) {
      return `${elementStyles.borderWidth} ${elementStyles.borderStyle} ${elementStyles.borderColor}`;
    }
    return elementStyles?.border || 'none';
  };

  div.style.cssText = `
    position: ${styles.position || 'absolute'};
    left: ${styles.left || '0px'};
    top: ${styles.top || '0px'};
    width: ${styles.width || 'auto'};
    height: ${styles.height || 'auto'};
    margin: 0;
    padding: ${styles.padding || '8px'};
    background-color: ${styles.backgroundColor && styles.backgroundColor !== 'transparent' ? styles.backgroundColor : 'transparent'};
    border: ${getBorderStyles(styles)}; 
    border-radius: ${styles.borderRadius || '0'};
    box-shadow: ${styles.boxShadow || 'none'};
    opacity: ${styles.opacity || '1'};
    box-sizing: border-box;
  `;

  switch (element.type) {
    case 'header':
      const header = document.createElement('h2');
      header.textContent = element.content || 'Header';
      header.style.cssText = `
        font-size: ${styles.fontSize || '28px'};
        font-weight: ${styles.fontWeight || 'bold'};
        color: ${styles.color || '#1a1a1a'};
        text-align: ${styles.textAlign || 'center'};
        margin: 0;
        padding: 0;
        line-height: ${styles.lineHeight || '1.4'};
        width: 100%;
        background-color: ${styles.backgroundColor && styles.backgroundColor !== 'transparent' ? styles.backgroundColor : 'transparent'};
        border-radius: ${styles.borderRadius || '0'};
        box-shadow: ${styles.boxShadow || 'none'};
      `;
      div.appendChild(header);
      break;

    case 'text':
      const text = document.createElement('p');
      text.textContent = element.content || 'Text content';
      text.style.cssText = `
        font-size: ${styles.fontSize || '16px'};
        color: ${styles.color || '#333333'};
        text-align: ${styles.textAlign || 'left'};
        line-height: ${styles.lineHeight || '1.6'};
        margin: 0;
        padding: 0;
        font-weight: ${styles.fontWeight || 'normal'};
        width: 100%;
        background-color: ${styles.backgroundColor && styles.backgroundColor !== 'transparent' ? styles.backgroundColor : 'transparent'};
        border-radius: ${styles.borderRadius || '0'};
        box-shadow: ${styles.boxShadow || 'none'};
      `;
      div.appendChild(text);
      break;

    case 'button':
      const buttonLink = document.createElement('a');
      buttonLink.textContent = element.content || 'Button';
      buttonLink.href = element.link || '#';
      buttonLink.style.cssText = `
        display: inline-block;
        background-color: ${styles.backgroundColor || '#007bff'};
        color: ${styles.color || '#ffffff'};
        padding: 12px 24px;
        text-decoration: none;
        border-radius: ${styles.borderRadius || '6px'};
        font-size: ${styles.fontSize || '16px'};
        font-weight: ${styles.fontWeight || 'normal'};
        border: ${getBorderStyles(styles)};
        text-align: center;
        box-shadow: ${styles.boxShadow || 'none'};
        opacity: ${styles.opacity || '1'};
        min-width: 100px;
      `;
      div.appendChild(buttonLink);
      break;

    case 'image':
      if (element.content && (element.content.startsWith('data:') || element.content.startsWith('http'))) {
        const img = document.createElement('img');
        img.src = element.content;
        img.style.cssText = `
          width: 100%;
          height: 100%;
          object-fit: ${styles.objectFit || 'cover'};
          border: ${getBorderStyles(styles)}; 
          border-radius: ${styles.borderRadius || '0'};
          background: transparent;
          display: block;
          box-shadow: ${styles.boxShadow || 'none'};
          opacity: ${styles.opacity || '1'};
        `;
        div.appendChild(img);
      } else {
        div.style.backgroundColor = '#f5f5f5';
        div.style.border = '1px dashed #ccc';
        div.style.display = 'flex';
        div.style.alignItems = 'center';
        div.style.justifyContent = 'center';
        div.style.color = '#999';
        div.style.fontSize = '14px';
        div.style.borderRadius = styles.borderRadius || '0';
        div.style.boxShadow = styles.boxShadow || 'none';
        div.textContent = 'Image Placeholder';
      }
      break;

    case 'divider':
      div.style.backgroundColor = styles.backgroundColor || '#d1d5db';
      div.style.borderRadius = styles.borderRadius || '0';
      div.style.boxShadow = styles.boxShadow || 'none';
      div.style.height = styles.height || '1px';
      div.style.width = '100%';
      div.style.opacity = styles.opacity || '1';

      if (styles.borderBottomWidth || styles.borderWidth) {
        div.style.borderBottom = `${styles.borderBottomWidth || styles.borderWidth || '2px'} ${styles.borderBottomStyle || styles.borderStyle || 'solid'} ${styles.borderColor || styles.backgroundColor || '#d1d5db'}`;
      }

      if (element.content) {
        const dividerText = document.createElement('span');
        dividerText.textContent = element.content;
        dividerText.style.cssText = `
          position: absolute;
          top: -8px;
          left: 50%;
          transform: translateX(-50%);
          background-color: ${globalSettings.newsletterColor || '#ffffff'};
          padding: 0 12px;
          font-size: ${styles.fontSize || '14px'};
          color: ${styles.color || '#666'};
          font-weight: ${styles.fontWeight || 'normal'};
          font-style: ${styles.fontStyle || 'normal'};
          border-radius: ${styles.borderRadius || '0'};
        `;
        div.appendChild(dividerText);
      }
      break;

    case 'social':
      div.style.textAlign = styles.textAlign || 'center';
      div.style.backgroundColor = styles.backgroundColor && styles.backgroundColor !== 'transparent' ? styles.backgroundColor : 'transparent';
      div.style.borderRadius = styles.borderRadius || '0';
      div.style.boxShadow = styles.boxShadow || 'none';
      div.style.opacity = styles.opacity || '1';
      div.style.border = getBorderStyles(styles);

      if (element.icons && element.icons.length > 0) {
        const iconsContainer = document.createElement('div');
        iconsContainer.style.cssText = `
          display: flex;
          gap: ${styles.gap || '12px'};
          justify-content: ${styles.textAlign === 'left' ? 'flex-start' : styles.textAlign === 'right' ? 'flex-end' : 'center'};
          align-items: center;
          height: 100%;
        `;

        element.icons.forEach(icon => {
          const link = document.createElement('a');
          link.href = icon.url || '#';
          link.style.cssText = `
            display: inline-block;
            color: ${styles.iconColor || styles.color || '#666'};
            text-decoration: none;
            font-size: 24px;
            width: 24px;
            height: 24px;
            text-align: center;
            line-height: 24px;
          `;
          link.textContent = icon.platform?.charAt(0).toUpperCase() || '●';
          iconsContainer.appendChild(link);
        });

        div.appendChild(iconsContainer);
      }
      break;

    case 'section':
      div.style.backgroundColor = styles.backgroundColor || '#f9f9f9';
      div.style.border = getBorderStyles(styles) || '1px solid #e5e5e5';
      div.style.borderRadius = styles.borderRadius || '8px';
      div.style.padding = styles.padding || '20px';
      div.style.margin = styles.margin || '20px 0';
      div.style.boxShadow = styles.boxShadow || 'none';
      div.style.opacity = styles.opacity || '1';
      div.style.width = styles.width || '100%';

      if (element.children && element.children.length > 0) {
        element.children.forEach(child => {
          const childElement = createExportElement(child);
          if (childElement) {
            childElement.style.position = 'relative';
            childElement.style.marginBottom = '16px';
            div.appendChild(childElement);
          }
        });
      }
      break;

    default:
      return null;
  }
  return div;
};

  const downloadAsImage = async () => {
    if (isExporting) return;
    setIsExporting(true);
    try {
      const elementToDownload = prepareForExport();
      if (!elementToDownload) return;
      elementToDownload.style.position = "absolute";
      elementToDownload.style.left = "-9999px";
      elementToDownload.style.top = "0";
      elementToDownload.style.zIndex = "-1";
      document.body.appendChild(elementToDownload);
      await new Promise(resolve => setTimeout(resolve, 500));
      const dataUrl = await domToImage.toPng(elementToDownload, {
        quality: 1,
        bgcolor: globalSettings.newsletterColor || "#ffffff",
        width: parseInt(globalSettings.maxWidth) || 600,
        height: elementToDownload.scrollHeight,
        style: {
          transform: 'scale(1)',
          transformOrigin: 'top left',
        }
      });
      document.body.removeChild(elementToDownload);
      const link = document.createElement("a");
      link.href = dataUrl;
      link.download = `${newsletterName.replace(/[^a-z0-9]/gi, '_').toLowerCase()}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (error) {
      console.error("Error generating image:", error);
    } finally {
      setIsExporting(false);
    }
  };

  const downloadAsPdf = async () => {
    if (isExporting) return;
    setIsExporting(true);
    try {
      const elementToDownload = prepareForExport();
      if (!elementToDownload) return;
      elementToDownload.style.position = "absolute";
      elementToDownload.style.left = "-9999px";
      elementToDownload.style.top = "0";
      elementToDownload.style.zIndex = "-1";
      document.body.appendChild(elementToDownload);
      await new Promise(resolve => setTimeout(resolve, 500));
      const canvas = await domToImage.toPng(elementToDownload, {
        quality: 1,
        bgcolor: globalSettings.newsletterColor || "#ffffff",
        width: parseInt(globalSettings.maxWidth) || 600,
        height: elementToDownload.scrollHeight,
      });
      document.body.removeChild(elementToDownload);
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4'
      });
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = pdf.internal.pageSize.getHeight();
      const imgWidth = pdfWidth - 20;
      const imgHeight = (imgWidth * elementToDownload.scrollHeight) / (parseInt(globalSettings.maxWidth) || 600);
      if (imgHeight <= pdfHeight - 20) {
        pdf.addImage(canvas, 'PNG', 10, 10, imgWidth, imgHeight);
      } else {
        let yPosition = 0;
        let remainingHeight = imgHeight;
        while (remainingHeight > 0) {
          const pageContentHeight = Math.min(pdfHeight - 20, remainingHeight);
          pdf.addImage(
            canvas, 'PNG',
            10, 10,
            imgWidth, pageContentHeight,
            undefined, undefined,
            imgWidth, pageContentHeight
          );
          remainingHeight -= pageContentHeight;
          yPosition += pageContentHeight;
          if (remainingHeight > 0) {
            pdf.addPage();
          }
        }
      }
      pdf.save(`${newsletterName.replace(/[^a-z0-9]/gi, '_').toLowerCase()}.pdf`);
    } catch (error) {
      console.error("Error generating PDF:", error);
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="h-screen flex flex-col overflow-hidden">
      <div className="bg-white border-b p-4 flex items-center justify-between">
        <input
          type="text"
          value={newsletterName}
          onChange={(e) => setNewsletterName(e.target.value)}
          className="text-xl font-bold bg-transparent border-none focus:outline-none"
          placeholder="Newsletter Name"
        />

        <div className="flex items-center gap-3">
          <button
            onClick={() => setActiveView("editor")}
            className={`px-3 py-1 rounded ${
              activeView === "editor" ? "bg-blue-100 text-blue-700" : "text-gray-600 hover:bg-gray-100"
            }`}
          >
            <MousePointer className="w-4 h-4 inline mr-1" /> Editor
          </button>

          <button
            onClick={() => setActiveView("preview")}
            className={`px-3 py-1 rounded ${
              activeView === "preview" ? "bg-blue-100 text-blue-700" : "text-gray-600 hover:bg-gray-100"
            }`}
          >
            <Eye className="w-4 h-4 inline mr-1" /> Preview
          </button>

          {activeView === "preview" && (
            <>
              <button
                onClick={downloadAsPdf}
                disabled={isExporting}
                className={`px-3 py-1 rounded ${
                  isExporting
                    ? "bg-gray-200 text-gray-500 cursor-not-allowed"
                    : "bg-red-100 text-red-700 hover:bg-red-200"
                }`}
              >
                <Download className="w-4 h-4 inline mr-1" />
                {isExporting ? "Exporting..." : "PDF"}
              </button>

              <button
                onClick={downloadAsImage}
                disabled={isExporting}
                className={`px-3 py-1 rounded ${
                  isExporting
                    ? "bg-gray-200 text-gray-500 cursor-not-allowed"
                    : "bg-green-100 text-green-700 hover:bg-green-200"
                }`}
              >
                <Download className="w-4 h-4 inline mr-1" />
                {isExporting ? "Exporting..." : "Image"}
              </button>

              {!shareDisabled && (
                <button
                  onClick={copyShareLink}
                  className="px-3 py-1 rounded bg-purple-100 text-purple-700 hover:bg-purple-200"
                >
                  <Share2 className="w-4 h-4 inline mr-1" />
                  Share
                </button>
              )}
            </>
          )}
        </div>
      </div>

      {showSaveAlert && (
        <div className="fixed top-20 right-6 z-50 bg-green-50 border border-green-200 text-green-800 p-3 rounded shadow-lg">
          Newsletter saved successfully!
        </div>
      )}

      {message && (
        <div className="fixed top-20 right-6 z-50 bg-blue-50 border border-blue-200 text-blue-800 p-3 rounded shadow-lg">
          {message}
        </div>
      )}

      <div className="flex flex-1 overflow-hidden">
        {activeView === "editor" && (
          <EditorSidebar
            globalSettings={globalSettings}
            setGlobalSettings={setGlobalSettings}
            elements={elements}
            addElement={addElement}
            selectedElement={elements.find((el) => el.id === selectedElementId)}
            updateElement={updateElement}
            updateElementStyle={updateElementStyle}
            handleImageUpload={handleImageUpload}
            deleteElement={deleteElement}
          />
        )}
        <EditorCanvas
          key={`canvas-${elements.length}-${JSON.stringify(globalSettings)}`}
          ref={canvasRef}
          elements={elements}
          activeView={activeView}
          selectedElementId={selectedElementId}
          setSelectedElementId={setSelectedElementId}
          handleDragStart={handleDragStart}
          handleDragEnter={handleDragEnter}
          handleDragEnd={handleDragEnd}
          deleteElement={deleteElement}
          duplicateElement={duplicateElement}
          globalSettings={globalSettings}
          updateElement={updateElement}
          handleImageUpload={handleImageUpload}
          addElement={addElement}
          preservePositions={true}
        />
      </div>
    </div>
  );
}