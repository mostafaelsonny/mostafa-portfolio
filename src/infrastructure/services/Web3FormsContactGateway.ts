import type { ContactPayload, ContactResult, IContactGateway } from '@/domain';

interface Web3FormsResponse {
  readonly success?: boolean;
  readonly message?: string;
}

const DEFAULT_ENDPOINT = 'https://api.web3forms.com/submit';
const DEFAULT_ACCESS_KEY = 'bca86a8d-46b7-4f8e-9209-37aa9108ee04';

export class Web3FormsContactGateway implements IContactGateway {
  private readonly endpoint: string;
  private readonly accessKey: string;

  constructor(
    accessKey: string = DEFAULT_ACCESS_KEY,
    endpoint: string = DEFAULT_ENDPOINT,
  ) {
    this.accessKey = accessKey;
    this.endpoint = endpoint;
  }

  async submit(
    payload: ContactPayload,
    signal?: AbortSignal,
  ): Promise<ContactResult> {
    const trimmedName = payload.name.trim();
    const trimmedEmail = payload.email.trim();
    const trimmedMessage = payload.message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      return {
        ok: false,
        errorMessage: 'Please complete your name, email, and message before sending.',
      };
    }

    const formData = new FormData();
    formData.append('access_key', this.accessKey);
    formData.append('from_name', 'Mostafa Elsonny Portfolio');
    formData.append('subject', 'New Portfolio Inquiry');
    formData.append('botcheck', '');
    formData.append('name', trimmedName);
    formData.append('email', trimmedEmail);
    formData.append('message', trimmedMessage);

    try {
      const response = await fetch(this.endpoint, {
        method: 'POST',
        body: formData,
        signal,
      });

      const data = (await response.json()) as Web3FormsResponse;

      if (response.ok && data.success) {
        return { ok: true };
      }

      return {
        ok: false,
        errorMessage:
          typeof data.message === 'string' && data.message.trim().length > 0
            ? data.message
            : 'Unable to send your message right now. Please try again.',
      };
    } catch (error: unknown) {
      if (error instanceof DOMException && error.name === 'AbortError') {
        return {
          ok: false,
          errorMessage: 'Request was cancelled.',
        };
      }

      return {
        ok: false,
        errorMessage:
          'Network error while sending your message. Please try again or email directly.',
      };
    }
  }
}
