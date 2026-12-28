import {
  useMotionPolicyContext,
  type MotionPolicyState,
} from '../context/PortfolioContext';

export function useMotionPolicy(): MotionPolicyState {
  return useMotionPolicyContext();
}
