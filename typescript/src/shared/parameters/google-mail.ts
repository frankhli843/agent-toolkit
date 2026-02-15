import {z} from 'zod';

export const checkConnectionParameters = z.object({});

export const startConnectionParameters = z.object({});

export const transferAgentParameters = z.object({
  user_prompt: z.string().describe('The user prompt'),
});

export const addLabelToEmailParameters = z.object({
  message_id: z.string().describe('The ID of the message'),
  label_ids: z
    .array(z.string())
    .describe('List of label IDs to add to the message'),
});

export const createDraftParameters = z.object({
  to: z.array(z.string()).describe('List of recipient emails'),
  subject: z.string().describe('The subject of the email'),
  body: z.string().describe('The body of the email'),
  cc: z.array(z.string()).describe('List of emails to CC').optional(),
  bcc: z.array(z.string()).describe('List of emails to BCC').optional(),
  body_type: z
    .enum(['plaintext', 'html'])
    .describe(
      'The type of the email body. Default: plaintext. Possible values are: plaintext, html'
    )
    .optional(),
  thread_id: z
    .string()
    .describe(
      'The thread ID to create the draft in. Required for threading on the sender side.'
    )
    .optional(),
  in_reply_to: z
    .string()
    .describe(
      'The Message-ID of the email being replied to (RFC 2822 Message-ID). Required for threading on the recipient side.'
    )
    .optional(),
  references: z
    .array(z.string())
    .describe(
      'List of Message-IDs from the conversation chain (RFC 2822). Required for threading on the recipient side.'
    )
    .optional(),
});

export const findEmailParameters = z.object({
  q: z.string().describe('The search query'),
  label_ids: z
    .array(z.string())
    .describe(
      'List of label IDs. Only messages that match all of the specified labels are returned.'
    )
    .optional(),
  include_spam_trash: z
    .boolean()
    .describe(
      'Whether to include messages from `SPAM` and `TRASH` in the results. Default: False.'
    )
    .optional(),
  max_results: z
    .number()
    .describe('The maximum number of results to return. Default: 10. Max: 500.')
    .optional(),
});

export const listLabelsParameters = z.object({});

export const removeLabelFromEmailParameters = z.object({
  message_id: z.string().describe('The ID of the message'),
  label_ids: z
    .array(z.string())
    .describe('List of label IDs to remove from the message'),
});

export const sendEmailParameters = z.object({
  to: z.array(z.string()).describe('List of recipient emails'),
  subject: z.string().describe('The subject of the email'),
  body: z.string().describe('The body of the email'),
  cc: z.array(z.string()).describe('List of emails to CC').optional(),
  bcc: z.array(z.string()).describe('List of emails to BCC').optional(),
  body_type: z
    .enum(['plaintext', 'html'])
    .describe(
      'The type of the email body. Default: plaintext. Possible values are: plaintext, html'
    )
    .optional(),
  thread_id: z
    .string()
    .describe(
      'The thread ID to send the email in. Required for threading on the sender side.'
    )
    .optional(),
  in_reply_to: z
    .string()
    .describe(
      'The Message-ID of the email being replied to (RFC 2822 Message-ID, e.g. <abc@mail.gmail.com>). Required for threading on the recipient side.'
    )
    .optional(),
  references: z
    .array(z.string())
    .describe(
      'List of Message-IDs from the conversation chain (RFC 2822). Required for threading on the recipient side.'
    )
    .optional(),
});

export const getEmailParameters = z.object({
  message_id: z.string().describe('The ID of the message to retrieve'),
  format: z
    .enum(['full', 'metadata', 'minimal', 'raw'])
    .describe(
      'The format to return the message in. Default: full. Use "metadata" to get headers including Message-ID.'
    )
    .optional(),
  metadata_headers: z
    .array(z.string())
    .describe(
      'List of specific headers to include when format is "metadata". e.g. ["Message-ID", "In-Reply-To", "References", "Subject"]'
    )
    .optional(),
});
