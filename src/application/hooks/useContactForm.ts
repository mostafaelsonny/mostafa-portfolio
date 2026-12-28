import { useCallback, useEffect, useRef, useState } from 'react';
import type { ContactPayload } from '@/domain';
import { usePortfolioContainer } from '../context/PortfolioContext';

export type ContactFormStatus = 'idle' | 'submitting' | 'success' | 'error';

export interface ContactFormController {
  readonly status: ContactFormStatus;
  readonly errorMessage: string | null;
  readonly submit: (payload: ContactPayload) => Promise<void>;
  readonly reset: () => void;
}

export function useContactForm(): ContactFormController {
  const { contactGateway } = usePortfolioContainer();
  const [status, setStatus] = useState<ContactFormStatus>('idle');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const abortControllerRef = useRef<AbortController | null>(null);
  const mountedRef = useRef<boolean>(true);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      abortControllerRef.current?.abort();
    };
  }, []);

  const reset = useCallback((): void => {
    abortControllerRef.current?.abort();
    abortControllerRef.current = null;
    setStatus('idle');
    setErrorMessage(null);
  }, []);

  const submit = useCallback(
    async (payload: ContactPayload): Promise<void> => {
      abortControllerRef.current?.abort();
      const controller = new AbortController();
      abortControllerRef.current = controller;

      setStatus('submitting');
      setErrorMessage(null);

      const result = await contactGateway.submit(payload, controller.signal);

      if (!mountedRef.current || controller.signal.aborted) {
        return;
      }

      if (result.ok) {
        setStatus('success');
        setErrorMessage(null);
      } else {
        setStatus('error');
        setErrorMessage(
          result.errorMessage ?? 'Unable to send your message. Please try again.',
        );
      }
    },
    [contactGateway],
  );

  return {
    status,
    errorMessage,
    submit,
    reset,
  };
}
