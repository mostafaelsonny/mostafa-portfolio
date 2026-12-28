import type { INavigationService } from '@/domain';
import { usePortfolioContainer } from '../context/PortfolioContext';

export function useNavigation(): INavigationService {
  const { navigationService } = usePortfolioContainer();
  return navigationService;
}
