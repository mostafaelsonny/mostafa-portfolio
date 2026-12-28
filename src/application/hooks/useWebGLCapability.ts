import { useMemo } from 'react';
import type { WebGLCapability } from '@/domain';
import { usePortfolioContainer } from '../context/PortfolioContext';

export function useWebGLCapability(): WebGLCapability {
  const { webglDetector } = usePortfolioContainer();

  return useMemo<WebGLCapability>(() => webglDetector.detect(), [webglDetector]);
}
