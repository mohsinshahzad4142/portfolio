"use client";

import Script from "next/script";
import { useState, type ReactNode } from "react";

type UploadFolder = "blog" | "projects";

type UploadSignatureCallback = (signature: string) => void;

type UploadWidget = {
  open: () => void;
};

type UploadWidgetOptions = {
  cloudName: string;
  apiKey: string;
  uploadPreset: string;
  folder: string;
  resourceType: "image";
  multiple: false;
  maxFiles: 1;
  maxImageFileSize: number;
  clientAllowedFormats: string[];
  uploadSignature: (
    callback: UploadSignatureCallback,
    paramsToSign: Record<string, unknown>
  ) => void;
};

declare global {
  interface Window {
    cloudinary?: {
      createUploadWidget: (
        options: UploadWidgetOptions,
        callback: (error: unknown, result: unknown) => void
      ) => UploadWidget;
    };
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

type CloudinaryUploadButtonProps = {
  folder: UploadFolder;
  className: string;
  children: ReactNode;
  onUpload: (url: string) => void;
};

export function CloudinaryUploadButton({
  folder,
  className,
  children,
  onUpload,
}: CloudinaryUploadButtonProps) {
  const [scriptLoaded, setScriptLoaded] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const openWidget = async () => {
    if (!window.cloudinary || loading) return;

    setLoading(true);
    setErrorMessage("");

    try {
      const configResponse = await fetch(
        `/api/cloudinary-signature?folder=${folder}`,
        { cache: "no-store" }
      );
      const config = (await configResponse.json()) as Record<string, unknown>;

      if (!configResponse.ok) {
        throw new Error(
          typeof config.error === "string"
            ? config.error
            : "Signed image uploads are not configured."
        );
      }

      if (
        typeof config.cloudName !== "string" ||
        typeof config.apiKey !== "string" ||
        typeof config.uploadPreset !== "string" ||
        typeof config.folder !== "string"
      ) {
        throw new Error("Cloudinary upload configuration is incomplete.");
      }

      const widget = window.cloudinary.createUploadWidget(
        {
          cloudName: config.cloudName,
          apiKey: config.apiKey,
          uploadPreset: config.uploadPreset,
          folder: config.folder,
          resourceType: "image",
          multiple: false,
          maxFiles: 1,
          maxImageFileSize: 10 * 1024 * 1024,
          clientAllowedFormats: ["jpg", "jpeg", "png", "webp", "avif"],
          uploadSignature: (callback, paramsToSign) => {
            void fetch("/api/cloudinary-signature", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ folder, paramsToSign }),
            })
              .then(async (response) => {
                const payload = (await response.json()) as Record<string, unknown>;
                if (!response.ok || typeof payload.signature !== "string") {
                  throw new Error(
                    typeof payload.error === "string"
                      ? payload.error
                      : "Could not sign the Cloudinary upload."
                  );
                }
                callback(payload.signature);
              })
              .catch((error: unknown) => {
                setErrorMessage(
                  error instanceof Error
                    ? error.message
                    : "Could not sign the Cloudinary upload."
                );
                callback("");
              });
          },
        },
        (error: unknown, result: unknown) => {
          if (error) {
            setErrorMessage("Cloudinary could not complete the upload.");
            return;
          }

          if (
            isRecord(result) &&
            result.event === "success" &&
            isRecord(result.info) &&
            typeof result.info.secure_url === "string"
          ) {
            onUpload(result.info.secure_url);
            setErrorMessage("");
          }
        }
      );

      widget.open();
    } catch (error) {
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Could not open the Cloudinary uploader."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Script
        src="https://widget.cloudinary.com/v2.0/global/all.js"
        strategy="afterInteractive"
        onLoad={() => setScriptLoaded(true)}
        onError={() => setErrorMessage("Cloudinary uploader could not load.")}
      />
      <button
        type="button"
        onClick={openWidget}
        disabled={!scriptLoaded || loading}
        aria-busy={loading}
        className={className}
      >
        {children}
      </button>
      {errorMessage && (
        <p role="status" className="text-sm text-red-400">
          {errorMessage}
        </p>
      )}
    </>
  );
}
