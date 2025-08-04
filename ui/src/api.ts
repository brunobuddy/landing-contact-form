import { CreateUpdateContactDto } from "./types";

const API_BASE_URL = "/api/collections";

export const contactApi = {
  async createContact(data: CreateUpdateContactDto): Promise<void> {
    const response = await fetch(`${API_BASE_URL}/contacts`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || "Failed to submit contact form");
    }
  },
};
