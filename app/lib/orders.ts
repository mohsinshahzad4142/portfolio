export async function createNewOrder(data: {
  serviceId: string;
  packageName: string;
  selectedAddons: string[];
  clientType: "international" | "local";
  clientName: string;
  clientEmail: string;
  clientCompany?: string;
  clientCountry?: string;
  projectTitle?: string;
  projectDesc?: string;
  paymentMethod: "bank" | "jazzcash" | "easypaisa";
}) {
  try {
    const response = await fetch("/api/orders", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    const result = await response.json();

    if (!response.ok || !result.success) {
      return {
        success: false,
        error: result.error || "Unable to save order.",
      };
    }

    return result;
  } catch (error) {
    console.error("Error submitting order:", error);

    return {
      success: false,
      error: error instanceof Error ? error.message : "Unknown error",
    };
  }
}
