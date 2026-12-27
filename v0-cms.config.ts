import { z } from "zod";
import { defineCollection, defineConfig, fields } from "v0-cms/config";

export default defineConfig({
  collections: {
    faqs: defineCollection({
      label: "Client FAQs",
      body: false,
      titleField: "question",
      schema: z.object({
        question: fields.textarea(),
        answer: fields.textarea(),
        page: z.enum(["services"]),
        order: z.number().int().min(0),
      }),
    }),
  },
});
