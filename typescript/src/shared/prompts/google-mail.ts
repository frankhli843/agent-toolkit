export const checkConnectionPrompt = `
Check if there is any active connection to the Gmail app.
`;

export const startConnectionPrompt = `
Start a connection to the Gmail app. Active connections are required to perform actions with the app.
`;

export const transferAgentPrompt = `
Transfer to the Gmail agent.
`;

export const addLabelToEmailPrompt = `
This tool will add label to an email in Gmail.
`;

export const createDraftPrompt = `
This tool will create draft in Gmail.
`;

export const findEmailPrompt = `
This tool will find email in Gmail.
`;

export const listLabelsPrompt = `
This tool will list labels in Gmail.
`;

export const sendEmailPrompt = `
This tool will send email in Gmail. To send a reply that threads correctly for BOTH sender and recipient, include thread_id (for sender-side threading), and in_reply_to + references with the Message-ID of the previous email (for recipient-side threading). Use get-email to retrieve the Message-ID header of the previous message first.
`;

export const getEmailPrompt = `
This tool will get a single email message by its ID from Gmail. Use format "metadata" with metadata_headers ["Message-ID", "In-Reply-To", "References"] to retrieve threading headers needed for sending threaded replies.
`;

export const removeLabelFromEmailPrompt = `
This tool will remove label from an email in Gmail.
`;
