import {
  useThemeContext,
  type ThemeControllerState,
} from '../context/PortfolioContext';

export function useThemeController(): ThemeControllerState {
  return useThemeContext();
}
